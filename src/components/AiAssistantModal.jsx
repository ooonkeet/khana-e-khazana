import React, { useState } from 'react';
import { Sparkles, X, Search, Star, MapPin, ArrowRight, Utensils, Zap, Flame } from 'lucide-react';

const MUMBAI_PROMPTS = [
  { label: '🌅 Romantic Rooftop Venue in Bandra or Juhu', query: 'rooftop bandra juhu' },
  { label: '☕ Work-friendly Cafe with Free WiFi in Powai', query: 'cafe wifi powai' },
  { label: '🍲 Top Rated North Indian under ₹1,500', query: 'north indian rating 4 cost 1500' },
  { label: '🍣 Premium Asian & Japanese Sushi Spot', query: 'asian japanese' },
  { label: '🍹 Late Night Lounge & Cocktails in Lower Parel', query: 'finger food lower parel rooftop' }
];

const KOLKATA_PROMPTS = [
  { label: '🍗 Authentic Kolkata Biryani in Park Circus', query: 'biryani park circus' },
  { label: '🍷 Heritage Park Street Dining & Chelo Kebab', query: 'park street chelo kebab' },
  { label: '☕ Salt Lake Sector 5 Work Cafe with WiFi', query: 'cafe wifi sector 5' },
  { label: '🐟 Traditional Bengali Kosha Mangsho & Fish Fry', query: 'bengali ballygunge' },
  { label: '🧁 Sweet Mishti Doi & Roshogolla in North Kolkata', query: 'desserts shyambazar' }
];

const DELHI_PROMPTS = [
  { label: '🍗 Iconic Butter Chicken & Mughlai in CP', query: 'butter chicken connaught place' },
  { label: '🥙 Old Delhi Chandni Chowk Kebabs & Street Food', query: 'chandni chowk tandoor' },
  { label: '☕ Hauz Khas Village Rooftop Cafe with WiFi', query: 'cafe wifi hauz khas' },
  { label: '🥟 North Campus GTB Nagar Momos & Snacks', query: 'momos gtb nagar' },
  { label: '🍹 Late Night Cyber Hub Gurugram Lounges', query: 'gurugram pub bar' }
];

const CHENNAI_PROMPTS = [
  { label: '🍛 Authentic Chettinad Chicken & Kola Urundai', query: 'chettinad kola urundai' },
  { label: '☕ Classic South Indian Filter Coffee & Dosa in T. Nagar', query: 'south indian coffee dosa t nagar' },
  { label: '🦐 Fresh Seafood & Prawn Biryani on ECR', query: 'seafood prawn ecr besant nagar' },
  { label: '🍽️ Fine Dining & BBQ in Nungambakkam', query: 'fine dining bbq nungambakkam' },
  { label: '🍮 Desserts & Mishti near Mylapore Temple', query: 'desserts sweets mylapore' }
];

const INDORE_PROMPTS = [
  { label: '🍚 Iconic Poha Jalebi Breakfast in Vijay Nagar', query: 'poha jalebi vijay nagar' },
  { label: '🍷 Sarafa Bazaar Night Street Food Crawl', query: 'sarafa night food street' },
  { label: '🥪 Chappan Dukan Snacks & Bhutte ka Kees', query: 'chappan dukan bhutte kees' },
  { label: '☕ Vijay Nagar Cafe with WiFi & Desserts', query: 'cafe wifi vijay nagar dessert' },
  { label: '🍝 Dal Baati Churma & Rajasthani Thali', query: 'dal baati churma rajasthani' }
];

const HYDERABAD_PROMPTS = [
  { label: '🍗 Authentic Hyderabadi Dum Biryani in Gachibowli', query: 'biryani gachibowli' },
  { label: '🍢 World-Famous Kebabs & Pathar Ka Gosht', query: 'kebab biryani' },
  { label: '🍸 Rooftop Craft Brewery in Jubilee Hills', query: 'brewery rooftop jubilee hills' },
  { label: '🍲 Great Buffet & Seafood in HITEC City', query: 'buffet seafood hitec city' },
  { label: '🍮 Double Ka Meetha & Shahi Tukda Desserts', query: 'desserts meetha' }
];

const AHMEDABAD_PROMPTS = [
  { label: '🍲 Royal Unlimited Gujarati Thali in Bodakdev', query: 'gujarati thali bodakdev' },
  { label: '🌙 Manek Chowk Midnight Food Crawl & Cheese Pizza', query: 'manek chowk street food' },
  { label: '☕ Sindhu Bhavan Road Cafe with WiFi & Desserts', query: 'cafe wifi sindhu bhavan' },
  { label: '🥙 Fafda Jalebi & Khaman Breakfast in Navrangpura', query: 'fafda jalebi khaman navrangpura' },
  { label: '🥗 Sev Tameta Nu Shaak & Kathiyawadi Khichdi', query: 'kathiyawadi thali' }
];

const BANGALORE_PROMPTS = [
  { label: '🍺 Iconic Microbrewery & Craft Beer in Indiranagar', query: 'brewery craft beer indiranagar' },
  { label: '🥞 Butter Benne Dosa & Filter Coffee in Malleshwaram', query: 'benne dosa coffee CTR' },
  { label: '🥗 Mangalorean Ghee Roast Prawns in Koramangala', query: 'ghee roast seafood koramangala' },
  { label: '☕ Work Cafe with WiFi & Desserts in HSR Layout', query: 'cafe wifi hsr layout' },
  { label: '🍨 Famous Death By Chocolate Sundae on Brigade Road', query: 'desserts sundae church street' }
];

const PUNE_PROMPTS = [
  { label: '🌶️ Spicy Puneri Misal Pav & Sol Kadi near FC Road', query: 'misal pav fc road' },
  { label: '☕ Classic Irani Bun Maska & Chai in Camp', query: 'irani cafe bun maska camp' },
  { label: '🍻 Trendy Rooftop Craft Brewery in Koregaon Park', query: 'brewery rooftop koregaon park' },
  { label: '🍱 Unlimited Royal Maharashtrian Thali in Deccan', query: 'maharashtrian thali deccan' },
  { label: '🍰 Shrewsbury Biscuits & Mango Mastani in Viman Nagar', query: 'bakery mastani viman nagar' }
];

const BHUBANESWAR_PROMPTS = [
  { label: '🍛 Authentic Unlimited Odia Thali & Dalma in Saheed Nagar', query: 'odia thali dalma saheed nagar' },
  { label: '🦀 Fresh Seafood Crab Kalia & Fish Besara in Patia', query: 'seafood crab fish patia' },
  { label: '🧁 Famous Bikalananda Kar Rasagola & Chhena Poda', query: 'rasagola chhena poda' },
  { label: '☕ Student Work Cafe with WiFi near KIIT Square', query: 'cafe wifi kiit patia' },
  { label: '🍢 Mutton Biryani & Kebabs near Master Canteen', query: 'biryani kebab master canteen' }
];

const GOA_PROMPTS = [
  { label: '🍛 Authentic Goan Fish Curry Rice & Bebinca in Panaji', query: 'goan fish curry rice bebinca panaji' },
  { label: '🦐 Garlic Butter Prawns & Crab Xacuti on Baga Beach', query: 'prawns crab xacuti baga' },
  { label: '🍷 Boutique Garden Dining & Cocktails in Assagao', query: 'boutique dining cocktails assagao' },
  { label: '☕ Latin Quarter Heritage Cafe in Fontainhas', query: 'cafe fontainhas latin quarter' },
  { label: '🍹 Beach Sunset Shack & Seafood in Palolem', query: 'shack seafood palolem' }
];

const JAIPUR_PROMPTS = [
  { label: '🍲 Royal Unlimited Rajasthani Dal Baati Churma', query: 'dal baati churma thali' },
  { label: '🌶️ Famous Rawat Pyaaz Kachori & Mirchi Bada on MI Road', query: 'pyaaz kachori rawat mi road' },
  { label: '🍖 Fiery Royal Laal Maas & Bajre Ki Roti in C-Scheme', query: 'laal maas c-scheme' },
  { label: '☕ Heritage Rooftop Cafe & Tea near Hawa Mahal', query: 'tea rooftop hawa mahal' },
  { label: '🍮 Traditional Ghevar & Mawa Kachori in Johari Bazaar', query: 'ghevar sweets johari bazaar' }
];

const KOCHI_PROMPTS = [
  { label: '🐟 Karimeen Pollichathu & Malabar Parota in Fort Kochi', query: 'karimeen pollichathu fort kochi' },
  { label: '🦐 Fresh Fish Molee & Prawn Roast near Marine Drive', query: 'fish molee prawn marine drive' },
  { label: '☕ Trendy Specialty Cafe in Panampilly Nagar', query: 'cafe panampilly nagar' },
  { label: '🍲 Authentic Malabar Biryani near Lulu Mall Edapally', query: 'biryani edapally lulu' },
  { label: '🥥 Soft Appam & Stew with Filter Coffee', query: 'appam stew south indian' }
];

const VADODARA_PROMPTS = [
  { label: '🍲 Iconic Mahakali Sev Usal & Chhas in Sayajigunj', query: 'sev usal sayajigunj' },
  { label: '🍱 Royal Unlimited Gujarati Thali in Alkapuri', query: 'gujarati thali alkapuri' },
  { label: '☕ Student Hangout Cafe near MS University Campus', query: 'cafe ms university fatehgunj' },
  { label: '🥙 Fafda Jalebi & Handvo in Mandvi Old City', query: 'fafda jalebi mandvi' },
  { label: '🍨 Havmor Sundae & Rajbhog Ice Cream on Old Padra Road', query: 'ice cream old padra' }
];

const TRICHY_PROMPTS = [
  { label: '🥘 Famous Trichy Kothu Parotta & Chettinad Chicken', query: 'kothu parotta chettinad' },
  { label: '☕ Crispy Onion Rava Dosa & Filter Coffee in Thillai Nagar', query: 'dosa filter coffee thillai nagar' },
  { label: '🥩 Kannappa Mutton Biryani & Nandu Masala', query: 'mutton biryani cantonment' },
  { label: '🥤 Fresh Elaneer Payasam near Srirangam Temple', query: 'elaneer payasam srirangam' },
  { label: '🍲 Traditional South Indian Pure Veg Meals', query: 'veg thali South indian' }
];

const KANPUR_PROMPTS = [
  { label: '🧁 World Famous Thaggu Ke Laddu & Badam Milk', query: 'thaggu ke laddu sweets' },
  { label: '🍢 Kanpur Special Kakori Kebab & Sultani Dal', query: 'kakori kebab swaroop nagar' },
  { label: '🍲 Baba Mutton Biryani & Chicken Tikka on Mall Road', query: 'biryani mall road' },
  { label: '☕ Student Chill Cafe near IIT Kanpur Campus', query: 'cafe iit kanpur kalyanpur' },
  { label: '🥙 Spicy Kanpur Chaat & Imarti in Arya Nagar', query: 'chaat arya nagar' }
];

const LUCKNOW_PROMPTS = [
  { label: '🍢 Legendary Tunday Galouti Kebab & Sheermal in Chowk', query: 'tunday galouti kebab chowk' },
  { label: '🍲 Royal Lucknowi Mutton Dum Biryani in Aminabad', query: 'lucknowi biryani aminabad' },
  { label: '🥗 Famous Royal Cafe Basket Chaat in Hazratganj', query: 'basket chaat hazratganj' },
  { label: '☕ Sharma Ji Ki Kulhad Chai & Bun Maska', query: 'sharma chai bun maska' },
  { label: '🍮 Creamy Prakash Kulfi & Shahi Tukda in Gomti Nagar', query: 'kulfi gomti nagar' }
];

const BENARAS_PROMPTS = [
  { label: '🥙 Iconic Banarasi Tamatar Chaat & Palak Patta Chaat', query: 'tamatar chaat godowlia' },
  { label: '🥣 Winter Special Banarasi Malaiyyo & Creamy Rabri', query: 'malaiyyo rabri ghats' },
  { label: '🥤 Famous Blue Lassi & Pehlwan Lassi on Dashashwamedh', query: 'blue lassi dashashwamedh' },
  { label: '🥘 Authentic Baati Chokha & Sattu Paratha near BHU', query: 'baati chokha bhu lanka' },
  { label: '☕ Subah-e-Banaras Ghatside Morning Cafe in Assi Ghat', query: 'cafe assi ghat' }
];

const SHIMLA_PROMPTS = [
  { label: '🍲 Authentic Himachali Siddu & Chha Gosht on Mall Road', query: 'siddu himachali mall road' },
  { label: '🥐 Heritage British Pastries & Coffee near Ridge', query: 'bakery pastries ridge' },
  { label: '☕ Mountain View Rooftop Cafe near Jakhu Temple', query: 'cafe rooftop jakhu' },
  { label: '🍵 Hot Butter Tea & Tibetan Noodles in Lakkar Bazaar', query: 'tea noodle lakkar bazaar' }
];

const MANALI_PROMPTS = [
  { label: '🐟 Fresh River Trout Fish Fry in Old Manali', query: 'trout fish old manali' },
  { label: '🍳 Shakshuka & Israeli Falafel near Hadimba Temple', query: 'israeli shakshuka cafe' },
  { label: '🍵 Traditional Himachali Dham & Siddu', query: 'himachali dham siddu' },
  { label: '☕ Bohemian Riverside Work Cafe in Solang Valley', query: 'cafe solang valley' }
];

const DARJEELING_PROMPTS = [
  { label: '🫖 First Flush Darjeeling Tea & Bakery at Glenary\'s', query: 'darjeeling tea bakery' },
  { label: '🥟 Steaming Hot Tibetan Momos & Thukpa in Chowrasta', query: 'momos thukpa chowrasta' },
  { label: '☕ Cozy Heritage Mountain Cafe near Toy Train Station', query: 'cafe toy train' },
  { label: '🍛 Authentic Bengali Fish Thali in Ghoom', query: 'bengali thali ghoom' }
];

const DEHRADUN_PROMPTS = [
  { label: '🥐 Landour Bakehouse Fresh Crepes & Croissants', query: 'landour bakehouse crepe' },
  { label: '🍛 Authentic Garhwali & Kumaoni Thali on Rajpur Road', query: 'kumaoni thali rajpur' },
  { label: '🥟 Tibetan Steam Momos & Soup near Clock Tower', query: 'momos clock tower' },
  { label: '☕ Student Hangout Cafe near FRI Campus', query: 'cafe fri clement town' }
];

const UDAIPUR_PROMPTS = [
  { label: '🍷 Lakefront Fine Dining on Lake Pichola', query: 'lakefront dining lake pichola' },
  { label: '🍲 Unlimited Royal Rajasthani Dal Baati Churma', query: 'dal baati churma thali' },
  { label: '🍖 Fiery Royal Laal Maas & Bajra Roti in Old City', query: 'laal maas old city' },
  { label: '☕ Lake View Sunset Rooftop Cafe near Fatehsagar', query: 'cafe rooftop fatehsagar' }
];

const JODHPUR_PROMPTS = [
  { label: '🌶️ Famous Jodhpuri Mirchi Bada & Mawa Kachori', query: 'mirchi bada mawa kachori' },
  { label: '🥤 Creamy Makhaniya Lassi near Clock Tower', query: 'makhaniya lassi clock tower' },
  { label: '🍲 Authentic Royal Marwari Thali in Sardarpura', query: 'marwari thali sardarpura' },
  { label: '☕ Fort View Rooftop Cafe near Mehrangarh', query: 'cafe rooftop mehrangarh' }
];

const AMRITSAR_PROMPTS = [
  { label: '🥙 World Famous Amritsari Kulcha with Chole', query: 'amritsari kulcha chole' },
  { label: '🍲 Legendary Kesar Da Dhaba Sarson Saag & Roti', query: 'sarson saag dhaba' },
  { label: '🥛 Tall Glass Creamy Amritsari Lassi on Lawrence Road', query: 'lassi lawrence road' },
  { label: '🐟 Crispy Amritsari Fish Fry near Town Hall', query: 'amritsari fish fry' }
];

const AGRA_PROMPTS = [
  { label: '🧁 Famous Panchi Agra Petha & Shahi Tukda', query: 'agra petha sweets' },
  { label: '🥙 Spicy Bedai Poori & Aloo in Sadar Bazaar', query: 'bedai poori sadar bazaar' },
  { label: '🍖 Royal Mughlai Kebabs & Tandoori Chicken', query: 'mughlai kebab tandoori' },
  { label: '☕ Taj View Rooftop Cafe in Taj Ganj', query: 'cafe rooftop taj ganj' }
];

const MANGALORE_PROMPTS = [
  { label: '🐟 Fresh Anjal Rava Fry & Fish Curry Mess', query: 'anjal fry seafood mess' },
  { label: '🥞 Soft Neer Dosa & Chicken Ghee Roast', query: 'neer dosa ghee roast' },
  { label: '🍨 Iconic Ideal Pabbas Ice Cream Sundae', query: 'pabbas ideal ice cream' },
  { label: '☕ Filter Coffee & Mangalurean Buns in Balmatta', query: 'filter coffee buns balmatta' }
];

const PUDUCHERRY_PROMPTS = [
  { label: '🥐 Fresh French Croissants & Crepes in White Town', query: 'french croissant white town' },
  { label: '🍕 Woodfired Italian Pizza near Rock Beach', query: 'pizza rock beach' },
  { label: '🦐 Spicy Chettinad Seafood Curry in Heritage Town', query: 'chettinad seafood heritage town' },
  { label: '☕ Organic Garden Cafe in Auroville', query: 'organic cafe auroville' }
];

const VISAKHAPATNAM_PROMPTS = [
  { label: '🍗 Famous Vizag Bamboo Chicken on RK Beach', query: 'bamboo chicken rk beach' },
  { label: '🦐 Spicy Andhra Royyala Veepudu & Crab Curry', query: 'royyala prawn seafood' },
  { label: '🍱 Unlimited Spicy Andhra Meals in Siripuram', query: 'andhra meals siripuram' },
  { label: '☕ Sea Facing Sunset Cafe on Rushikonda Beach', query: 'cafe rushikonda' }
];

const MADURAI_PROMPTS = [
  { label: '🥤 World Famous Madurai Famous Jigarthanda', query: 'jigarthanda famous' },
  { label: '🥩 Spicy Madurai Kari Dosa & Mutton Sukka', query: 'kari dosa mutton sukka' },
  { label: '☕ Fluffy Mallipoo Idli & Filter Coffee', query: 'idli filter coffee' },
  { label: '🍲 Traditional Chettinad Non-Veg Feast', query: 'chettinad non-veg mess' }
];

const SURAT_PROMPTS = [
  { label: '🍲 Famous Jani Surti Locho with Butter & Sev', query: 'surti locho jani' },
  { label: '🍮 Rich Surti Ghari & Mawa Sweets', query: 'ghari sweets' },
  { label: '🥤 Thick Chilled Surti Cold Coco on Ghod Dod Road', query: 'cold coco ghod dod' },
  { label: '🥙 Gujarati Fafda Jalebi & Undhiyu in Old City', query: 'fafda jalebi undhiyu' }
];

const NAGPUR_PROMPTS = [
  { label: '🍖 Fiery Saoji Mutton Curry & Roti in Sadar', query: 'saoji mutton sadar' },
  { label: '🥣 Spicy Nagpur Tarri Poha with Extra Chana Tarri', query: 'tarri poha ramji' },
  { label: '🍊 Iconic Haldiram\'s Orange Barfi & Sweets', query: 'orange barfi haldirams' },
  { label: '☕ Sunset Lakefront Cafe near Futala Lake', query: 'cafe futala lake' }
];

const CHANDIGARH_PROMPTS = [
  { label: '🍲 Amritsari Chole Bhature & Lassi in Sector 17', query: 'chole bhature sector 17' },
  { label: '🍺 Craft Brewery & Rooftop Lounge in Sector 26', query: 'craft beer brewery sector 26' },
  { label: '🍗 Butter Chicken & Roomali Roti at Pal Dhaba', query: 'butter chicken pal dhaba' },
  { label: '☕ European Garden Cafe near Sukhna Lake', query: 'cafe sukhna lake' }
];

const GUWAHATI_PROMPTS = [
  { label: '🍛 Authentic Assamese Thali & Fish Tenga on GS Road', query: 'assamese thali masor tenga' },
  { label: '🦆 Spicy Assamese Duck Curry & Pork Khorika', query: 'duck curry pork khorika' },
  { label: '☕ Brahmaputra Riverfront Cafe & Tea Lounge', query: 'cafe riverfront tea' },
  { label: '🥟 Steaming Momos & Thukpa in Pan Bazaar', query: 'momos thukpa pan bazaar' }
];

const PATNA_PROMPTS = [
  { label: '🌾 Famous Maurya Lok Litti Chokha with Ghee', query: 'litti chokha maurya lok' },
  { label: '🍮 Traditional Bihari Khaja, Tilkut & Anarsa', query: 'khaja tilkut sweets' },
  { label: '🍲 Authentic Bihari Mutton Curry on Boring Road', query: 'bihari mutton boring road' },
  { label: '☕ Ganga Path Riverfront Chill Cafe', query: 'cafe ganga path' }
];

const NASHIK_PROMPTS = [
  { label: '🍷 Sula Vineyards Wine Tasting & Cheese Bistro', query: 'sula wine tasting bistro' },
  { label: '🌶️ Fiery Nashik Misal Pav with Tarri on College Road', query: 'nashik misal pav college road' },
  { label: '🥣 Sabudana Vada & Chhas near Panchavati Ramkund', query: 'sabudana vada panchavati' },
  { label: '☕ Garden Cafe near Gangapur Road', query: 'cafe gangapur road' }
];

const COIMBATORE_PROMPTS = [
  { label: '🥩 Famous Kongunadu Mutton Biryani in RS Puram', query: 'kongunadu mutton biryani' },
  { label: '🥞 Iconic Annapoorna Ghee Roast Dosa & Coffee', query: 'annapoorna ghee roast coffee' },
  { label: '🍗 Pallipalayam Chicken & Nattu Kozhi Curry', query: 'pallipalayam chicken' },
  { label: '☕ Cafe & Bakery on Race Course Road', query: 'cafe race course' }
];

const SRINAGAR_PROMPTS = [
  { label: '🍲 Royal Kashmiri Wazwan 36-Course Feast', query: 'kashmiri wazwan rogan josh' },
  { label: '🍵 Authentic Kashmiri Kahwa Tea & Saffron Bakery', query: 'kahwa tea saffron bakery' },
  { label: '⛵ Houseboat Waterfront Dining on Dal Lake', query: 'dal lake houseboat dining' },
  { label: '☕ Heritage Tea Room in Lal Chowk', query: 'chai jaai lal chowk' }
];

const RISHIKESH_PROMPTS = [
  { label: '🧘 Authentic Sattvik Ayurvedic Thali in Swarg Ashram', query: 'sattvik ayurvedic thali' },
  { label: '🍕 Woodfired Pizza & Organic Cafe in Tapovan', query: 'pizza cafe tapovan' },
  { label: '☕ Riverfront Ganga Aarti Dining near Triveni Ghat', query: 'ganga riverfront cafe' }
];

const DHARAMSHALA_PROMPTS = [
  { label: '🥟 Steaming Tibetan Momos & Thukpa in McLeodGanj', query: 'tibetan momos thukpa' },
  { label: '🍰 Iconic Bhagsu Cake & Italian Pasta in Dharamkot', query: 'bhagsu cake dharamkot' },
  { label: '🍲 Traditional Kangra Dham Feast', query: 'kangra dham food' }
];

const LEH_PROMPTS = [
  { label: '🍲 Ladakhi Skyu & Chutagi Pasta in Changspa', query: 'skyu chutagi changspa' },
  { label: '🍵 Gur Gur Salted Butter Tea & Bakery', query: 'butter tea bakery' },
  { label: '🏔️ Palace View Tibetan Cafe in Main Bazaar', query: 'tibetan cafe main bazaar' }
];

const GANGTOK_PROMPTS = [
  { label: '🥩 Sikkimese Phagshapa & Sel Roti on MG Marg', query: 'sikkimese phagshapa mg marg' },
  { label: '🥟 Tibetan Momos & Thukpa near Rumtek', query: 'momos thukpa rumtek' },
  { label: '☕ Himalayan Rooftop Cafe with Kanchenjunga View', query: 'cafe rooftop view' }
];

const NAINITAL_PROMPTS = [
  { label: '🥣 Authentic Kumaoni Ras & Bhatt Ki Churdkani', query: 'kumaoni ras bhatt' },
  { label: '🧁 Heritage Bakery & Baal Mithai in Mallital', query: 'bakery baal mithai mallital' },
  { label: '⛵ Lakefront Dining on Naini Promenade', query: 'lakefront dining naini' }
];

const JAISALMER_PROMPTS = [
  { label: '🏰 Golden Fort Rooftop Dining & Rajasthani Thali', query: 'fort rooftop dal baati' },
  { label: '🐪 Ker Sangri & Gatte Ki Sabzi near Patwon Haveli', query: 'ker sangri gatte sabzi' },
  { label: '🌅 Sunset Dunes Desert Dining in Sam', query: 'desert dunes dining' }
];

const BIKANER_PROMPTS = [
  { label: '🧁 World Famous Bikaneri Bhujia & Rasgulla', query: 'bhujia rasgulla sweets' },
  { label: '🥟 Crispy Khasta Kachori near Kote Gate', query: 'khasta kachori kote gate' },
  { label: '🏰 Royal Heritage Dining near Junagarh Fort', query: 'heritage dining junagarh' }
];

const AJMER_PROMPTS = [
  { label: '🥞 World Famous Pushkar Malpua & Rabri', query: 'pushkar malpua rabri' },
  { label: '🍲 Ajmeri Mughlai Biryani near Dargah Sharif', query: 'ajmeri biryani dargah' },
  { label: '⛵ Ana Sagar Lakefront Dining', query: 'lakefront dining ana sagar' }
];

const GWALIOR_PROMPTS = [
  { label: '🥙 Bedai Poori & Aloo in Maharaj Bada', query: 'bedai poori maharaj bada' },
  { label: '🧁 Morena Gajak & Sweets near Phoolbagh', query: 'morena gajak sweets' },
  { label: '🏰 Fort View Royal Dining near Man Singh Palace', query: 'fort view royal dining' }
];

const MYSORE_PROMPTS = [
  { label: '🧁 World Famous Original Mysore Pak', query: 'mysore pak sweets' },
  { label: '🥞 Iconic Mylari Mysore Masala Dosa', query: 'mylari masala dosa' },
  { label: '☕ VV Mohalla Artisan Cafe & Filter Coffee', query: 'cafe filter coffee vv mohalla' }
];

const TRIVANDRUM_PROMPTS = [
  { label: '🍃 Traditional Kerala Banana Leaf Sadya', query: 'kerala sadya East fort' },
  { label: '🐟 Kovalam Beach Seafood Grill & Fish Curry', query: 'seafood grill kovalam' },
  { label: '🥞 Appam with Stew & Pazham Pori', query: 'appam stew pazham pori' }
];

const KOZHIKODE_PROMPTS = [
  { label: '🍢 World Famous Paragon Malabar Dum Biryani', query: 'paragon malabar biryani' },
  { label: '🧁 Calicut Sweet Halwa on SM Street', query: 'calicut halwa sm street' },
  { label: '🏖️ Sunset Teatime Snacks on Kozhikode Beach', query: 'teatime snacks beach' }
];

const VIJAYAWADA_PROMPTS = [
  { label: '🌶️ Spicy Vijayawada Biryani & Gongura Mutton', query: 'vijayawada biryani gongura' },
  { label: '🧆 Hot Punugulu & Tiffins on Bandar Road', query: 'punugulu tiffins bandar road' },
  { label: '🌊 Krishna Riverfront Dining near Prakasam Barrage', query: 'riverfront dining' }
];

const TIRUPATI_PROMPTS = [
  { label: '🛕 Famous Tirupati Laddu & Prasadam', query: 'tirupati laddu prasadam' },
  { label: '🍃 Authentic Andhra Banana Leaf Meals', query: 'andhra banana leaf meals' },
  { label: '🥞 Crispy Ghee Roast Dosa near Alipiri Gate', query: 'ghee roast dosa alipiri' }
];

const BHOPAL_PROMPTS = [
  { label: '🍲 Iconic Bhopali Mutton Korma & Suleimani Chai', query: 'bhopali mutton korma chai' },
  { label: '🌽 Bhutte Ka Kees & Poha Jalebi in New Market', query: 'bhutte kees poha jalebi' },
  { label: '🌊 Upper Lake VIP Road Sunset Cafe', query: 'upper lake cafe vip road' }
];

const UJJAIN_PROMPTS = [
  { label: '🛕 Mahakal Prasadam & Sattvik Thali', query: 'mahakal prasadam sattvik' },
  { label: '🥣 Spicy Sabudana Khichdi & Malpua on Ram Ghat', query: 'sabudana khichdi malpua' },
  { label: '☕ Freeganj Food Street Tiffins', query: 'freeganj food street' }
];

const RAJKOT_PROMPTS = [
  { label: '👑 Authentic Kathiyawadi Thali & Ringan Oro', query: 'kathiyawadi thali ringan oro' },
  { label: '🍧 Famous Rajkot Gola & Fafda Chutney', query: 'rajkot gola fafda' },
  { label: '☕ Race Course Promenade Cafe', query: 'race course cafe' }
];

const RANCHI_PROMPTS = [
  { label: '🧆 Jharkhand Dhuska & Pittha in Main Road', query: 'dhuska pittha main road' },
  { label: '🍄 Rugra Wild Mushroom Curry', query: 'rugra mushroom curry' },
  { label: '⛰️ Rock Garden Lakefront Dining', query: 'rock garden lakefront' }
];

const RAIPUR_PROMPTS = [
  { label: '🥣 Chhattisgarhi Chela, Fara & Dubki Kadhi', query: 'chhattisgarhi chela fara' },
  { label: '🌊 Marine Drive Telibandha Lake Cafe', query: 'marine drive telibandha lake' },
  { label: '🍲 Pandri Food Market Chaat & Sweets', query: 'pandri food market' }
];

const SILIGURI_PROMPTS = [
  { label: '🥟 Steaming Momos & Thukpa in Matigara', query: 'momos thukpa matigara' },
  { label: '🐟 North Bengal Fish Thali on Hill Cart Road', query: 'north bengal fish thali' },
  { label: '☕ Darjeeling First Flush Tea Lounge', query: 'darjeeling tea lounge' }
];

const MURSHIDABAD_PROMPTS = [
  { label: '🕌 Murshidabadi Nawabi Biryani near Hazarduari', query: 'murshidabadi nawabi biryani' },
  { label: '🧁 Famous Chhana Bora & Manohara Sweets', query: 'chhana bora manohara sweets' },
  { label: '🐟 Fresh Ilish Fish Jhol on Cossimbazar Road', query: 'ilish fish jhol' }
];

const SHANTINIKETAN_PROMPTS = [
  { label: '🎨 Traditional Bengali Thali in Sonajhuri Haat', query: 'bengali thali sonajhuri' },
  { label: '🐟 Pabda Jhol & Basanti Pulao near Visva-Bharati', query: 'pabda jhol basanti pulao' },
  { label: '🧁 Kalo Jam & Chanar Payesh Sweet Shop', query: 'kalo jam payesh sweets' }
];

const BARDHAMAN_PROMPTS = [
  { label: '🧁 World-Famous GI Mihidana & Sitabhog', query: 'bardhaman mihidana sitabhog' },
  { label: '🥙 Burdwan Kachori-Tarkari near Curzon Gate', query: 'burdwan kachori curzon gate' },
  { label: '🍗 Desi Chicken Curry near Rajbati', query: 'chicken curry rajbati' }
];

const DIGHA_PROMPTS = [
  { label: '🦀 Fresh Sea Crab Curry & Pomfret Fry on Beach', query: 'pomfret fry crab curry' },
  { label: '🦐 Chingri Malaikari in New Digha Promenade', query: 'chingri malaikari digha' },
  { label: '🥥 Beachside Coconut Water & Fish Fry Stalls', query: 'fish fry stalls beach' }
];

const CHANDANNAGAR_PROMPTS = [
  { label: '🧁 GI Jolbhora Sandesh on Chandannagar Strand', query: 'jolbhora sandesh strand' },
  { label: '🥐 French Bakery Pastries near Sacred Heart', query: 'french bakery pastries' },
  { label: '🐟 Hooghly Riverfront Fish Fry & Kathi Rolls', query: 'hooghly fish fry kathi rolls' }
];

const KALIMPONG_PROMPTS = [
  { label: '🧀 Kalimpong Artisan Cheese & Lollipops', query: 'kalimpong cheese lollipops' },
  { label: '🥟 Steamed Tibetan Momos & Thukpa in Main Bazaar', query: 'tibetan momos thukpa' },
  { label: '☕ Delo Park Hill Viewpoint Cafe', query: 'delo park viewpoint cafe' }
];

const MALDA_PROMPTS = [
  { label: '🥭 Famous Malda Fazli & Himsagar Mango Delicacies', query: 'malda fazli mango' },
  { label: '🧁 Malda Kansat Sweet & Posto Bora', query: 'malda kansat sweet posto bora' },
  { label: '🐟 River Fish Curry near English Bazar', query: 'river fish curry english bazar' }
];

const DURGAPUR_PROMPTS = [
  { label: '🐟 Bengali Bhat-Mach & Mutton Kosha in City Centre', query: 'bengali fish mutton kosha' },
  { label: '🧁 Rosogolla & Sandesh Sweets in Benachity', query: 'rosogolla sandesh sweets' },
  { label: '☕ Junction Mall Plaza Cafe & Fast Food', query: 'junction mall cafe' }
];

const ASANSOL_PROMPTS = [
  { label: '🍲 Asansol Mughlai Biryani & Mutton Korma', query: 'asansol mughlai biryani' },
  { label: '🥙 Kachori-Alur Dom on GT Road Market', query: 'kachori alur dom gt road' },
  { label: '🥤 Beguni & Chop Muri Teatime Snacks', query: 'chop muri snacks' }
];

const BANDEL_PROMPTS = [
  { label: '🧀 Historic Bandel Smoked Cheese', query: 'bandel smoked cheese' },
  { label: '🛕 Tarakeswar Temple Prasad & Sweets', query: 'tarakeswar prasad sweets' },
  { label: '🐟 Hooghly Riverfront Fish Jhol', query: 'hooghly riverfront fish jhol' }
];

const GAYA_PROMPTS = [
  { label: '🧁 World-Famous Gaya Tilkut, Anarsa & Lai', query: 'gaya tilkut anarsa lai' },
  { label: '🧆 Authentic Litti Chokha near Bodh Gaya Mahabodhi', query: 'litti chokha bodh gaya' },
  { label: '🥤 Refreshing Sattu Sharbat near Vishnupad Temple', query: 'sattu sharbat vishnupad' }
];

const MUZAFFARPUR_PROMPTS = [
  { label: '🍓 Shahi Litchi Delicacies in Motijheel', query: 'shahi litchi motijheel' },
  { label: '🥣 Muzaffarpur Katarni Chura Fry & Kachori', query: 'katarni chura kachori' },
  { label: '🐟 Bihari Fish Curry & Hot Malpua', query: 'bihari fish curry malpua' }
];

const DARBHANGA_PROMPTS = [
  { label: '🐟 Authentic Mithila Machh-Bhat (Fish Curry)', query: 'mithila machh bhat' },
  { label: '🥣 Makhana Kheer & Dahi-Chura near Raj Palace', query: 'makhana kheer dahi chura' },
  { label: '🧁 Khadik Khaja Sweet Shop in Tower Chowk', query: 'khadik khaja tower chowk' }
];

const NALANDA_PROMPTS = [
  { label: '🧁 GI-Tagged Silao Ka Khaja Sweet Market', query: 'silao khaja sweet' },
  { label: '🥛 Creamy Rajgir Rabri & Pedha near Kund Area', query: 'rajgir rabri pedha' },
  { label: '🛕 Sattvik Bihari Thali near Nalanda Ruins', query: 'sattvik bihari thali nalanda' }
];

const BHAGALPUR_PROMPTS = [
  { label: '🌾 Bhagalpuri Katarni Rice Meals & Desi Mutton', query: 'katarni rice desi mutton' },
  { label: '🧁 Bhagalpuri Creamy Pedha near Station Road', query: 'bhagalpuri pedha sweets' },
  { label: '🧆 Sattu Paratha & Chura Fry in Tilkamanjhi', query: 'sattu paratha tilkamanjhi' }
];

const MUNGER_PROMPTS = [
  { label: '🧘 Munger Sweets & Tilkut near Fort Citadel', query: 'munger tilkut sweets fort' },
  { label: '🐟 Ganga Riverfront Bihari Fish Curry', query: 'riverfront fish curry munger' },
  { label: '🥣 Chura Jhal Fry & Desi Mutton Curry', query: 'chura jhal mutton' }
];

const ARA_PROMPTS = [
  { label: '🧁 GI-Tagged Udwantnagar Belgrami Sweet', query: 'udwantnagar belgrami sweet' },
  { label: '🧆 Bhojpuri Litti Chokha near Aranya Devi', query: 'bhojpuri litti chokha' },
  { label: '🍲 Desi Mutton & Sattu Paratha in Gopaali Chowk', query: 'desi mutton sattu paratha' }
];

const PURNEA_PROMPTS = [
  { label: '🐟 Seemanchal Fish Curry in Line Bazaar', query: 'seemanchal fish curry line bazaar' },
  { label: '🍗 Desi Chicken Curry & Litti Chokha', query: 'desi chicken litti chokha' },
  { label: '🥤 Sattu Drinks & Chura Dahi in Bhatta Bazaar', query: 'sattu drinks bhatta bazaar' }
];

const BEGUSARAI_PROMPTS = [
  { label: '🧁 Begusarai Sweets & Crispy Khaja', query: 'begusarai sweets khaja' },
  { label: '🧆 Litti Chokha & Bihari Veg Thali in Traffic Chowk', query: 'litti chokha veg thali' },
  { label: '🍲 Desi Mutton Curry near Simaria Ghat', query: 'desi mutton simaria' }
];

const CHHAPRA_PROMPTS = [
  { label: '🧆 Chhapra Litti Chokha & Sattu Puri', query: 'chhapra litti chokha sattu puri' },
  { label: '🍲 Bihari Mutton Curry near Municipal Chowk', query: 'bihari mutton municipal chowk' },
  { label: '🧁 Khaja & Chura Jhal in Main Bazaar', query: 'khaja chura jhal main bazaar' }
];

const PORTBLAIR_PROMPTS = [
  { label: '🦞 Island Lobster Grill & Beachside Seafood Shack', query: 'island lobster grill beach shack' },
  { label: '🥥 Coconut Prawn Curry in Aberdeen Bazaar', query: 'coconut prawn curry aberdeen' },
  { label: '🐟 Fresh Seafood Platter near Cellular Jail', query: 'seafood platter cellular jail' }
];

const ALLEPPEY_PROMPTS = [
  { label: '🦆 Houseboat Kuttanad Duck Curry in Punnamada', query: 'kuttanad duck curry houseboats' },
  { label: '🐟 Karimeen Pollichathu on Marari Beach Coast', query: 'karimeen pollichathu marari' },
  { label: '🍶 Toddy Shop Seafood & Hot Toddy Appam', query: 'toddy shop seafood appam' }
];

const UDUPI_PROMPTS = [
  { label: '🛕 Original World-Famous Udupi Masala Dosa', query: 'udupi masala dosa temple' },
  { label: '🧆 Crispy Goli Baje & Tuppa Dosa in Mitra Samaj', query: 'goli baje tuppa dosa' },
  { label: '🍨 Iconic Gadbad Ice Cream Sundae in Manipal', query: 'gadbad ice cream manipal' }
];

const KANNUR_PROMPTS = [
  { label: '🍲 Kannur Malabar Dum Biryani in Thalassery', query: 'kannur malabar dum biryani' },
  { label: '🥧 Traditional Chattipathiri & Unnakaya Sweets', query: 'chattipathiri unnakaya' },
  { label: '🐟 Mopla Seafood Curry near Fort St Angelo', query: 'mopla seafood fort' }
];

const OOTY_PROMPTS = [
  { label: '🍫 Ooty Homemade Handmade Chocolates', query: 'ooty homemade chocolates' },
  { label: '🥐 Crispy Nilgiri Varkey & Bakery Pastries', query: 'nilgiri varkey bakery pastries' },
  { label: '☕ Fresh Nilgiri Tea Lounge near Botanical Garden', query: 'nilgiri tea botanical garden' }
];

const KODAIKANAL_PROMPTS = [
  { label: '🧀 Artisan Hill Cheese Toast & Warm Mushroom Soup', query: 'hill cheese warm mushroom soup' },
  { label: '🍫 Kodai Chocolate Fudge in Lake Promenade', query: 'chocolate fudge kodai lake' },
  { label: '☕ South Indian Tiffins & Lake View Cafe', query: 'south indian tiffins lakeview' }
];

const MUNNAR_PROMPTS = [
  { label: '☕ Spicy Cardamom & Pepper Tea in Tea Gardens', query: 'cardamom pepper tea munnar' },
  { label: '🫓 Kerala Malabar Parota & Fresh River Fish Fry', query: 'malabar parota river fish fry' },
  { label: '🍃 Traditional Grand Kerala Sadya in Thekkady', query: 'kerala sadya thekkady' }
];

const MUSSOORIE_PROMPTS = [
  { label: '🥐 Landour Bakehouse Crepes & Fresh Pastries', query: 'landour bakehouse crepes' },
  { label: '🍳 Famous Cheese Omelette in Mall Road', query: 'cheese omelette mall road' },
  { label: '🥟 Pahadi Thali & Steamed Tibetan Momos', query: 'pahadi thali tibetan momos' }
];

const KOLHAPUR_PROMPTS = [
  { label: '🌶️ World-Famous Spicy Tambda & Pandhra Rassa', query: 'tambda rassa pandhra rassa' },
  { label: '🥣 Authentic Kolhapuri Misal Pav in Phadtare', query: 'kolhapuri misal pav' },
  { label: '🍖 Kolhapuri Mutton Sukka near Mahalaxmi Temple', query: 'kolhapuri mutton sukka' }
];

const AURANGABAD_PROMPTS = [
  { label: '🍞 Authentic Naan Qalia near Bibi Ka Maqbara', query: 'naan qalia bibi maqbara' },
  { label: '🌾 Fresh Hurda Party Meals in Nirala Bazaar', query: 'hurda party meals' },
  { label: '🍛 Traditional Marathwada Thali & Shev Bhaji', query: 'marathwada thali shev bhaji' }
];

const CUTTACK_PROMPTS = [
  { label: '🧆 Legendary Cuttack Dahi Bara Aloo Dum', query: 'cuttack dahi bara aloo dum' },
  { label: '🧁 GI-Tagged Chena Gaja Sweets in Choudhury Bazaar', query: 'chena gaja sweets' },
  { label: '🍲 Cuttack Biryani & Odia Thali near Barabati', query: 'cuttack biryani odia thali' }
];

const JABALPUR_PROMPTS = [
  { label: '🧁 Famous Khoya Jalebi & MP Poha Jalebi', query: 'khoya jalebi poha jalebi' },
  { label: '🧆 Hot Sabudana Vada near Bhedaghat Marble Rocks', query: 'sabudana vada bhedaghat' },
  { label: '🍲 Desi Mutton Korma in Civic Center', query: 'mutton korma civic center' }
];

const JAMMU_PROMPTS = [
  { label: '🍞 Unique Kashmiri Kalari Kulcha in Raghunath Bazaar', query: 'kalari kulcha raghunath' },
  { label: '🍛 Iconic Jammu Rajma Chawal & Dogra Thali', query: 'jammu rajma chawal' },
  { label: '🌾 Sund Panjeeri & Sattvik Vaishno Thali', query: 'sund panjeeri vaishno thali' }
];

const SHILLONG_PROMPTS = [
  { label: '🍲 Khasi Jadoh & Dohneiiong (Pork Black Sesame)', query: 'khasi jadoh dohneiiong pork' },
  { label: '🌿 Bamboo Shoot Curry in Police Bazar Cafes', query: 'bamboo shoot curry police bazar' },
  { label: '☕ Dylan\'s Cafe & Umiam Lake View Dining', query: 'dylans cafe umiam lake' }
];

const IMPHAL_PROMPTS = [
  { label: '🥗 Manipuri Eromba & Singju Fresh Salad', query: 'manipuri eromba singju' },
  { label: '🐟 Local Manipur Fish Curry in Ima Keithel', query: 'fish curry ima keithel' },
  { label: '🍲 Traditional Meitei Local Meals near Kangla Fort', query: 'meitei local meals kangla' }
];

const AIZAWL_PROMPTS = [
  { label: '🍲 Traditional Mizo Bai & Vawksa Rep (Smoked Pork)', query: 'mizo bai vawksa rep smoked pork' },
  { label: '🌿 Bamboo Shoot Pork Curry in Bara Bazar', query: 'bamboo shoot pork bara bazar' },
  { label: '☕ Reiek Peak Viewpoint Cafe & Mizo Thali', query: 'reiek peak cafe mizo thali' }
];

const KOHIMA_PROMPTS = [
  { label: '🌶️ Naga Smoked Pork with Axone & Raja Mircha', query: 'naga smoked pork axone raja mircha' },
  { label: '🌾 Hornbill Heritage Feast in Kisama Village', query: 'hornbill heritage feast kisama' },
  { label: '🍲 Bamboo Shoot Pork Curry in Kohima Town', query: 'bamboo shoot pork kohima' }
];

const AGARTALA_PROMPTS = [
  { label: '🏰 Tripuri Mui Borok & Royal Palace Feast', query: 'tripuri mui borok palace' },
  { label: '🌿 Bamboo Shoots & Tripuri Fish Curry', query: 'bamboo shoots tripuri fish curry' },
  { label: '☕ Ujjayanta Heritage Park Terrace Cafe', query: 'ujjayanta heritage park cafe' }
];

const ITANAGAR_PROMPTS = [
  { label: '🌶️ Arunachali Lukter & Chura Sabji near Ita Fort', query: 'arunachali lukter chura sabji' },
  { label: '🥟 Himalayan Steamed Momos & Pika Pila', query: 'himalayan momos pika pila' },
  { label: '🌊 Ganga Lake Gyakar Sinyi Lakeside Cafe', query: 'ganga lake lakeside cafe' }
];

const JAMSHEDPUR_PROMPTS = [
  { label: '☕ Bistupur Heritage Cafes & Bakeries', query: 'bistupur heritage cafes' },
  { label: '🧆 Jharkhand Dhuska & Bhojpuri Litti Chokha', query: 'jharkhand dhuska litti chokha' },
  { label: '🌳 Jubilee Park Promenade Dining', query: 'jubilee park promenade' }
];

const DHANBAD_PROMPTS = [
  { label: '🍢 Coalfield Kebabs near Bank More', query: 'coalfield kebabs bank more' },
  { label: '🧆 Bihari Litti Chokha & Sattu Paratha', query: 'bihari litti chokha sattu paratha' },
  { label: '🧁 Dhanbad Sweets & Maithon Lake View Dining', query: 'dhanbad sweets maithon lake' }
];

const ROURKELA_PROMPTS = [
  { label: '🧁 GI-Tagged Odia Chhena Poda Sweets', query: 'chhena poda sweets rourkela' },
  { label: '🍛 Authentic Odia Thali in Civil Township', query: 'odia thali civil township' },
  { label: '🍟 Sector 5 Fast Food Street Snacks', query: 'sector 5 street food' }
];

const SOLAPUR_PROMPTS = [
  { label: '🌾 Solapuri Shenga Chutney & Jowar Bhakri', query: 'solapuri shenga chutney jowar bhakri' },
  { label: '🍖 Mutton Kheema & Shenga Ladoo in Navi Peth', query: 'mutton kheema shenga ladoo' },
  { label: '🛕 Siddheshwar Temple Prasad & Sweets', query: 'siddheshwar temple prasad' }
];

const VELLORE_PROMPTS = [
  { label: '🍲 World-Famous Ambur Star Mutton Biryani', query: 'ambur star mutton biryani' },
  { label: '☕ Vellore Tiffins & Filter Coffee near VIT', query: 'vellore tiffins filter coffee' },
  { label: '🏰 Fort View Fine Dining near Vellore Fort', query: 'fort view dining vellore' }
];

export default function AiAssistantModal({
  selectedCity,
  allRestaurants,
  onClose,
  onSelectRestaurant
}) {
  const [query, setQuery] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  let presets = MUMBAI_PROMPTS;
  if (selectedCity === 'Kolkata') presets = KOLKATA_PROMPTS;
  else if (selectedCity === 'Delhi') presets = DELHI_PROMPTS;
  else if (selectedCity === 'Chennai') presets = CHENNAI_PROMPTS;
  else if (selectedCity === 'Indore') presets = INDORE_PROMPTS;
  else if (selectedCity === 'Hyderabad') presets = HYDERABAD_PROMPTS;
  else if (selectedCity === 'Ahmedabad') presets = AHMEDABAD_PROMPTS;
  else if (selectedCity === 'Bangalore') presets = BANGALORE_PROMPTS;
  else if (selectedCity === 'Pune') presets = PUNE_PROMPTS;
  else if (selectedCity === 'Bhubaneswar') presets = BHUBANESWAR_PROMPTS;
  else if (selectedCity === 'Goa') presets = GOA_PROMPTS;
  else if (selectedCity === 'Jaipur') presets = JAIPUR_PROMPTS;
  else if (selectedCity === 'Kochi') presets = KOCHI_PROMPTS;
  else if (selectedCity === 'Vadodara') presets = VADODARA_PROMPTS;
  else if (selectedCity === 'Trichy') presets = TRICHY_PROMPTS;
  else if (selectedCity === 'Kanpur') presets = KANPUR_PROMPTS;
  else if (selectedCity === 'Lucknow') presets = LUCKNOW_PROMPTS;
  else if (selectedCity === 'Benaras') presets = BENARAS_PROMPTS;
  else if (selectedCity === 'Shimla') presets = SHIMLA_PROMPTS;
  else if (selectedCity === 'Manali') presets = MANALI_PROMPTS;
  else if (selectedCity === 'Darjeeling') presets = DARJEELING_PROMPTS;
  else if (selectedCity === 'Dehradun') presets = DEHRADUN_PROMPTS;
  else if (selectedCity === 'Udaipur') presets = UDAIPUR_PROMPTS;
  else if (selectedCity === 'Jodhpur') presets = JODHPUR_PROMPTS;
  else if (selectedCity === 'Amritsar') presets = AMRITSAR_PROMPTS;
  else if (selectedCity === 'Agra') presets = AGRA_PROMPTS;
  else if (selectedCity === 'Mangalore') presets = MANGALORE_PROMPTS;
  else if (selectedCity === 'Puducherry') presets = PUDUCHERRY_PROMPTS;
  else if (selectedCity === 'Visakhapatnam') presets = VISAKHAPATNAM_PROMPTS;
  else if (selectedCity === 'Madurai') presets = MADURAI_PROMPTS;
  else if (selectedCity === 'Surat') presets = SURAT_PROMPTS;
  else if (selectedCity === 'Nagpur') presets = NAGPUR_PROMPTS;
  else if (selectedCity === 'Chandigarh') presets = CHANDIGARH_PROMPTS;
  else if (selectedCity === 'Guwahati') presets = GUWAHATI_PROMPTS;
  else if (selectedCity === 'Patna') presets = PATNA_PROMPTS;
  else if (selectedCity === 'Nashik') presets = NASHIK_PROMPTS;
  else if (selectedCity === 'Coimbatore') presets = COIMBATORE_PROMPTS;
  else if (selectedCity === 'Srinagar') presets = SRINAGAR_PROMPTS;
  else if (selectedCity === 'Rishikesh') presets = RISHIKESH_PROMPTS;
  else if (selectedCity === 'Dharamshala') presets = DHARAMSHALA_PROMPTS;
  else if (selectedCity === 'Leh') presets = LEH_PROMPTS;
  else if (selectedCity === 'Gangtok') presets = GANGTOK_PROMPTS;
  else if (selectedCity === 'Nainital') presets = NAINITAL_PROMPTS;
  else if (selectedCity === 'Jaisalmer') presets = JAISALMER_PROMPTS;
  else if (selectedCity === 'Bikaner') presets = BIKANER_PROMPTS;
  else if (selectedCity === 'Ajmer') presets = AJMER_PROMPTS;
  else if (selectedCity === 'Gwalior') presets = GWALIOR_PROMPTS;
  else if (selectedCity === 'Mysore') presets = MYSORE_PROMPTS;
  else if (selectedCity === 'Trivandrum') presets = TRIVANDRUM_PROMPTS;
  else if (selectedCity === 'Kozhikode') presets = KOZHIKODE_PROMPTS;
  else if (selectedCity === 'Vijayawada') presets = VIJAYAWADA_PROMPTS;
  else if (selectedCity === 'Tirupati') presets = TIRUPATI_PROMPTS;
  else if (selectedCity === 'Bhopal') presets = BHOPAL_PROMPTS;
  else if (selectedCity === 'Ujjain') presets = UJJAIN_PROMPTS;
  else if (selectedCity === 'Rajkot') presets = RAJKOT_PROMPTS;
  else if (selectedCity === 'Ranchi') presets = RANCHI_PROMPTS;
  else if (selectedCity === 'Raipur') presets = RAIPUR_PROMPTS;
  else if (selectedCity === 'Siliguri') presets = SILIGURI_PROMPTS;
  else if (selectedCity === 'Murshidabad') presets = MURSHIDABAD_PROMPTS;
  else if (selectedCity === 'Shantiniketan') presets = SHANTINIKETAN_PROMPTS;
  else if (selectedCity === 'Bardhaman') presets = BARDHAMAN_PROMPTS;
  else if (selectedCity === 'Digha') presets = DIGHA_PROMPTS;
  else if (selectedCity === 'Chandannagar') presets = CHANDANNAGAR_PROMPTS;
  else if (selectedCity === 'Kalimpong') presets = KALIMPONG_PROMPTS;
  else if (selectedCity === 'Malda') presets = MALDA_PROMPTS;
  else if (selectedCity === 'Durgapur') presets = DURGAPUR_PROMPTS;
  else if (selectedCity === 'Asansol') presets = ASANSOL_PROMPTS;
  else if (selectedCity === 'Bandel') presets = BANDEL_PROMPTS;
  else if (selectedCity === 'Gaya') presets = GAYA_PROMPTS;
  else if (selectedCity === 'Muzaffarpur') presets = MUZAFFARPUR_PROMPTS;
  else if (selectedCity === 'Darbhanga') presets = DARBHANGA_PROMPTS;
  else if (selectedCity === 'Nalanda') presets = NALANDA_PROMPTS;
  else if (selectedCity === 'Bhagalpur') presets = BHAGALPUR_PROMPTS;
  else if (selectedCity === 'Munger') presets = MUNGER_PROMPTS;
  else if (selectedCity === 'Ara') presets = ARA_PROMPTS;
  else if (selectedCity === 'Purnea') presets = PURNEA_PROMPTS;
  else if (selectedCity === 'Begusarai') presets = BEGUSARAI_PROMPTS;
  else if (selectedCity === 'Chhapra') presets = CHHAPRA_PROMPTS;
  else if (selectedCity === 'Port Blair') presets = PORTBLAIR_PROMPTS;
  else if (selectedCity === 'Alleppey') presets = ALLEPPEY_PROMPTS;
  else if (selectedCity === 'Udupi') presets = UDUPI_PROMPTS;
  else if (selectedCity === 'Kannur') presets = KANNUR_PROMPTS;
  else if (selectedCity === 'Ooty') presets = OOTY_PROMPTS;
  else if (selectedCity === 'Kodaikanal') presets = KODAIKANAL_PROMPTS;
  else if (selectedCity === 'Munnar') presets = MUNNAR_PROMPTS;
  else if (selectedCity === 'Mussoorie') presets = MUSSOORIE_PROMPTS;
  else if (selectedCity === 'Kolhapur') presets = KOLHAPUR_PROMPTS;
  else if (selectedCity === 'Aurangabad') presets = AURANGABAD_PROMPTS;
  else if (selectedCity === 'Cuttack') presets = CUTTACK_PROMPTS;
  else if (selectedCity === 'Jabalpur') presets = JABALPUR_PROMPTS;
  else if (selectedCity === 'Jammu') presets = JAMMU_PROMPTS;
  else if (selectedCity === 'Shillong') presets = SHILLONG_PROMPTS;
  else if (selectedCity === 'Imphal') presets = IMPHAL_PROMPTS;
  else if (selectedCity === 'Aizawl') presets = AIZAWL_PROMPTS;
  else if (selectedCity === 'Kohima') presets = KOHIMA_PROMPTS;
  else if (selectedCity === 'Agartala') presets = AGARTALA_PROMPTS;
  else if (selectedCity === 'Itanagar') presets = ITANAGAR_PROMPTS;
  else if (selectedCity === 'Jamshedpur') presets = JAMSHEDPUR_PROMPTS;
  else if (selectedCity === 'Dhanbad') presets = DHANBAD_PROMPTS;
  else if (selectedCity === 'Rourkela') presets = ROURKELA_PROMPTS;
  else if (selectedCity === 'Solapur') presets = SOLAPUR_PROMPTS;
  else if (selectedCity === 'Vellore') presets = VELLORE_PROMPTS;

  const handleRecommend = (searchQuery) => {
    const q = (searchQuery || query).toLowerCase().trim();
    if (!q) return;

    setHasSearched(true);
    const keywords = q.split(' ');

    const scored = allRestaurants.map((rest) => {
      let score = 0;
      const text = `${rest.name} ${rest.area} ${rest.region} ${rest.cuisines.join(' ')} ${rest.reviews.join(' ')} ${rest.known_for || ''} ${rest.popular_dishes || ''}`.toLowerCase();

      keywords.forEach((kw) => {
        if (text.includes(kw)) score += 10;
      });

      if (q.includes('rooftop') && rest.rooftop) score += 25;
      if (q.includes('wifi') && rest.wifi) score += 20;
      if (q.includes('butter chicken') && text.includes('butter chicken')) score += 20;

      score += rest.rating * 5;

      return { rest, score };
    });

    scored.sort((a, b) => b.score - a.score);
    setRecommendations(scored.slice(0, 6).map((s) => s.rest));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="w-full max-w-2xl bg-[#0d121f] border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Modal Header */}
        <div className="p-5 bg-gradient-to-r from-amber-500/10 via-amber-400/5 to-transparent border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-black flex items-center justify-center font-bold shadow-lg shadow-amber-500/20">
              <Sparkles className="w-5 h-5 fill-black" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-outfit">{selectedCity === 'Delhi' ? 'Delhi NCR' : selectedCity} AI Culinary Concierge</h3>
              <p className="text-xs text-slate-400">Smart venue matching based on mood, vibe, area & cuisine</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          
          {/* Custom Search Box */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Describe your ideal dining experience in {selectedCity}
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleRecommend()}
                  placeholder={selectedCity === 'Delhi' ? 'e.g. Best Butter Chicken in Connaught Place under ₹800' : 'e.g. Italian rooftop restaurant in Bandra'}
                  className="w-full bg-slate-900 text-white text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-700 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <button
                onClick={() => handleRecommend()}
                className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-4 py-3 rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition-all shrink-0"
              >
                <Zap className="w-4 h-4 fill-black" />
                <span>Find Spots</span>
              </button>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="space-y-2">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Or Select a Popular {selectedCity} Preset</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {presets.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setQuery(p.query);
                    handleRecommend(p.query);
                  }}
                  className="bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-slate-800 hover:border-amber-500/40 px-3 py-1.5 rounded-xl text-xs text-left transition-all"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Results Display */}
          {hasSearched && (
            <div className="space-y-3 pt-3 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Top Matched Venues ({recommendations.length})
                </h4>
              </div>

              {recommendations.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">No matching venues found for your query. Try broadening your keywords!</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {recommendations.map((rest) => (
                    <div
                      key={rest.id}
                      onClick={() => {
                        onSelectRestaurant(rest);
                        onClose();
                      }}
                      className="bg-slate-900/90 hover:bg-slate-800 p-3 rounded-xl border border-slate-800 hover:border-amber-500/50 cursor-pointer transition-all flex gap-3 group"
                    >
                      <img
                        src={rest.images[0]}
                        alt={rest.name}
                        className="w-16 h-16 rounded-lg object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-1">
                            <h5 className="font-bold text-white text-xs truncate group-hover:text-amber-400 transition-colors">
                              {rest.name}
                            </h5>
                            <span className="bg-amber-500 text-black text-[10px] font-extrabold px-1.5 py-0.5 rounded shrink-0">
                              ⭐ {rest.rating}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 truncate mt-0.5">{rest.area}</p>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-amber-400/90 font-semibold mt-1">
                          <span>₹{rest.cost} for 2</span>
                          <span className="group-hover:translate-x-1 transition-transform">View →</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
