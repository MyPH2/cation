// Universal Restaurant - Configuration
// Edit the values below to customize the website

const RESTAURANT_CONFIG = {
  // Branding
  name: "UNIVERSAL RESTAURANT",
  tagline: "AUTHENTIC CHINESE CUISINE · TIMELESS FLAVORS",
  logo: "images/logo.jpg",

  // Contact Info
  address: "Wilhelminastraat 71, Oranjestad, Aruba",
  phone: "582-3111",
  phoneDisplay: "582-3111",
  phoneHref: "+2975823111",
  hours: "11:00 AM - 10:00 PM",

  // Location & Messaging
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Wilhelminastraat+71+Oranjestad+Aruba",
  whatsappNumber: "+2975823111",
  whatsappMessage: "Hi Universal Restaurant, I'd like to place an order.",

  // Social Media
  social: {
    tiktok: "https://www.tiktok.com/@universalrestaurant",
    instagram: "https://www.instagram.com/universalrestaurant",
    facebook: "https://www.facebook.com/universalrestaurant"
  },

  // Media
  heroBackground: "images/hero-bg.jpg",
  dineInCardImage: "images/dinein-card.jpg",
  takeOutCardImage: "images/takeout-card.jpg",
  takeoutMenuImage: "images/takeout-menu.jpg",
  takeoutPreview: "images/takeout-preview.jpg",

  // Service charge notice
  serviceCharge: "All prices are in Florin. A 15% service charge will be added to your bill."
};

// Make available globally
if (typeof window !== 'undefined') {
  window.RESTAURANT_CONFIG = RESTAURANT_CONFIG;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = RESTAURANT_CONFIG;
}
