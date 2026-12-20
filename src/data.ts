// ============================================================
// REBRAND GUIDE: edit THIS file only.
// Change the brand name, contact details, prices, catalogue,
// packages and FAQs here — the whole site updates itself.
// ============================================================
export const brand = {
  name: "TableCraft", suffix: "Restaurant OS",
  tagline: "Reservations, menus and magic.", city: "Delhi, India",
  email: "reserve@tablecraft.example", phone: "+91 90000 10004",
  currency: "\u20b9", hero: "A full house,\nwithout the\nchaos.", lede: "A complete restaurant website with live menu ordering, table reservations, private-dining enquiries and a covers estimator \u2014 sell-ready and simple to rebrand.",
  calc: (a:number,b:number,money:(n:number)=>string)=>`For ${a} guests and ${b} courses, budget roughly <strong>${money(a*b*650)}</strong> before drinks — our host will confirm a fixed quote.`,
};
export const categories = ["Starters", "Mains", "Wood-Fired", "Desserts"];
export const items = [{name:"Charred Leek & Burrata",category:"Starters",price:520,blurb:"Smoked oil, sourdough crisp, herb salt.",detail:"Smoked oil, sourdough crisp, herb salt. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Slow Lamb Shoulder",category:"Mains",price:1180,blurb:"Twelve-hour lamb, burnt onion jus, greens.",detail:"Twelve-hour lamb, burnt onion jus, greens. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Wood-Fired Margherita",category:"Wood-Fired",price:640,blurb:"48-hour dough, San Marzano tomato, basil.",detail:"48-hour dough, San Marzano tomato, basil. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Basque Cheesecake",category:"Desserts",price:420,blurb:"Caramelised top, bay-leaf cream.",detail:"Caramelised top, bay-leaf cream. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Crispy Artichoke",category:"Starters",price:480,blurb:"Lemon aioli, pangrattato, chilli honey.",detail:"Lemon aioli, pangrattato, chilli honey. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Mushroom Hand-Cut Pasta",category:"Mains",price:860,blurb:"Wild mushrooms, aged parmesan, thyme.",detail:"Wild mushrooms, aged parmesan, thyme. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Smoked Aubergine Flatbread",category:"Wood-Fired",price:720,blurb:"Whipped tahini, pickled onion, coriander.",detail:"Whipped tahini, pickled onion, coriander. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Dark Chocolate & Olive Oil",category:"Desserts",price:460,blurb:"Sea salt, olive oil, cocoa-nib tuile.",detail:"Sea salt, olive oil, cocoa-nib tuile. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."}];
export const features = [
 {
  "title": "Menu with dietary filters",
  "blurb": "Vegetarian, vegan and gluten-free views in one tap."
 },
 {
  "title": "Table reservations",
  "blurb": "Party size, date and occasion with instant summary."
 },
 {
  "title": "Pre-order basket",
  "blurb": "Guests build an order before they arrive."
 },
 {
  "title": "Private dining estimator",
  "blurb": "Covers and courses turned into a clear estimate."
 },
 {
  "title": "Chef's counter waitlist",
  "blurb": "Capture demand for sold-out seatings."
 },
 {
  "title": "Seasonal menu switching",
  "blurb": "Swap the whole menu by editing the data file."
 }
];
export const packages = [
 {
  "name": "Lunch Set",
  "price": 999,
  "includes": [
   "Two courses",
   "Weekday seating",
   "House drink included"
  ]
 },
 {
  "name": "Chef's Tasting",
  "price": 2499,
  "includes": [
   "Seven courses",
   "Counter seating",
   "Sommelier pairing option"
  ]
 },
 {
  "name": "Private Room",
  "price": 19999,
  "includes": [
   "Up to 14 guests",
   "Dedicated host",
   "Custom menu"
  ]
 }
];
export const faqs = [
 {
  "q": "Can guests book without an account?",
  "a": "Yes \u2014 reservation needs only name, phone and party details."
 },
 {
  "q": "How do I rebrand TableCraft?",
  "a": "Name, menu, prices and contact details live in src/data.ts."
 },
 {
  "q": "Do you handle allergies?",
  "a": "The reservation form captures allergy notes for the kitchen."
 },
 {
  "q": "Can the menu change daily?",
  "a": "Yes, edit the items array and rebuild \u2014 no layout changes needed."
 },
 {
  "q": "Is pre-payment supported?",
  "a": "The flow is ready to connect to your payment provider."
 }
];
