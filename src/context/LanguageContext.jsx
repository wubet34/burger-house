import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

export const languages = {
  ENGLISH: 'en',
  AMHARIC: 'am',
  OROMO: 'om',
  TIGRINYA: 'ti'
};

export const translations = {
  // Navigation
  home: { en: 'Home', am: 'መነሻ', om: 'Mana', ti: 'ገዛ' },
  menu: { en: 'Menu', am: 'ምናሌ', om: 'Menu', ti: 'ምናሌ' },
  contact: { en: 'Contact', am: 'አግኙን', om: 'Quunnama', ti: 'ርኸቡና' },
  about: { en: 'About', am: 'ስለ እኛ', om: 'Waa ee', ti: 'ብዛዕባና' },
  
  // Hero Section
  bestBurger: { en: '🍔 Best Burger in Town', am: '🍔 በከተማው ውስጥ ምርጥ በርገር', om: '🍔 Burger Magaalaa Keessaa Beekamaa', ti: '🍔 ኣብ ከተማ ዝበለጸ በርገር' },
  deliciousBurgers: { en: 'Delicious Burgers', am: 'ጣፋጭ በርገሮች', om: 'Burger Mi aawaa', ti: 'ተምሳልቲ በርገር' },
  madeFresh: { en: 'Made Fresh', am: 'ትኩስ ተዘጋጅቷል', om: 'Haaraa Ta’eera', ti: 'ሓድሽ ተዳልዩ' },
  heroDescription: { 
    en: 'Enjoy juicy burgers made with fresh ingredients and served with crispy fries. Order now and experience the taste you will never forget.',
    am: 'ከትኩስ ንጥረ ነገሮች ጋር የተዘጋጁ እና ከብርጭቆ ጥብስ ጋር የሚቀርቡ ጣፋጭ በርገሮችን ይደሰቱ። አሁን ያዝዙ እና በጭራሽ የማይረሱትን ጣዕም ይለማመዱ።',
    om: 'Burger jiisii fi qamadii ciccitaa wajjin waan ta’eef, qamalee haaraa irraa hojjetame nyaadhu. Amma ajajuun dhandhama hin irraanfanne dhandhami.',
    ti: 'ብትኩስ ኣካላት እተዳለዉን ምስ ብርቱኽ ጥብስ ዝቀርቡ ጥዑም በርገራት ተማስዩ። ሕጂ ኣዘዙ ንምንም ዘይረስዕዎ ጣዕሚ ተመክሩ።'
  },
  orderNow: { en: 'Order Now', am: 'አሁን ያዝዙ', om: 'Amma Ajaju', ti: 'ሕጂ ኣዘዙ' },
  viewFullMenu: { en: 'View Full Menu', am: 'ሙሉ ምናሌ ይመልከቱ', om: 'Menu Guutuu Argisi', ti: 'ምሉእ ምናሌ ርአ' },

  // Popular Items Section
  popularItems: { en: 'Popular Items', am: 'ታዋቂ ምግቦች', om: 'Meza Beekamoo', ti: 'ፍሉጣት መግብራት' },
  tryOurLovedDishes: { en: 'Try our most loved dishes', am: 'በጣም የተወደዱ ምግቦቻችንን ይሞክሩ', om: 'Meza jaallatamoo keenya keessaa yaali', ti: 'እቲ ብዙሕ ዝፍቀር መግብርና ዕመርቱ' },
  seeAllMenu: { en: 'See All Menu →', am: 'ሁሉንም ምናሌ ይመልከቱ →', om: 'Menu Hunda Argisi →', ti: 'ኩሉ ምናሌ ርአ →' },

  // Menu Page
  ourMenu: { en: 'Our Menu', am: 'ምናሌ', om: 'Menu Keenya', ti: 'ምናሌና' },
  handcraftedWithLove: { en: 'Handcrafted with love, served fresh daily', am: 'በፍቅር የተዘጋጀ፣ በየቀኑ ትኩስ ሆኖ ይቀርባል', om: 'Jaalalaan hojjetame, guyyuu guyyuun haaraa ta’ee tajaajilama', ti: 'ብፍቅሪ እተዳለወ፣ መዓልታዊ ሓድሽ ኮይኑ ይቀርብ' },
  burgers: { en: 'Burgers', am: 'በርገሮች', om: 'Burger', ti: 'በርገር' },
  sides: { en: 'Sides', am: 'ጎን ምግቦች', om: 'Cinaa', ti: 'ጎነ-ምግብታት' },
  drinks: { en: 'Drinks', am: 'መጠጦች', om: 'Dhugaatii', ti: 'መስተ' },

  // About Page
  aboutUs: { en: 'About Us', am: 'ስለ እኛ', om: 'Waa’ee Keenya', ti: 'ብዛዕባና' },
  servingSince: { en: 'Serving the juiciest burgers in town since 2019', am: 'ከ2019 ጀምሮ በከተማው ውስጥ ጣፋጭ በርገሮችን እናገለግላለን', om: 'Bara 2019 jalqabsee burger jiisii magaalaa keessatti tajaajilaa jirra', ti: 'ካብ 2019 ጀሚሩ ኣብ ከተማ ጥዑም በርገር ከውዕል ኣለና' },
  ourStory: { en: 'Our Story', am: 'ታሪካችን', om: 'Seenaa Keenya', ti: 'ታሪኽና' },
  whyChooseUs: { en: 'Why Choose Us?', am: 'ለምን እኛን መረጡ?', om: 'Maaliif Nu Filattan?', ti: 'ስለምን ትሓርዩና?' },
  ourCoreValues: { en: 'Our Core Values', am: 'ዋና እሴቶቻችን', om: 'Akaakuulee Keenya', ti: 'ልኡማዊ ባህርይታትና' },
  meetOurTeam: { en: 'Meet Our Team', am: 'ቡድናችንን ይገናኙ', om: 'Garee Keenya Walbarri', ti: 'ምስ ጋናና ተራአቡ' },
  readyToTaste: { en: 'Ready to Taste Our Burgers?', am: 'በርገሮቻችንን ለመቅመስ ዝግጁ ናችሁ?', om: 'Burger Keenyaa Yaaluu Qophaattanii?', ti: 'ንበርገርና ምቅማስ ተዳልኩምዶ?' },
  visitUsOrOrder: { en: 'Visit us today or order online for delivery. We can\'t wait to serve you!', am: 'ዛሬ ይጎብኙን ወይም ለመላክ በመስመር ላይ ያዝዙ። እርስዎን ለማገልገል በጉጉት እንጠብቃለን!', om: 'Har’a nu daawwadhaa ykn online order godhaa. Isin tajaajiluuf ni eegganna!', ti: 'ሎሚ በጺሕኩምና ወይ ኦንላይን ኣዘዙ። ንኽንዕውለኩም ትሃጉስ ኣለና!' },
  findLocation: { en: 'Find Location', am: 'ቦታ ፈልግ', om: 'Bakka Barbaadi', ti: 'ቦታ ርኸብ' },

  // Contact Page
  contactUs: { en: 'Contact Us', am: 'አግኙን', om: 'Nu Quunnama', ti: 'ርኸቡና' },
  wedLoveToHear: { en: 'We\'d love to hear from you!', am: 'ከእርስዎ መስማት እንወዳለን!', om: 'Isin irraa dhaga’uun ni jaallanna!', ti: 'ካባኻትኩም ምስማዕ ንፈቱ!' },
  quickContact: { en: 'Quick Contact', am: 'ፈጣን ግንኙነት', om: 'Quunnama Dafaa', ti: 'ቅልጡፍ ርክብ' },
  phone: { en: 'Phone', am: 'ስልክ', om: 'Bilbilaa', ti: 'ተሌፎን' },
  followUs: { en: 'Follow Us', am: 'ተከተሉን', om: 'Nu Hordofaa', ti: 'ተኣተዉና' },
  orderOnWhatsApp: { en: 'Order on WhatsApp', am: 'በWhatsApp ያዝዙ', om: 'WhatsApp Irratti Ajaju', ti: 'ብWhatsApp ኣዘዙ' },
  quickEasyOrdering: { en: 'Quick & Easy ordering via WhatsApp', am: 'በWhatsApp ፈጣን እና ቀላል ትዕዛዝ', om: 'WhatsApp fayyadamuun ajajuu dafaa fi salphaa', ti: 'ብWhatsApp ቅልጡፍ ቀሊል ምእዛዝ' },
  chatOnWhatsApp: { en: 'Chat on WhatsApp →', am: 'በWhatsApp ያዩሩ →', om: 'WhatsApp irratti mari →', ti: 'ኣብ WhatsApp ወያዩ →' },
  businessHours: { en: 'Business Hours', am: 'የስራ ሰአታት', om: 'Sa’aatii Hojii', ti: 'ሰዓታት ስራሕ' },
  sendUsMessage: { en: 'Send Us a Message', am: 'መልእክት ላኩልን', om: 'Ergaa Nuuf Ergaa', ti: 'መልእኽቲ ሰደዱልና' },
  yourName: { en: 'Your Name', am: 'ስምዎ', om: 'Maqaa Keessan', ti: 'ስምኩም' },
  yourEmail: { en: 'Your Email', am: 'ኢሜልዎ', om: 'E-mail Keessan', ti: 'ኢ-ሜልኩም' },
  subject: { en: 'Subject', am: 'ርዕስ', om: 'Dura', ti: 'ርእስ' },
  yourMessage: { en: 'Your Message', am: 'መልእክትዎ', om: 'Ergaa Keessan', ti: 'መልእኽትኹም' },
  sendMessage: { en: 'Send Message', am: 'መልእክት ላክ', om: 'Ergaa Ergi', ti: 'መልእኽቲ ሰደዱ' },
  mondaySunday: { en: 'Monday - Sunday', am: 'ሰኞ - እሁድ', om: 'Wiixata - Dilbata', ti: 'ሰኑይ - ሰንበት' },
  getDirections: { en: 'Get Directions', am: 'አቅጣጫ ያግኙ', om: 'Karaa Argisi', ti: 'ኣዝሙድ ርአ' },

  // Footer
  allRightsReserved: { en: 'All rights reserved', am: 'መብቱ በህግ የተጠበቀ ነው', om: 'Mirgi hundi eeggama', ti: 'መሰሉ ብሕጊ ተዓጺሙ እዩ' },

  // About Page Additional Translations
  freshIngredients: { en: 'Fresh Ingredients', am: 'ትኩስ ንጥረ ነገሮች', om: 'Meza Haaraa', ti: 'ትኩሳት ኣካላት' },
  freshIngredientsDesc: { en: 'We use only the freshest, locally sourced ingredients for our burgers.', am: 'ለበርገሮቻችን ትኩስ እና በአካባቢው የሚገኙ ንጥረ ነገሮችን ብቻ እንጠቀማለን።', om: 'Meza keenyaaf meza haaraa fi naannoo keessaa qofa fayyadamna.', ti: 'ንበርገርና ትኩሳትን ኣብ ከባቢ ዝርከቡ ኣካላት ጥራሕ ንጥቀም።' },
  fastDelivery: { en: 'Fast Delivery', am: 'ፈጣን አቅርቦት', om: 'Dhiheessuu Dafaa', ti: 'ቅልጡፍ ምቕራብ' },
  fastDeliveryDesc: { en: 'Hot and fresh burgers delivered to your doorstep in 30 minutes.', am: 'ትኩስ እና ትኩስ በርገሮች በ30 ደቂቃ ውስጥ ወደ በሩዎ ይደርሳሉ።', om: 'Burger ho’aa fi haaraa da’iiqaa 30 keessatti haga balbala keessanitti dhiheessa.', ti: 'ሙቕን ሓድሽን በርገር ኣብ 30 ደቒቓ ክሳብ ኣፍ ደገኹም ይበጽሕ።' },
  qualityGuarantee: { en: 'Quality Guarantee', am: 'ጥራት ዋስትና', om: 'Wabii Tajaajilaa', ti: 'ዋስትና ጥራት' },
  qualityGuaranteeDesc: { en: '100% quality guarantee on all our products and services.', am: 'በሁሉም ምርቶቻችን እና አገልግሎቶቻችን ላይ 100% የጥራት ዋስትና እንሰጣለን።', om: '100% waabii tajaajilaa oomisha fi tajaajila keenya hunda irratti ni kennina.', ti: 'ኣብ ኩሉ ውጽዒትን ኣገልግሎትና ልዕሊ ምሉእ ዋስትና ንህብ።' },
  madeWithLove: { en: 'Made with Love', am: 'በፍቅር የተሰራ', om: 'Jaalalaan Hojjetame', ti: 'ብፍቅሪ ተዳሊዩ' },
  madeWithLoveDesc: { en: 'Every burger is made with passion and love for great taste.', am: 'እያንዳንዱ በርገር ለጥሩ ጣዕም በፍቅር እና በጋለ ስሜት ይዘጋጃል።', om: 'Burger hundi jaalalaafi fedhiin hambaa mi’aawaa ta’eef hojjetama.', ti: 'ነፍሲ ወከፍ በርገር ምእንቲ ጥዑም ጣዕሚ ብፍቅርን ትምኒትን ይዳለው።' },
  yearsOfExcellence: { en: 'Years of Excellence', am: 'የልህቀት ዓመታት', om: 'Waggaa Babbareedinaa', ti: 'ዓመታት ብቕዓት' },
  happyCustomers: { en: 'Happy Customers', am: 'ደስተኛ ደንበኞች', om: 'Filattoota Gammadoo', ti: 'ናጸግቱ ዓሚላት' },
  menuItems: { en: 'Menu Items', am: 'ምናሌ ዕቃዎች', om: 'Mezaawwan Menu', ti: 'ውልቀ-ምናሌ' },
  locations: { en: 'Locations', am: 'ቦታዎች', om: 'Iddoowwan', ti: 'ቦታታት' },
  headChef: { en: 'Head Chef', am: 'ሹፌር', om: 'Ituu Shaaf', ti: 'ሓላፊ ሹፌር' },
  headChefDesc: { en: '20+ years of culinary excellence', am: 'ከ20 ዓመታት በላይ የምግብ አሰራር ልህቀት', om: 'Waggaa 20 ol tajaajilaa fi babbareedina', ti: 'ልዕሊ 20 ዓመታት ምምዕባል ምግቢ' },
  restaurantManager: { en: 'Restaurant Manager', am: 'ምግብ ቤት አስተዳዳሪ', om: 'Bulchaa Masaraa', ti: 'ኣስተዳዳሪ ቤት መግቢ' },
  managerDesc: { en: 'Hospitality expert', am: 'እንግዳ ተቀባይ ኤክስፐርት', om: 'Ogeessa Keessummeessaa', ti: 'ኣዋላጅ እንገዲ' },
  masterGriller: { en: 'Master Griller', am: 'ማስተር ግሪለር', om: 'Ho’aa Cuuphaa', ti: 'ሓላፊ ኣቃጻሊ' },
  grillerDesc: { en: 'Grill master since 2015', am: 'ከ2015 ጀምሮ ግሪል ማስተር', om: 'Ho’aa Cuuphaa bara 2015 jalqabee', ti: 'ካብ 2015 ጀሚሩ ሓላፊ ኣቃጻሊ' },
  qualityFirst: { en: 'Quality First', am: 'ጥራት ቀዳሚ', om: 'Tajaajila Dura', ti: 'ጥራት ቀዳምነት' },
  qualityFirstDesc: { en: 'We never compromise on quality. Every ingredient is carefully selected and prepared.', am: 'በጥራት ላይ ፈጽሞ አንበግስም። እያንዳንዱ ንጥረ ነገር በጥንቃቄ ይመረጣል እና ይዘጋጃል።', om: 'Tajaajila irratti gonkumaa hin dabrine. Mezaa hundi of eeggadhaan filatama', ti: 'ኣብ ጥራት ፈጺምና ኣንበግስን። ነፍሲ ወከፍ ኣካል ብጥንቃቐ ይመረጽን ይዳለወን።' },
  customerFocus: { en: 'Customer Focus', am: 'ደንበኛ ትኩረት', om: 'Filata Keessatti Xiyyeeffannaa', ti: 'ዕንቋቕሓ ዓሚል' },
  customerFocusDesc: { en: 'Your satisfaction is our top priority. We go above and beyond for our customers.', am: 'እርካታዎ ቀዳሚ ትኩረታችን ነው። ለደንበኞቻችን ከሁሉ በላይ እንሰራለን።', om: 'Gammachuun keessan duraa duraati. Filattoota keenyaaf waan hunda caalchisee hojjenna', ti: 'ዕግበትኩም ቀዳማይ ትኹረትና እዩ። ንዓሚልና ልዕሊ ዅሉ ንጽዕረሉ።' },
  innovation: { en: 'Innovation', am: 'ፈጠራ', om: 'Hubbee Haaraa', ti: 'ሓድሽ ፈጠራ' },
  innovationDesc: { en: 'We constantly innovate our menu to bring you exciting new flavors and experiences.', am: 'አዳዲስ ጣዕሞችን እና ልምዶችን ለእርስዎ ለማቅረብ ምናሌን በየጊዜው እናዘምናለን።', om: 'Dhandhama haaraa fi muuxannoo haaraa isiniif fiduuf menu keenya yeroo hunda fooyyessaa jirra', ti: 'ሓደሽቲ ጣዕምታትን ተመክሮታትን ንምቕራብ ምናሌና ዘወትር እነሓድሶ ኣለና።' },
  teamDesc: { en: 'The passionate people behind your favorite burgers', am: 'ተወዳጅ በርገሮችዎ ጀርባ ያሉት ቀናተኛ ሰዎች', om: 'Burger jaallatamoo keessan duuba jiran nama fedhii qaban', ti: 'እቶም ድሕረ ተፈታውቲ በርገርኩም ዘለዉ ቀናኣት ሰባት' },
  story1: { 
    en: 'Burger House was founded in 2019 with a simple mission: to serve the most delicious, fresh, and satisfying burgers in Addis Ababa. What started as a small food truck has now grown into two thriving locations across the city.',
    am: 'በርገር ሀውስ እ.ኤ.አ. በ2019 በቀላል ተልዕኮ ተመሠረተ፡ በአዲስ አበባ ውስጥ በጣም ጣፋጭ፣ ትኩስ እና አጥጋቢ በርገሮችን ለማገልገል። በትንሽ የምግብ መኪና የጀመረው አሁን በከተማው ውስጥ ወደሚገኙ ሁለት የበለጸጉ አካባቢዎች አድጓል።',
    om: 'Burger House bara 2019 ergama salphaa ta’een hundeeffame: Addis Ababaa keessatti burger mi’aawaa, haaraa fi quabala tajaajiluun. Waanni makiinaa xinnaa ta’een jalqabe amma magaalaa keessatti iddoowwan lamaatti guddise.',
    ti: 'Burger House ብ2019 ብቐሊል ተልእኮ ተመስረተት፦ ኣብ ኣዲስ ኣበባ እቲ ኣዝዩ ጥዑም፡ ሓድሽን ዘዕግብ በርገር ከዕውል። ብንእሽቶ መኪና ምግቢ ዝጀመረ ሕጂ ኣብ ከተማ ናብ ክልተ ዕብያት ቦታታት ዓቢዩ።'
  },
  story2: {
    en: 'We believe that a great burger starts with quality ingredients. That\'s why we source our beef from local Ethiopian farms, bake our buns fresh daily, and prepare every sauce from scratch in our kitchen.',
    am: 'ጥሩ በርገር በጥራት ንጥረ ነገሮች እንደሚጀምር እናምናለን። ለዚህም ነው የበሬ ሥጋችንን ከኢትዮጵያ እርሻዎች የምናገኘው፣ ቂጣችንን በየቀኑ ትኩስ አድርገን የምንጋግረው እና እያንዳንዱን መረቅ ከባዶ ጀምረን በማዘጋጀት ነው።',
    om: 'Burger gaariin meza tajaajila qabeeyyii jalqaba jennee ni amanna. Kanaaf foon lo’aa keenya qonnaan Ethiopiaa oomishama, daabboo keenya guyyuu haaraa taasisinee ni bilcheessa, sauce hunduma irraa jalqabee kan hojjennu.',
    ti: 'በርገር ምሉእ ብምሉእ ብጥራት ኣካላት ከም ዝጅምር ንኣምን። ስለዚ እዩ ስጋ በዒርና ካብ ኢትዮጵያ ምድራዊ በግዓት ንረክብ፡ እንጌራና መዓልታዊ ሓድሽ ነጋግዕ፡ ነፍሲ ወከፍ ሳልስ ድማ ካብ ዜሮ ንዳሎ።'
  },
  story3: {
    en: 'Our commitment to excellence has earned us the title of "Best Burger in Town" for three years running. We\'re not just serving food; we\'re creating memorable dining experiences for our community.',
    am: 'ለልህቀት ያለን ቁርጠኝነት ለሶስት ተከታታይ ዓመታት "በከተማው ውስጥ ምርጥ በርገር" የሚለውን ማዕረግ አግኝቶናል። እኛ ምግብ ብቻ እያቀረብን አይደለም; ለማህበረሰባችን የማይረሱ የመመገቢያ ልምዶችን እንፈጥራለን።',
    om: 'Waan babbareedinaaf kennu keenya waggaa sadii walitti aanan “Burger Magaalaa Beekamaa” jedhu akka argachu nuuf gargaare. Waan hojjenu oomisha qofa miti; hawaasa keenyaaf muuxannoo nyaataa irraanfanna hin qabne ni uumma.',
    ti: 'ንብቕዓት ዘሎና ቃል ኪዳን ንሰለስተ ዓመታት ተኸታቲሎም “ኣብ ከተማ ዝበለጸ በርገር” ዘብል ማዕረግ ኣምጽኣልና። ጥራሕ ምግቢ ኣይኮንናን ከንውል ዘሎና፤ ንማሕበረሰብና ዘይረስዕ ተመክሮ ምግቢ ንፈጥር ኣለና።'
  },
  whyChooseUsDesc: { en: 'We take pride in delivering the best burger experience in town', am: 'በከተማው ውስጥ ምርጥ የበርገር ልምድን በማቅረብ እንኮራለን', om: 'Magaalaa keessatti muuxannoo burger caalmaan dhiheessuu ni boona', ti: 'ኣብ ከተማ ዝበለጸ ተመክሮ በርገር ብምቕራብ ንኩራትዕ' }
};

export const useLanguage = () => {
  return useContext(LanguageContext);
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    // Check if window exists to prevent Next.js / Server-Side Rendering errors
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('preferredLanguage');
      return saved || languages.ENGLISH;
    }
    return languages.ENGLISH;
  });

  // Automatically update localStorage whenever the currentLanguage changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferredLanguage', currentLanguage);
    }
  }, [currentLanguage]);

  const translate = (key) => {
    return translations[key]?.[currentLanguage] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setCurrentLanguage, translate, languages }}>
      {children}
    </LanguageContext.Provider>
  );
};