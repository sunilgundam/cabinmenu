// === Edit your offers here daily ===
const todayOffers = [
 "Veg Manchuria + Veg Fried Rice - ₹140",
  "Veg Manchurian Biryani - ₹150",
  "Paneer Butter Masala + 2 Chapati - ₹150",
  "Fish Biryani - ₹200",
  "Chicken Fry Biryani + Thums Up 200ml - ₹170"
];

// === Script to display offers ===
document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("specialOffers");
  
  if (list) {
    list.innerHTML = todayOffers
      .map(offer => `<li>${offer}</li>`)
      .join("");
  }
});