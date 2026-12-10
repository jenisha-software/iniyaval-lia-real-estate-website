// =====================================================
// SITE SETTINGS - Replace these sample details with the
// verified business contact information before publishing.
// =====================================================
const SITE = {
  name: "Iniyaval Lia",
  tagline: "Professional Realtor | Investment Advisor",
  phone: "+91 90000 00000",
  whatsapp: "919000000000",
  email: "info@iniyavallia.com",
  address: "Your office address, Tiruchirappalli - 620001",
  mapQuery: "Tiruchirappalli"
};

const PROPERTIES = [
  {id:1,title:"Mango Premium Villa Plots",type:"plot",status:"sale",location:"Pachakudi",area:"Trichy - Madurai National Highway",city:"Tiruchirappalli",price:3000000,landCents:3,sqft:1306,facing:"East",featured:true,approvals:["DTCP Approved","RERA Registered","Bank Loan Available"],highlights:["Located on the Trichy - Madurai National Highway","Grand double entrance arch with sensor-based lighting","Clear title with complete legal documentation","Ready for construction with all approvals"],amenities:["Gated Community","Paved Roads","Street Lights","Rainwater Drainage","24/7 CCTV","Park Area"],description:"A premium plotted development on the Trichy to Madurai highway. Perfect for building your dream villa, with clear documents, easy bank loan support and strong long-term value.",images:["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200","https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1200","https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200"]},
  {id:2,title:"Green Valley Independent Villa",type:"villa",status:"sale",location:"Srirangam",area:"Near Srirangam Temple Road",city:"Tiruchirappalli",price:8500000,landCents:6,builtUp:2400,sqft:2400,facing:"North",featured:true,approvals:["Corporation Approved","Clear Title","Bank Loan Available"],highlights:["3 BHK independent villa with private garden","Car parking for two vehicles","Close to schools, hospitals and temples","Ready to move in"],amenities:["Car Parking","Private Garden","Modular Kitchen","Power Backup","Water Storage","Security Gate"],description:"A beautifully designed independent villa in a peaceful, well-connected locality. Ideal for families who value privacy, green space and convenience.",images:["https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200","https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"]},
  {id:3,title:"Royal City Luxury Apartments",type:"flat",status:"sale",location:"Annamalai Nagar",area:"Near Annamalai University",city:"Tiruchirappalli",price:4200000,landCents:null,builtUp:1450,sqft:1450,facing:"East",featured:true,approvals:["RERA Registered","Ready to Move","Bank Loan Available"],highlights:["2 BHK premium apartment with spacious balcony","Walking distance to shops and banks","Lift and power backup","Ready to move, with clear documents"],amenities:["Lift","Power Backup","24/7 Security","Parking","Water Supply","Children Play Area"],description:"A modern 2 BHK apartment in one of Trichy's most established residential zones. Well-ventilated rooms, excellent connectivity and a secure community.",images:["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200","https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200","https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200"]},
  {id:4,title:"Sunrise Residential Plots",type:"plot",status:"sale",location:"Panjapur",area:"Panjapur Main Road",city:"Tiruchirappalli",price:2000000,landCents:2.5,sqft:1089,facing:"West",featured:false,approvals:["DTCP Approved","Clear Title"],highlights:["Affordable residential plots for first-time buyers","Good road connectivity to city centre","Rainwater drainage and street lights provided","Easy registration and documentation"],amenities:["Street Lights","Rainwater Drainage","Concrete Roads","Water Connection"],description:"Affordable and well-planned residential plots in a fast-growing area. A great option for building your first home or a long-term investment.",images:["https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1200","https://images.unsplash.com/photo-1464146072230-91cabc968266?w=1200","https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=1200"]},
  {id:5,title:"Thillai Nagar Office Space",type:"commercial",status:"rent",location:"Thillai Nagar",area:"Main Commercial Hub",city:"Tiruchirappalli",price:45000,landCents:null,builtUp:1800,sqft:1800,facing:"South",featured:false,approvals:["Commercial Use Approved","Ready to Occupy"],highlights:["Ready-to-use office space in a premium commercial hub","Ideal for IT, consultancy and professional offices","Dedicated parking and lift access","High-speed internet ready"],amenities:["Parking","Lift","Power Backup","Fire Safety","24/7 Security","Washroom"],description:"A prime commercial space in Thillai Nagar, one of Trichy's busiest business areas. Suitable for offices, showrooms or coworking setups.",images:["https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200","https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200","https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200"]},
  {id:6,title:"Lakeview Agricultural Land",type:"land",status:"sale",location:"Mannachanallur",area:"Near Lake View Road",city:"Tiruchirappalli",price:12000000,landCents:100,sqft:43560,facing:"East",featured:true,approvals:["Clear Title","Agricultural Land","Patta Available"],highlights:["1 acre (100 cents) of fertile agricultural land","Water source nearby","Good for farming, farmhouse or long-term investment","Clear patta and documentation"],amenities:["Water Source","Road Access","Electricity Nearby","Fenced Boundary"],description:"A rare opportunity to own a full acre of fertile land. Ideal for farming, a weekend farmhouse or as a high-value investment in a growing region.",images:["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200","https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200","https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1200"]}
];

function formatPrice(p) {
  if (p.status === "rent") return "₹" + p.price.toLocaleString("en-IN") + " / month";
  if (p.price >= 10000000) return "₹" + (p.price / 10000000).toFixed(2) + " Cr";
  return "₹" + (p.price / 100000).toFixed(1) + " Lakh";
}
function pricePerCent(p) {
  if (!p.landCents || p.status === "rent") return null;
  return "₹" + Math.round(p.price / p.landCents).toLocaleString("en-IN") + " / cent";
}
function typeLabel(t) {
  return {plot:"Residential Plot",villa:"Villa",flat:"Apartment",commercial:"Commercial",land:"Agricultural Land"}[t] || t;
}