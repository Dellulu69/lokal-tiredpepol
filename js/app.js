document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });

  loadOfferings();
  loadWeather();
  setupForm();
});

async function loadOfferings(){
  const grid = document.querySelector("#offerings-grid");
  if(!grid) return;
  const error = document.querySelector("#load-error");
  try{
    const response = await fetch("../data/offerings.json");
    if(!response.ok) throw new Error("Unable to load exhibit data");
    const items = await response.json();
    window.subanganItems = items;
    renderOfferings(items);
    setupFilters(items);
  }catch(err){
    grid.innerHTML = "";
    if(error) error.hidden = false;
    console.error(err);
  }
}
function renderOfferings(items){
  const grid=document.querySelector("#offerings-grid");
  const empty=document.querySelector("#empty-state");
  const count=document.querySelector("#results-count");
  if(!grid) return;
  grid.innerHTML=items.map(item=>`<article class="card"><img src="../${item.image}" alt=""><div class="card-body"><span class="tag">${item.category}</span><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.detail)}</p><p><small>${item.tags.map(escapeHTML).join(" · ")}</small></p></div></article>`).join("");
  if(empty) empty.hidden=items.length!==0;
  if(count) count.textContent=`${items.length} exhibit highlight${items.length===1?"":"s"} shown`;
}
function setupFilters(items){
  let category="all";
  const search=document.querySelector("#offering-search");
  const buttons=[...document.querySelectorAll(".filter-button")];
  const update=()=>{
    const term=search?.value.trim().toLowerCase()||"";
    const filtered=items.filter(item=>(category==="all"||item.category===category)&&[item.name,item.category,item.detail,...item.tags].join(" ").toLowerCase().includes(term)).sort((a,b)=>a.name.localeCompare(b.name));
    renderOfferings(filtered);
  };
  document.querySelector("#category-filters")?.addEventListener("click",event=>{
    const button=event.target.closest("button[data-category]");
    if(!button)return;
    category=button.dataset.category;
    buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    update();
  });
  search?.addEventListener("input",update);
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));}

async function loadWeather(){
  const containers=document.querySelectorAll("#weather");
  if(!containers.length)return;
  try{
    const response=await fetch("https://api.open-meteo.com/v1/forecast?latitude=6.9442&longitude=126.2483&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FManila");
    if(!response.ok)throw new Error("Weather unavailable");
    const data=await response.json();
    const c=data.current;
    const label=weatherLabel(c.weather_code);
    containers.forEach(el=>el.innerHTML=`<p><strong>${Math.round(c.temperature_2m)}°C · ${label}</strong></p><p>Humidity: ${c.relative_humidity_2m}%<br>Wind: ${c.wind_speed_10m} km/h</p><small>Updated: ${new Date(c.time).toLocaleString("en-PH")}</small>`);
  }catch(error){containers.forEach(el=>el.textContent="Weather is temporarily unavailable. Please check a trusted forecast.");}
}
function weatherLabel(code){
  if(code===0)return "Clear sky";
  if([1,2,3].includes(code))return "Partly cloudy";
  if([45,48].includes(code))return "Fog";
  if([51,53,55,56,57].includes(code))return "Drizzle";
  if([61,63,65,66,67,80,81,82].includes(code))return "Rain";
  if([71,73,75,77,85,86].includes(code))return "Snow";
  if([95,96,99].includes(code))return "Thunderstorm";
  return "Variable conditions";
}
function setupForm(){
  const form=document.querySelector("#contact-form");
  if(!form)return;
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const fields=["name","email","topic","message"];
    let valid=true;
    fields.forEach(id=>{
      const input=form.elements[id];
      const error=document.querySelector(`#${id}-error`);
      let message="";
      if(!input.value.trim())message="Please complete this field.";
      if(id==="email"&&input.value&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value))message="Enter a valid email address.";
      if(error)error.textContent=message;
      input.setAttribute("aria-invalid",String(Boolean(message)));
      if(message)valid=false;
    });
    const status=document.querySelector("#form-status");
    if(valid){status.textContent="Your sample inquiry passed validation. No message was sent or stored because this project has no backend.";form.reset();}
    else status.textContent="Please review the highlighted fields.";
  });
}
