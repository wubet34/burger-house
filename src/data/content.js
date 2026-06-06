// src/data/content.js
export const menuItems = [
  // Burgers
  { id: 1, name: "Classic Cheeseburger", description: "Beef patty, cheddar cheese, lettuce, tomato, onion, pickles, special sauce", price: 495, category: "Burgers", image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&h=300&fit=crop" },
  { id: 2, name: "Bacon BBQ Burger", description: "Beef patty, crispy bacon, BBQ sauce, cheddar cheese, onion rings, lettuce", price: 605, category: "Burgers", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop" },
  { id: 3, name: "Mushroom Swiss Burger", description: "Beef patty, sautéed mushrooms, Swiss cheese, caramelized onions, garlic aioli", price: 550, category: "Burgers", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop" },
  { id: 4, name: "Spicy Jalapeño Burger", description: "Beef patty, pepper jack cheese, jalapeños, chipotle sauce, crispy onions", price: 550, category: "Burgers", image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop" },
  { id: 5, name: "Double Smash Burger", description: "Two beef patties, double cheese, pickles, onions, house sauce", price: 715, category: "Burgers", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop" },
  { id: 6, name: "Veggie Delight Burger", description: "Plant-based patty, avocado, lettuce, tomato, red onion, vegan mayo", price: 520, category: "Burgers", image: "https://images.unsplash.com/photo-1525059696034-4967a781b5f5?w=400&h=300&fit=crop" },
  
  // Sides
  { id: 7, name: "Crispy French Fries", description: "Golden crispy fries with sea salt, served with ketchup", price: 190, category: "Sides", image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&h=300&fit=crop" },
  { id: 8, name: "Onion Rings", description: "Beer-battered onion rings, crispy outside, sweet inside", price: 247, category: "Sides", image: "https://images.unsplash.com/photo-1639024471283-035188dd12ef?w=400&h=300&fit=crop" },
  { id: 9, name: "Sweet Potato Fries", description: "Crispy sweet potato fries with chipotle dipping sauce", price: 236, category: "Sides", image: "https://images.unsplash.com/photo-1541592106381-b31e9677f805?w=400&h=300&fit=crop" },
  { id: 10, name: "Mac & Cheese Bites", description: "Creamy mac and cheese breaded and fried, served with ranch", price: 302, category: "Sides", image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a4?w=400&h=300&fit=crop" },
  
  // Drinks
  { id: 11, name: "Soft Drink", description: "Coke, Diet Coke, Sprite, or Fanta", price: 137, category: "Drinks", image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400&h=300&fit=crop" },
  { id: 12, name: "Chocolate Milkshake", description: "Rich chocolate milkshake topped with whipped cream", price: 275, category: "Drinks", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&h=300&fit=crop" },
  { id: 13, name: "Fresh Lemonade", description: "Freshly squeezed lemonade, strawberry or mint flavor", price: 192, category: "Drinks", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop" },
  { id: 14, name: "Iced Tea", description: "Fresh brewed sweet or unsweetened iced tea", price: 165, category: "Drinks", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop" },
];

export const previewItems = [
  { id: 1, name: "Classic Cheeseburger", description: "Beef patty, cheddar cheese, lettuce, tomato, onion, pickles", price: 495, image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=300&h=200&fit=crop" },
  { id: 2, name: "Bacon BBQ Burger", description: "Beef patty, crispy bacon, BBQ sauce, cheddar cheese", price: 605, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300&h=200&fit=crop" },
  { id: 3, name: "Crispy French Fries", description: "Golden crispy fries with sea salt, served with ketchup", price: 190, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=300&h=200&fit=crop" },
  { id: 4, name: "Chocolate Milkshake", description: "Rich chocolate milkshake topped with whipped cream", price: 275, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300&h=200&fit=crop" },
];

export const categories = [
  { key: "Burgers", iconName: "burger", label: "burgers" },
  { key: "Sides", iconName: "fries", label: "sides" },
  { key: "Drinks", iconName: "drink", label: "drinks" }
];

export const locations = [
  {
    id: 1,
    name: "Addis Sefer",
    address: "Addis Sefer, near Total Gas Station, Addis Ababa, Ethiopia",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d38.7636!3d9.0150!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85e2b2b2b2b%3A0x123456789!2sAddis%20Sefer!5e0!3m2!1sen!2set!4v1234567890!5m2!1sen!2set",
    directions: "https://maps.google.com/?q=Addis+Sefer+Addis+Ababa",
    workingHours: "11:00 AM - 10:00 PM",
    phone: "+251-911-234-567"
  },
  {
    id: 2,
    name: "Bole Bulbula 40/60",
    address: "Bole Bulbula, near 40/60 Condominium, Addis Ababa, Ethiopia",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d38.7925!3d8.9876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85e2b2b2b2b%3A0x123456789!2sBole%20Bulbula!5e0!3m2!1sen!2set!4v1234567890!5m2!1sen!2set",
    directions: "https://maps.google.com/?q=Bole+Bulbula+40/60+Addis+Ababa",
    workingHours: "11:00 AM - 11:00 PM",
    phone: "+251-911-234-568"
  }
];

export const socialLinks = [
  { name: "WhatsApp", icon: "FaWhatsapp", color: "bg-green-500", url: "https://wa.me/251911234567", username: "+251-911-234-567" },
  { name: "Telegram", icon: "FaTelegram", color: "bg-blue-500", url: "https://t.me/burgerhouse", username: "@burgerhouse" },
  { name: "Instagram", icon: "FaInstagram", color: "bg-pink-600", url: "https://instagram.com/burgerhouse", username: "@burgerhouse" },
  { name: "TikTok", icon: "FaTiktok", color: "bg-black", url: "https://tiktok.com/@burgerhouse", username: "@burgerhouse" }
];

export const features = [
  { icon: "FaHamburger", title: "Fresh Ingredients", description: "We use only the freshest, locally sourced ingredients for our burgers.", color: "text-orange-500" },
  { icon: "MdDeliveryDining", title: "Fast Delivery", description: "Hot and fresh burgers delivered to your doorstep in 30 minutes.", color: "text-green-500" },
  { icon: "FaLeaf", title: "Quality Guarantee", description: "100% quality guarantee on all our products and services.", color: "text-blue-500" },
  { icon: "FaHeart", title: "Made with Love", description: "Every burger is made with passion and love for great taste.", color: "text-red-500" }
];

export const stats = [
  { number: "5+", label: "Years of Excellence", icon: "FaAward" },
  { number: "50k+", label: "Happy Customers", icon: "FaUsers" },
  { number: "30+", label: "Menu Items", icon: "FaUtensils" },
  { number: "2", label: "Locations", icon: "FaStore" }
];

export const team = [
  { name: "Yonas Alemu", role: "Head Chef", image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=300&h=300&fit=crop", description: "20+ years of culinary excellence" },
  { name: "Meron Tsegaye", role: "Restaurant Manager", image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&h=300&fit=crop", description: "Hospitality expert" },
  { name: "Dawit Bekele", role: "Master Griller", image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=300&h=300&fit=crop", description: "Grill master since 2015" }
];

export const values = [
  { icon: "GiChefToque", title: "Quality First", description: "We never compromise on quality. Every ingredient is carefully selected and prepared." },
  { icon: "FaUsers", title: "Customer Focus", description: "Your satisfaction is our top priority. We go above and beyond for our customers." },
  { icon: "GiHotMeal", title: "Innovation", description: "We constantly innovate our menu to bring you exciting new flavors and experiences." }
];