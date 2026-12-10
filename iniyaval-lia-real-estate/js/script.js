const $ = (selector) => document.querySelector(selector);
const grid = $("#propertyGrid");
const typeFilter = $("#typeFilter");
const statusFilter = $("#statusFilter");
const locationFilter = $("#locationFilter");
let quickFilter = "all";

function propertyCard(p) {
  const image = p.images?.[0] || "";
  const area = p.landCents ? `${p.landCents} cents` : `${p.sqft.toLocaleString("en-IN")} sq.ft`;
  const meta = [area, p.facing ? `${p.facing} facing` : null, p.builtUp ? `${p.builtUp.toLocaleString("en-IN")} sq.ft built-up` : null].filter(Boolean);
  const message = encodeURIComponent(`Hello ${SITE.name}, I'm interested in ${p.title} at ${p.location}. Please share more details.`);
  const wa = `https://wa.me/${SITE.whatsapp}?text=${message}`;
  return `<article class="property-card">
    <div class="property-photo"><img src="${image}" alt="${p.title}" loading="lazy"><span class="property-badge">${typeLabel(p.type)}</span><span class="property-status">${p.status === "rent" ? "For Rent" : "For Sale"}</span></div>
    <div class="property-body"><span class="property-type">${p.city}</span><h3>${p.title}</h3><p class="property-location">⌖ ${p.location} · ${p.area}</p><div class="property-price">${formatPrice(p)}</div><div class="property-meta">${meta.map(x=>`<span>${x}</span>`).join("")}</div><div class="property-footer"><a href="${wa}" target="_blank" rel="noopener">Enquire on WhatsApp ↗</a><small>${p.featured ? "FEATURED" : "SELECTED LISTING"}</small></div></div>
  </article>`;
}
function renderProperties() {
  const type = typeFilter.value, status = statusFilter.value, location = locationFilter.value;
  const filtered = PROPERTIES.filter(p =>
    (type === "all" || p.type === type) &&
    (status === "all" || p.status === status) &&
    (location === "all" || p.location === location) &&
    (quickFilter === "all" || (quickFilter === "featured" ? p.featured : p.status === quickFilter))
  );
  grid.innerHTML = filtered.map(propertyCard).join("");
  $("#resultsCount").textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "property" : "properties"}`;
  $("#emptyState").hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}
$("#searchForm").addEventListener("submit", e => { e.preventDefault(); quickFilter = "all"; document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("active",b.dataset.quick==="all")); renderProperties(); $("#properties").scrollIntoView({behavior:"smooth"}); });
[typeFilter,statusFilter,locationFilter].forEach(el=>el.addEventListener("change",renderProperties));
document.querySelectorAll(".chip").forEach(btn=>btn.addEventListener("click",()=>{quickFilter=btn.dataset.quick;document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("active",b===btn));renderProperties();}));
$("#resetFilters").addEventListener("click",()=>{typeFilter.value=statusFilter.value=locationFilter.value="all";quickFilter="all";document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("active",b.dataset.quick==="all"));renderProperties();});
const menuButton=$(".menu-toggle"), nav=$(".nav-links");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));
$("#year").textContent=new Date().getFullYear();
$("#floatingWhatsapp").href=`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hello, I would like to know more about your properties.")}`;
$("#enquiryForm").addEventListener("submit",e=>{
  e.preventDefault(); const data=new FormData(e.currentTarget);
  const message=`Hello ${SITE.name},\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email") || "Not provided"}\nInterest: ${data.get("interest")}\nMessage: ${data.get("message") || "Please contact me."}`;
  window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
renderProperties();