export const formatPrice = value => value == null ? "Details available at the museum" : new Intl.NumberFormat("en-PH",{style:"currency",currency:"PHP"}).format(value);
export const getByCategory = (items, category) => category === "all" ? items : items.filter(item => item.category === category);
export const isOpenNow = hours => {
  if (!hours || typeof hours.open !== "number" || typeof hours.close !== "number") return false;
  const now = new Date();
  const current = now.getHours() + now.getMinutes()/60;
  return current >= hours.open && current < hours.close;
};
export const search = (items, term) => {
  const q = term.trim().toLowerCase();
  return items.filter(item => [item.name,item.category,item.detail,...(item.tags||[])].join(" ").toLowerCase().includes(q)).sort((a,b)=>a.name.localeCompare(b.name));
};
export const countByCategory = items => items.reduce((counts,item)=>({...counts,[item.category]:(counts[item.category]||0)+1}),{});
export const findByName = (items,name) => items.find(item=>item.name.toLowerCase()===name.toLowerCase());
