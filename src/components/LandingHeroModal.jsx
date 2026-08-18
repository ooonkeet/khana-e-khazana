import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Sparkles, Map, Filter, Bookmark, ExternalLink, Compass, ArrowRight, Building2, Utensils, Star, CheckCircle2, ChevronRight, Layers, Search } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CITY_CONFIG } from './CityMap';

const CITIES = [
  {
    id: 'Kolkata',
    name: 'Kolkata & Suburbs',
    count: 4875,
    icon: '🏰',
    tagline: 'City of Joy • Biryani, Kathi Rolls & Mishti',
    image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Victoria Memorial', 'Park Street', 'Howrah Bridge', 'Eco Park'],
    dishes: ['Kolkata Biryani', 'Kathi Rolls', 'Mishti Doi', 'Kosha Mangsho']
  },
  {
    id: 'Mumbai',
    name: 'Mumbai & Suburbs',
    count: 984,
    icon: '🏙️',
    tagline: 'Maximum City • Fine Dining, Vada Pav & Rooftops',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Gateway of India', 'BKC', 'Juhu Beach', 'Powai Lake'],
    dishes: ['Vada Pav', 'Bombay Duck', 'Modern Indian', 'Coastal Seafood']
  },
  {
    id: 'Delhi',
    name: 'Delhi NCR',
    count: 762,
    icon: '🏛️',
    tagline: 'Capital of Taste • Butter Chicken, Kebabs & Chaat',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['India Gate', 'Connaught Place', 'Hauz Khas', 'Chandni Chowk'],
    dishes: ['Butter Chicken', 'Chole Bhature', 'Tandoori Kebabs', 'Momos']
  },
  {
    id: 'Chennai',
    name: 'Chennai & ECR',
    count: 7389,
    icon: '🌴',
    tagline: 'Gateway of South • Chettinad, Dosa & Filter Coffee',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Marina Beach', 'Kapaleeshwarar Temple', 'T. Nagar', 'Besant Nagar'],
    dishes: ['Masala Dosa', 'Chettinad Chicken', 'Filter Coffee', 'Prawn Biryani']
  },
  {
    id: 'Indore',
    name: 'Indore & Suburbs',
    count: 914,
    icon: '🧁',
    tagline: 'Street Food Capital • Poha, Sabudana & Sarafa Nights',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Rajwada Palace', 'Sarafa Bazaar', 'Chappan Dukan', 'Vijay Nagar'],
    dishes: ['Poha Jalebi', 'Sabudana Khichdi', 'Dal Baati Churma', 'Bhutte ka Kees']
  },
  {
    id: 'Hyderabad',
    name: 'Hyderabad City',
    count: 1305,
    icon: '💎',
    tagline: 'City of Pearls • Dum Biryani, Kebabs & Haleem',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Charminar', 'HITEC City', 'Jubilee Hills', 'Hussain Sagar'],
    dishes: ['Hyderabadi Biryani', 'Haleem', 'Double Ka Meetha', 'Pathar Ka Gosht']
  },
  {
    id: 'Ahmedabad',
    name: 'Ahmedabad Heritage',
    count: 1200,
    icon: '🪁',
    tagline: 'Heritage City • Gujarati Thali, Khaman & Manek Chowk',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Sabarmati Ashram', 'Riverfront', 'Manek Chowk', 'Motera Stadium'],
    dishes: ['Gujarati Thali', 'Fafda Jalebi', 'Jasuben Pizza', 'Kutchi Dabeli']
  },
  {
    id: 'Bangalore',
    name: 'Bangalore Garden City',
    count: 1400,
    icon: '🍺',
    tagline: 'Pub Capital • Benne Dosa, Craft Beer & Filter Coffee',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Lalbagh', 'Bangalore Palace', 'UB City', 'Church Street'],
    dishes: ['CTR Benne Dosa', 'Craft Beer', 'Mysore Pak', 'Ghee Roast']
  },
  {
    id: 'Pune',
    name: 'Pune Cultural Hub',
    count: 1200,
    icon: '🏰',
    tagline: 'Cultural Capital • Misal Pav, Bakarwadi & Irani Cafes',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Shaniwar Wada', 'Koregaon Park', 'FC Road', 'Balewadi'],
    dishes: ['Puneri Misal Pav', 'Bun Maska', 'Bakery Shrewbury', 'Mango Mastani']
  },
  {
    id: 'Bhubaneswar',
    name: 'Bhubaneswar Temple City',
    count: 800,
    icon: '🛕',
    tagline: 'Temple City • Authentic Odia Thali, Dalma & Chhena Poda',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Lingaraj Temple', 'Patia IT Hub', 'Saheed Nagar', 'Khandagiri'],
    dishes: ['Odia Thali', 'Dalma', 'Chhena Poda', 'Crab Kalia']
  },
  {
    id: 'Goa',
    name: 'Goa Coastal Haven',
    count: 1000,
    icon: '🏖️',
    tagline: 'Beach & Sun • Goan Fish Curry, Shacks & Feni',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Baga Beach', 'Fontainhas', 'Assagao', 'Palolem'],
    dishes: ['Fish Curry Rice', 'Pork Vindaloo', 'Crab Xacuti', 'Bebinca']
  },
  {
    id: 'Jaipur',
    name: 'Jaipur Pink City',
    count: 1100,
    icon: '👑',
    tagline: 'Royal Heritage • Dal Baati Churma & Pyaaz Kachori',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Hawa Mahal', 'Amer Fort', 'C-Scheme', 'Johari Bazaar'],
    dishes: ['Dal Baati Churma', 'Laal Maas', 'Pyaaz Kachori', 'Ghevar']
  },
  {
    id: 'Kochi',
    name: 'Kochi Queen of Arabian Sea',
    count: 900,
    icon: '⛵',
    tagline: 'Port City • Kerala Karimeen, Appam & Malabar Parota',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Fort Kochi', 'Mattancherry', 'Lulu Mall', 'Marine Drive'],
    dishes: ['Karimeen Pollichathu', 'Malabar Parota', 'Beef Fry', 'Fish Molee']
  },
  {
    id: 'Vadodara',
    name: 'Vadodara Cultural Capital',
    count: 900,
    icon: '🏰',
    tagline: 'Sanskari City • Sev Usal, Gujarati Thali & Sayaji Baug',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Laxmi Vilas Palace', 'Alkapuri', 'Sayaji Baug', 'Mandvi'],
    dishes: ['Mahakali Sev Usal', 'Gujarati Thali', 'Fafda Jalebi', 'Handvo']
  },
  {
    id: 'Trichy',
    name: 'Trichy Rockfort Hub',
    count: 800,
    icon: '🛕',
    tagline: 'Cauvery Delta • Kothu Parotta, Chettinad & Filter Coffee',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Rockfort Temple', 'Srirangam', 'Thillai Nagar', 'Cantonment'],
    dishes: ['Kothu Parotta', 'Chettinad Chicken', 'Elaneer Payasam', 'CTR Coffee']
  },
  {
    id: 'Kanpur',
    name: 'Kanpur Industrial Hub',
    count: 900,
    icon: '🍲',
    tagline: 'Ganga Bank • Thaggu Ke Laddu, Kebabs & Chatpati Chaat',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Swaroop Nagar', 'Mall Road', 'Allen Forest', 'IIT Kanpur'],
    dishes: ['Thaggu Ke Laddu', 'Badam Milk', 'Kakori Kebab', 'Mutton Biryani']
  },
  {
    id: 'Lucknow',
    name: 'Lucknow City of Nawabs',
    count: 1100,
    icon: '🍢',
    tagline: 'Nawabi Culture • Tunday Galouti, Dum Biryani & Basket Chaat',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Bada Imambara', 'Hazratganj', 'Chowk Tunday', 'Gomti Nagar'],
    dishes: ['Tunday Galouti Kebab', 'Lucknowi Biryani', 'Basket Chaat', 'Sheermal']
  },
  {
    id: 'Benaras',
    name: 'Benaras Spiritual Capital',
    count: 900,
    icon: '🕉️',
    tagline: 'Eternal City • Banarasi Tamatar Chaat, Malaiyyo & Paan',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Dashashwamedh Ghat', 'Assi Ghat', 'Kashi Vishwanath', 'Sarnath'],
    dishes: ['Tamatar Chaat', 'Banarasi Malaiyyo', 'Blue Lassi', 'Baati Chokha']
  },
  {
    id: 'Shimla',
    name: 'Shimla Queen of Hills',
    count: 800,
    icon: '🌲',
    tagline: 'Hill Capital • Siddu, Chha Gosht & British Bakeries',
    image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Mall Road', 'Jakhu Temple', 'Ridge', 'Kufri'],
    dishes: ['Siddu', 'Chha Gosht', 'Pastries', 'Butter Tea']
  },
  {
    id: 'Manali',
    name: 'Manali Himalayan Resort',
    count: 800,
    icon: '🏔️',
    tagline: 'Valley of Gods • Trout Fish, Siddu & Israeli Cafes',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Old Manali', 'Hadimba Temple', 'Solang Valley', 'Vashisht'],
    dishes: ['Trout Fish Fry', 'Siddu', 'Shakshuka', 'Himachali Dham']
  },
  {
    id: 'Darjeeling',
    name: 'Darjeeling Queen of Hills',
    count: 800,
    icon: '🍃',
    tagline: 'Tea & Mountains • Darjeeling Tea, Momos & Thukpa',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Chowrasta', 'Ghoom Monastery', 'Happy Valley', 'Toy Train'],
    dishes: ['First Flush Tea', 'Tibetan Momos', 'Thukpa', 'Churpee']
  },
  {
    id: 'Dehradun',
    name: 'Dehradun & Mussoorie',
    count: 900,
    icon: '🌿',
    tagline: 'Doon Valley • Landour Bakehouse, Kumaoni Thali & Momos',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Rajpur Road', 'Mussoorie Mall', 'Landour', 'FRI'],
    dishes: ['Kumaoni Thali', 'Landour Crepes', 'Tibetan Momos', 'Bakery Rusks']
  },
  {
    id: 'Udaipur',
    name: 'Udaipur City of Lakes',
    count: 900,
    icon: '🏰',
    tagline: 'Venice of East • Lakefront Dining, Dal Baati & Laal Maas',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Lake Pichola', 'City Palace', 'Fatehsagar', 'Saheliyon Bari'],
    dishes: ['Rajasthani Dal Baati', 'Laal Maas', 'Lake Dining', 'Ker Sangri']
  },
  {
    id: 'Jodhpur',
    name: 'Jodhpur Sun City',
    count: 900,
    icon: '🏰',
    tagline: 'Blue City • Mawa Kachori, Mirchi Bada & Makhaniya Lassi',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Mehrangarh Fort', 'Clock Tower', 'Sardarpura', 'Umaid Bhawan'],
    dishes: ['Mawa Kachori', 'Mirchi Bada', 'Makhaniya Lassi', 'Ker Sangri']
  },
  {
    id: 'Amritsar',
    name: 'Amritsar Holy City',
    count: 1000,
    icon: '🛕',
    tagline: 'Golden Heritage • Amritsari Kulcha, Lassi & Sarson Saag',
    image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Golden Temple', 'Lawrence Road', 'Ranjit Avenue', 'Wagah Border'],
    dishes: ['Amritsari Kulcha', 'Makki Roti Saag', 'Creamy Lassi', 'Amritsari Fish']
  },
  {
    id: 'Agra',
    name: 'Agra City of Taj',
    count: 900,
    icon: '🕌',
    tagline: 'Taj City • Agra Petha, Mughlai Feast & Bedai Poori',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Taj Mahal', 'Agra Fort', 'Sadar Bazaar', 'Mehtab Bagh'],
    dishes: ['Agra Petha', 'Bedai Poori', 'Mughlai Shahi Tukda', 'Tandoori Chicken']
  },
  {
    id: 'Mangalore',
    name: 'Mangalore Coastal Hub',
    count: 900,
    icon: '🏖️',
    tagline: 'Karavali Coast • Neer Dosa, Ghee Roast & Anjal Fry',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Panambur Beach', 'Balmatta', 'Kudroli Temple', 'St Aloysius'],
    dishes: ['Neer Dosa', 'Anjal Rava Fry', 'Mangalorean Ghee Roast', 'Kori Rotti']
  },
  {
    id: 'Puducherry',
    name: 'Puducherry French Riviera',
    count: 900,
    icon: '🇫🇷',
    tagline: 'French Heritage • Baguettes, Crepes & Chettinad Seafood',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Rock Beach', 'White Town', 'Auroville', 'Heritage Town'],
    dishes: ['French Croissants', 'Chettinad Seafood', 'Pizza', 'Filter Coffee']
  },
  {
    id: 'Visakhapatnam',
    name: 'Visakhapatnam City of Destiny',
    count: 900,
    icon: '🌊',
    tagline: 'Jewel of East Coast • Bamboo Chicken, Royyala & Seafood',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['RK Beach', 'Submarine Museum', 'Rushikonda', 'Kailasagiri'],
    dishes: ['Vizag Bamboo Chicken', 'Royyala Veepudu', 'Fish Curry', 'Andhra Meals']
  },
  {
    id: 'Madurai',
    name: 'Madurai Temple City',
    count: 800,
    icon: '🛕',
    tagline: 'Thoonga Nagaram • Jigarthanda, Kari Dosa & Paruthi Paal',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Meenakshi Temple', 'Thirumalai Palace', 'Simmakkal', 'Teppakulam'],
    dishes: ['Jigarthanda', 'Kari Dosa', 'Paruthi Paal', 'Chettinad Sukka']
  },
  {
    id: 'Surat',
    name: 'Surat Diamond Capital',
    count: 1000,
    icon: '💎',
    tagline: 'Food Capital • Surti Locho, Ghari & Cold Coco',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Ghod Dod Road', 'Dumas Beach', 'Surat Castle', 'Tapi Riverfront'],
    dishes: ['Surti Locho', 'Ghari Sweet', 'Undhiyu', 'Ponk', 'Cold Coco']
  },
  {
    id: 'Nagpur',
    name: 'Nagpur Orange City',
    count: 900,
    icon: '🍊',
    tagline: 'Tiger Capital • Saoji Mutton, Tarri Poha & Orange Barfi',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Deekshabhoomi', 'Futala Lake', 'Sitabuldi', 'Dharampeth'],
    dishes: ['Saoji Mutton Curry', 'Tarri Poha', 'Orange Barfi', 'Kothimbir Vadi']
  },
  {
    id: 'Chandigarh',
    name: 'Chandigarh Beautiful City',
    count: 1000,
    icon: '🏛️',
    tagline: 'The Beautiful City • Chole Bhature, Tandoori & Microbreweries',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Rock Garden', 'Sukhna Lake', 'Sector 17', 'Sector 26'],
    dishes: ['Amritsari Chole Bhature', 'Tandoori Chicken', 'Craft Beer', 'Butter Chicken']
  },
  {
    id: 'Guwahati',
    name: 'Guwahati Gateway to NE',
    count: 800,
    icon: '🌊',
    tagline: 'Gateway to Northeast • Assamese Thali, Masor Tenga & Duck Curry',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kamakhya Temple', 'Brahmaputra Riverfront', 'GS Road', 'Dighalipukhuri'],
    dishes: ['Assamese Thali', 'Masor Tenga', 'Duck Curry', 'Pork Khorika']
  },
  {
    id: 'Patna',
    name: 'Patna Heritage Capital',
    count: 800,
    icon: '🏛️',
    tagline: 'Ancient Pataliputra • Litti Chokha, Khaja & Sattu Paratha',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Golghar', 'Mahavir Temple', 'Buddha Smriti Park', 'Ganga Path'],
    dishes: ['Litti Chokha', 'Khaja', 'Sattu Paratha', 'Tilkut', 'Anarsa']
  },
  {
    id: 'Nashik',
    name: 'Nashik Wine Capital',
    count: 800,
    icon: '🍇',
    tagline: 'Wine Capital • Sula Tasting, Misal Pav & Panchavati',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Sula Vineyards', 'Panchavati', 'Pandavleni', 'College Road'],
    dishes: ['Nashik Misal Pav', 'Wine & Cheese', 'Sabudana Vada', 'Thali']
  },
  {
    id: 'Coimbatore',
    name: 'Coimbatore Pump City',
    count: 900,
    icon: '🛕',
    tagline: 'Manchester of South • Kongunadu Mutton, Ghee Roast & Coffee',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Adiyogi Shiva', 'Race Course', 'RS Puram', 'VOC Park'],
    dishes: ['Kongunadu Biryani', 'Annapoorna Dosa', 'Pallipalayam Chicken', 'Coffee']
  },
  {
    id: 'Srinagar',
    name: 'Srinagar Paradise on Earth',
    count: 800,
    icon: '⛵',
    tagline: 'Paradise on Earth • Kashmiri Wazwan, Rogan Josh & Kahwa',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Dal Lake', 'Shalimar Gardens', 'Shankaracharya', 'Lal Chowk'],
    dishes: ['Wazwan 36-Course', 'Rogan Josh', 'Kahwa Tea', 'Tabak Maaz']
  },
  {
    id: 'Rishikesh',
    name: 'Rishikesh Yoga Capital',
    count: 800,
    icon: '🧘',
    tagline: 'Yoga Capital • Ayurvedic Thali, Herbal Chai & Woodfired Pizza',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Laxman Jhula', 'Ram Jhula', 'Triveni Ghat', 'Beatles Ashram'],
    dishes: ['Ayurvedic Thali', 'Chotiwala Meals', 'Woodfired Pizza', 'Herbal Tea']
  },
  {
    id: 'Dharamshala',
    name: 'Dharamshala & McLeodGanj',
    count: 800,
    icon: '🏔️',
    tagline: 'Little Lhasa • Tibetan Momos, Thukpa & Kangra Dham',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Dalai Lama Temple', 'Bhagsunag', 'McLeodGanj', 'HPCA Stadium'],
    dishes: ['Steam Momos', 'Thukpa', 'Bhagsu Cake', 'Kangra Dham']
  },
  {
    id: 'Leh',
    name: 'Leh Ladakh Himalayan Kingdom',
    count: 800,
    icon: '🏔️',
    tagline: 'Roof of World • Ladakhi Skyu, Chutagi & Butter Tea',
    image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Leh Palace', 'Shanti Stupa', 'Main Bazaar', 'Hall of Fame'],
    dishes: ['Ladakhi Skyu', 'Chutagi', 'Gur Gur Butter Tea', 'Tibetan Thukpa']
  },
  {
    id: 'Gangtok',
    name: 'Gangtok Sikkim Capital',
    count: 800,
    icon: '🏔️',
    tagline: 'Himalayan Realm • Sikkimese Phagshapa, Momos & Chhang',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80',
    landmarks: ['MG Marg', 'Rumtek Monastery', 'Ropeway', 'Tashi Viewpoint'],
    dishes: ['Sikkimese Phagshapa', 'Sel Roti', 'Steamed Momos', 'Chhang']
  },
  {
    id: 'Nainital',
    name: 'Nainital Lake Paradise',
    count: 800,
    icon: '⛵',
    tagline: 'Lake City • Kumaoni Ras, Bhatt Ki Churdkani & Baal Mithai',
    image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Naini Lake', 'Naina Devi', 'Snow View', 'Bhimtal Lake'],
    dishes: ['Kumaoni Ras', 'Bhatt Churdkani', 'Baal Mithai', 'Pastries']
  },
  {
    id: 'Jaisalmer',
    name: 'Jaisalmer Golden City',
    count: 800,
    icon: '🏰',
    tagline: 'Desert Fort • Fort Rooftops, Ker Sangri & Dal Baati',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Golden Fort', 'Patwon Haveli', 'Sam Sand Dunes', 'Gadisar Lake'],
    dishes: ['Rajasthani Dal Baati', 'Ker Sangri', 'Gatte Ki Sabzi', 'Fort Thali']
  },
  {
    id: 'Bikaner',
    name: 'Bikaner Heritage Hub',
    count: 800,
    icon: '🧁',
    tagline: 'Savory Capital • Bikaneri Bhujia, Rasgulla & Ghevar',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Junagarh Fort', 'Kote Gate', 'Karni Mata', 'Bikaji Store'],
    dishes: ['Bikaneri Bhujia', 'Rasgulla', 'Ghevar', 'Khasta Kachori']
  },
  {
    id: 'Ajmer',
    name: 'Ajmer & Pushkar Heritage',
    count: 800,
    icon: '🕌',
    tagline: 'Spiritual Oasis • Pushkar Malpua, Rabri & Ajmeri Biryani',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Pushkar Lake', 'Ajmer Dargah', 'Ana Sagar', 'Brahma Temple'],
    dishes: ['Pushkar Malpua', 'Rabri', 'Dal Baati Churma', 'Ajmeri Biryani']
  },
  {
    id: 'Gwalior',
    name: 'Gwalior Fort Citadel',
    count: 800,
    icon: '🏰',
    tagline: 'Royal Fort City • Bedai Poori, Morena Gajak & Kebabs',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Gwalior Fort', 'Maharaj Bada', 'Jai Vilas Palace', 'Sun Temple'],
    dishes: ['Bedai Poori & Aloo', 'Morena Gajak', 'Poha Jalebi', 'Gwalior Kebabs']
  },
  {
    id: 'Mysore',
    name: 'Mysore Heritage Palace',
    count: 900,
    icon: '🏰',
    tagline: 'Palace Capital • Mysore Pak, Masala Dosa & Filter Coffee',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Mysore Palace', 'Chamundi Hill', 'Brindavan Gardens', 'Devaraja Market'],
    dishes: ['Original Mysore Pak', 'Mysore Masala Dosa', 'Shavige Payasam', 'Filter Coffee']
  },
  {
    id: 'Trivandrum',
    name: 'Trivandrum Royal Capital',
    count: 900,
    icon: '🌴',
    tagline: 'Temple & Coast • Kerala Sadya, Kovalam Fish Curry & Appam',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Padmanabhaswamy', 'Kovalam Beach', 'Napier Museum', 'Technopark'],
    dishes: ['Kerala Sadya', 'Kovalam Fish Curry', 'Appam Stew', 'Pazham Pori']
  },
  {
    id: 'Kozhikode',
    name: 'Kozhikode Malabar Coast',
    count: 900,
    icon: '🍢',
    tagline: 'Culinary Capital • Malabar Dum Biryani, Calicut Halwa & Chips',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    landmarks: ['SM Street', 'Kozhikode Beach', 'Paragon Hub', 'Mananchira Square'],
    dishes: ['Malabar Dum Biryani', 'Calicut Halwa', 'Banana Chips', 'Unnakaya']
  },
  {
    id: 'Vijayawada',
    name: 'Vijayawada Andhra Hub',
    count: 900,
    icon: '🌶️',
    tagline: 'Krishna Delta • Spicy Biryani, Gongura Mutton & Punugulu',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kanaka Durga', 'Prakasam Barrage', 'Benz Circle', 'Undavalli Caves'],
    dishes: ['Vijayawada Biryani', 'Punugulu', 'Gongura Mutton', 'Andhra Meals']
  },
  {
    id: 'Tirupati',
    name: 'Tirupati Spiritual Capital',
    count: 800,
    icon: '🛕',
    tagline: 'Holy Hills • Tirupati Laddu, Ghee Roast & Andhra Meals',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Tirumala Temple', 'Alipiri Gate', 'Kapilatheertham', 'Chandragiri Fort'],
    dishes: ['Tirupati Laddu', 'Andhra Banana Leaf Meals', 'Ghee Roast Dosa', 'Pulihora']
  },
  {
    id: 'Bhopal',
    name: 'Bhopal City of Lakes',
    count: 900,
    icon: '🌊',
    tagline: 'Lake City • Bhopali Mutton Korma, Bhutte Ka Kees & Chai',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Upper Lake', 'Taj-ul-Masajid', 'New Market', 'Van Vihar'],
    dishes: ['Bhopali Mutton Korma', 'Bhutte Ka Kees', 'Poha Jalebi', 'Suleimani Chai']
  },
  {
    id: 'Ujjain',
    name: 'Ujjain Mahakal Holy City',
    count: 800,
    icon: '🛕',
    tagline: 'Jyotirlinga Hub • Mahakal Prasadam, Sabudana Khichdi & Malpua',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Mahakaleshwar', 'Ram Ghat', 'Kal Bhairav', 'Harsiddhi Temple'],
    dishes: ['Mahakal Prasadam', 'Sabudana Khichdi', 'Malpua', 'Poha Jalebi']
  },
  {
    id: 'Rajkot',
    name: 'Rajkot Kathiyawad Hub',
    count: 900,
    icon: '👑',
    tagline: 'Kathiyawadi Hub • Kathiyawadi Thali, Ringan Oro & Gola',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Race Course', 'Watson Museum', 'Kaba Gandhi Delo', 'Rotari Park'],
    dishes: ['Kathiyawadi Thali', 'Ringan No Oro', 'Fafda Chutney', 'Rajkot Gola']
  },
  {
    id: 'Ranchi',
    name: 'Ranchi Waterfall Capital',
    count: 800,
    icon: '🌳',
    tagline: 'Chota Nagpur • Dhuska, Pittha, Rugra & Sattu Drinks',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Ranchi Lake', 'Hundru Falls', 'Jagannath Temple', 'Pahari Mandir'],
    dishes: ['Jharkhand Dhuska', 'Pittha', 'Rugra Mushroom Curry', 'Sattu Drinks']
  },
  {
    id: 'Raipur',
    name: 'Raipur Chhattisgarh Capital',
    count: 800,
    icon: '🌊',
    tagline: 'Rice Bowl • Chhattisgarhi Chela, Fara & Dubki Kadhi',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Telibandha Lake', 'Vivekananda Sarovar', 'Chhattisgarh Haat', 'Purkhouti'],
    dishes: ['Chhattisgarhi Chela', 'Fara', 'Dubki Kadhi', 'Muthiya']
  },
  {
    id: 'Siliguri',
    name: 'Siliguri North Bengal Gateway',
    count: 800,
    icon: '🍃',
    tagline: 'Gateway to Hills • Steaming Momos, Thukpa & Darjeeling Tea',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80',
    landmarks: ['City Centre Matigara', 'Sevoke Mandir', 'Salugara Monastery', 'Coronation Bridge'],
    dishes: ['Steaming Momos', 'Thukpa', 'North Bengal Fish Thali', 'Darjeeling Tea']
  },
  {
    id: 'Murshidabad',
    name: 'Murshidabad Nawabi Realm',
    count: 800,
    icon: '🕌',
    tagline: 'Nawabi Capital • Nawabi Biryani, Chhana Bora & Manohara',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Hazarduari Palace', 'Katra Masjid', 'Cossimbazar Rajbari', 'Lalbagh'],
    dishes: ['Murshidabadi Biryani', 'Chhana Bora', 'Manohara', 'Ilish Jhol']
  },
  {
    id: 'Shantiniketan',
    name: 'Shantiniketan Tagore Seat',
    count: 800,
    icon: '🎨',
    tagline: 'Tagore Seat • Traditional Bengali Thali, Pabda Jhol & Kalo Jam',
    image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Sonajhuri Haat', 'Rabindra Bhavan', 'Upasana Griha', 'Ballavpur'],
    dishes: ['Bengali Thali', 'Pabda Jhol', 'Basanti Pulao', 'Kalo Jam']
  },
  {
    id: 'Bardhaman',
    name: 'Bardhaman Granary of Bengal',
    count: 800,
    icon: '🧁',
    tagline: 'Royal City • GI Mihidana, GI Sitabhog & Burdwan Kachori',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Curzon Gate', 'Rajbati', '108 Shiv Mandir', 'Planetarium'],
    dishes: ['GI Mihidana', 'GI Sitabhog', 'Burdwan Kachori', 'Chicken Curry']
  },
  {
    id: 'Digha',
    name: 'Digha Bengal Sea Coast',
    count: 800,
    icon: '🏖️',
    tagline: 'Golden Beach • Fresh Pomfret Fry, Sea Crab & Chingri Malaikari',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['New Digha Beach', 'Marine Aquarium', 'Mandarmani', 'Tajpur'],
    dishes: ['Pomfret Fry', 'Sea Crab Curry', 'Chingri Malaikari', 'Beach Stalls']
  },
  {
    id: 'Chandannagar',
    name: 'Chandannagar French Colony',
    count: 800,
    icon: '🇫🇷',
    tagline: 'French Heritage • GI Jolbhora Sandesh & French Bakery',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Chandannagar Strand', 'Sacred Heart', 'Serampore Rajbari', 'French Museum'],
    dishes: ['GI Jolbhora Sandesh', 'French Bakery', 'Hooghly Fish Fry', 'Kathi Rolls']
  },
  {
    id: 'Kalimpong',
    name: 'Kalimpong Hill Sanctuary',
    count: 800,
    icon: '🏔️',
    tagline: 'Himalayan Ridge • Kalimpong Cheese, Steamed Momos & Thukpa',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Delo Park', 'Zang Dhok Monastery', 'Dr Graham Homes', 'Cactus Nursery'],
    dishes: ['Kalimpong Cheese', 'Steamed Momos', 'Thukpa', 'Chhurpi Soup']
  },
  {
    id: 'Malda',
    name: 'Malda Mango Capital',
    count: 800,
    icon: '🥭',
    tagline: 'Mango Kingdom • Malda Fazli, Kansat Sweet & Posto Bora',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Adina Mosque', 'Firoz Minar Gour', 'Dakhil Darwaza', 'Gour Citadel'],
    dishes: ['Malda Fazli Mango', 'Malda Kansat Sweet', 'Posto Bora', 'River Fish']
  },
  {
    id: 'Durgapur',
    name: 'Durgapur Steel City',
    count: 800,
    icon: '🏭',
    tagline: 'Steel Capital • Bengali Bhat-Mach, Mutton Kosha & Rosogolla',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&auto=format&fit=crop&q=80',
    landmarks: ['City Centre Plaza', 'Durgapur Barrage', 'Troika Park', 'Junction Mall'],
    dishes: ['Bengali Bhat-Mach', 'Mutton Kosha', 'Rosogolla', 'Sandesh']
  },
  {
    id: 'Asansol',
    name: 'Asansol Industrial Hub',
    count: 800,
    icon: '🚂',
    tagline: 'GT Road Hub • Asansol Mughlai Biryani & Kachori-Alur Dom',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Asansol Station', 'Ghagar Buri Temple', 'Nehru Park', 'Shatabdi Park'],
    dishes: ['Asansol Mughlai Biryani', 'Kachori-Alur Dom', 'Mutton Korma', 'Chop Muri']
  },
  {
    id: 'Bandel',
    name: 'Bandel Heritage Riverfront',
    count: 800,
    icon: '🏰',
    tagline: 'Hooghly Heritage • Bandel Smoked Cheese & Tarakeswar Sweets',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Bandel Basilica', 'Hooghly Imambara', 'Chinsurah Dutch Site', 'Tarakeswar'],
    dishes: ['Bandel Smoked Cheese', 'Tarakeswar Sweets', 'Riverfront Fish Jhol', 'Sandesh']
  },
  {
    id: 'Gaya',
    name: 'Gaya & Bodh Gaya',
    count: 800,
    icon: '🛕',
    tagline: 'World Heritage • Gaya Tilkut, Anarsa, Lai & Litti Chokha',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Mahabodhi Temple', 'Great Buddha Statue', 'Vishnupad Temple', 'Dungeshwari'],
    dishes: ['Gaya Tilkut', 'Anarsa', 'Ramdana Lai', 'Litti Chokha']
  },
  {
    id: 'Muzaffarpur',
    name: 'Muzaffarpur Litchi City',
    count: 800,
    icon: '🍓',
    tagline: 'Litchi Realm • Shahi Litchi, Katarni Chura & Bihari Fish Curry',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Garh Banaili', 'Baba Garib Nath', 'Saraiya Lake', 'Litchi Orchards'],
    dishes: ['Shahi Litchi', 'Katarni Chura Fry', 'Bihari Fish Curry', 'Malpua']
  },
  {
    id: 'Darbhanga',
    name: 'Darbhanga Mithila Capital',
    count: 800,
    icon: '🌾',
    tagline: 'Mithila Realm • Mithila Machh-Bhat, Makhana Kheer & Dahi-Chura',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Darbhanga Raj Palace', 'Ahilya Asthan', 'Shyama Kali', 'Museum'],
    dishes: ['Mithila Machh-Bhat', 'Makhana Kheer', 'Dahi-Chura', 'Khaja']
  },
  {
    id: 'Nalanda',
    name: 'Nalanda & Rajgir',
    count: 800,
    icon: '🏺',
    tagline: 'Ancient Seat • GI Silao Ka Khaja & Rajgir Rabri Pedha',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Nalanda Ruins', 'Vishwa Shanti Stupa', 'Griddhakuta', 'Silao Market'],
    dishes: ['GI Silao Khaja', 'Rajgir Rabri', 'Sattvik Thali', 'Litti Chokha']
  },
  {
    id: 'Bhagalpur',
    name: 'Bhagalpur Silk City',
    count: 800,
    icon: '🥻',
    tagline: 'Silk Capital • Bhagalpuri Katarni Rice & Creamy Pedha',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Vikramshila Ruins', 'Dolphin Sanctuary', 'Mandar Hill', 'Budhanath'],
    dishes: ['Bhagalpuri Katarni Rice', 'Bhagalpuri Pedha', 'Desi Mutton', 'Sattu Paratha']
  },
  {
    id: 'Munger',
    name: 'Munger Yoga & Fort City',
    count: 800,
    icon: '🧘',
    tagline: 'Fort Realm • Munger Sweets, Riverfront Fish & Chura Jhal',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Munger Fort', 'Bihar School of Yoga', 'Sita Kund', 'Chandika Stan'],
    dishes: ['Munger Tilkut Sweets', 'Riverfront Fish Curry', 'Chura Jhal', 'Desi Mutton']
  },
  {
    id: 'Ara',
    name: 'Ara Bhojpur Citadel',
    count: 800,
    icon: '👑',
    tagline: 'Bhojpur Heritage • GI Udwantnagar Belgrami & Bhojpuri Litti',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Aranya Devi', 'Veer Kunwar Singh Fort', 'Maharaja College', 'Udwantnagar'],
    dishes: ['GI Belgrami Sweet', 'Bhojpuri Litti Chokha', 'Sattu Paratha', 'Desi Mutton']
  },
  {
    id: 'Purnea',
    name: 'Purnea Seemanchal Hub',
    count: 800,
    icon: '🌳',
    tagline: 'Seemanchal Realm • Seemanchal Fish Curry & Desi Chicken',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Purnea Kali Mandir', 'Line Bazaar Hub', 'Kajha Kothi', 'Kamakhya Mandir'],
    dishes: ['Seemanchal Fish Curry', 'Desi Chicken Curry', 'Litti Chokha', 'Sattu Drinks']
  },
  {
    id: 'Begusarai',
    name: 'Begusarai Industrial Realm',
    count: 800,
    icon: '🏭',
    tagline: 'Kanwar Realm • Begusarai Sweets, Khaja & Bihari Veg Thali',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kanwar Lake Sanctuary', 'Naulakha Temple', 'Simaria Ghat', 'Refinery Township'],
    dishes: ['Begusarai Sweets', 'Khaja', 'Bihari Veg Thali', 'Desi Mutton Curry']
  },
  {
    id: 'Chhapra',
    name: 'Chhapra Saran Sangam',
    count: 800,
    icon: '🌊',
    tagline: 'Ganga Sangam • Chhapra Litti Chokha, Sattu Puri & Mutton',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Ambika Bhawani Temple', 'Sonepur Mela Ground', 'Chirand Site', 'Ganga Ghat'],
    dishes: ['Chhapra Litti Chokha', 'Sattu Puri', 'Bihari Mutton Curry', 'Chura Jhal']
  },
  {
    id: 'Port Blair',
    name: 'Port Blair & Havelock Island',
    count: 800,
    icon: '🏝️',
    tagline: 'Island Paradise • Lobster Grill, Coconut Prawn Curry & Beach Shacks',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Cellular Jail', 'Havelock Beach', 'Corbyn Cove', 'Ross Island'],
    dishes: ['Island Lobster Grill', 'Coconut Prawn Curry', 'Seafood Platter', 'Beachside Fish Fry']
  },
  {
    id: 'Alleppey',
    name: 'Alleppey & Kollam Backwaters',
    count: 800,
    icon: '🛶',
    tagline: 'Venice of the East • Houseboat Duck Curry, Karimeen & Toddy Appam',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Punnamada Jetty', 'Alleppey Beach', 'Marari Beach', 'Ashtamudi Lake'],
    dishes: ['Houseboat Duck Curry', 'Karimeen Pollichathu', 'Toddy Shop Seafood', 'Toddy Appam']
  },
  {
    id: 'Udupi',
    name: 'Udupi & Malpe Coast',
    count: 800,
    icon: '🛕',
    tagline: 'World Dosa Capital • Original Udupi Masala Dosa, Goli Baje & Gadbad',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Sri Krishna Temple', 'Malpe Beach', 'St Mary Islands', 'Kaup Lighthouse'],
    dishes: ['Original Udupi Masala Dosa', 'Goli Baje', 'Tuppa Dosa', 'Gadbad Ice Cream']
  },
  {
    id: 'Kannur',
    name: 'Kannur & Kasaragod Malabar',
    count: 800,
    icon: '🏖️',
    tagline: 'Malabar Coast • Kannur Malabar Dum Biryani, Chattipathiri & Mopla Seafood',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Fort St Angelo', 'Payyambalam Beach', 'Thalassery Pier', 'Bekal Fort'],
    dishes: ['Kannur Malabar Dum Biryani', 'Chattipathiri', 'Unnakaya', 'Mopla Seafood']
  },
  {
    id: 'Ooty',
    name: 'Ooty & Coonoor Nilgiris',
    count: 800,
    icon: '☕',
    tagline: 'Queen of Hill Stations • Homemade Chocolates, Nilgiri Varkey & Tea',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Botanical Garden', 'Ooty Lake', 'Sim Park Coonoor', 'Doddabetta Peak'],
    dishes: ['Ooty Homemade Chocolates', 'Crispy Nilgiri Varkey', 'Fresh Nilgiri Tea', 'Pastries']
  },
  {
    id: 'Kodaikanal',
    name: 'Kodaikanal Palani Ridge',
    count: 800,
    icon: '⛰️',
    tagline: 'Princess of Hill Stations • Artisan Hill Cheese, Chocolate Fudge & Soup',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kodai Lake', 'Coaker Walk', 'Pillar Rocks', 'Bryant Park'],
    dishes: ['Hill Chocolate Fudge', 'Artisan Cheese Toast', 'Warm Mushroom Soup', 'Tiffins']
  },
  {
    id: 'Munnar',
    name: 'Munnar & Thekkady Tea Country',
    count: 800,
    icon: '🍃',
    tagline: 'Highland Tea Gardens • Cardamom Tea, Malabar Parota & Kerala Sadya',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Tea Museum', 'Mattupetty Dam', 'Periyar Sanctuary', 'Anamudi Peak'],
    dishes: ['Cardamom & Pepper Tea', 'Kerala Malabar Parota', 'Kerala Sadya', 'River Fish Fry']
  },
  {
    id: 'Mussoorie',
    name: 'Mussoorie & Landour Cantt',
    count: 800,
    icon: '🏔️',
    tagline: 'Queen of Hills • Landour Bakehouse Crepes, Cheese Omelette & Momos',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Mall Road', 'Landour Bakehouse', 'Kempty Falls', 'Gun Hill'],
    dishes: ['Landour Bakehouse Crepes', 'Cheese Omelettes', 'Pahadi Thali', 'Tibetan Momos']
  },
  {
    id: 'Kolhapur',
    name: 'Kolhapur Royal Realm',
    count: 800,
    icon: '🌶️',
    tagline: 'Spicy Culinary Hub • World Famous Tambda Rassa, Pandhra Rassa & Misal',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Mahalaxmi Temple', 'Rankala Lake', 'New Palace', 'Panhala Fort'],
    dishes: ['World Famous Tambda Rassa', 'Pandhra Rassa', 'Kolhapuri Misal Pav', 'Mutton Sukka']
  },
  {
    id: 'Aurangabad',
    name: 'Aurangabad Heritage Realm',
    count: 800,
    icon: '🏰',
    tagline: 'City of Gates • Authentic Naan Qalia, Hurda Party & Marathwada Thali',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Bibi Ka Maqbara', 'Daulatabad Fort', 'Ajanta Ellora', 'Panchakki'],
    dishes: ['Authentic Naan Qalia', 'Hurda Party Meals', 'Marathwada Thali', 'Shev Bhaji']
  },
  {
    id: 'Cuttack',
    name: 'Cuttack Silver City',
    count: 800,
    icon: '🛕',
    tagline: 'Millennium City • Legendary Cuttack Dahi Bara Aloo Dum & Chena Gaja',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Barabati Fort', 'Cuttack Chandi', 'Mahanadi Riverfront', 'Netaji Museum'],
    dishes: ['Legendary Cuttack Dahi Bara Aloo Dum', 'Chena Gaja', 'Cuttack Biryani', 'Odia Thali']
  },
  {
    id: 'Jabalpur',
    name: 'Jabalpur Marble City',
    count: 800,
    icon: '🌊',
    tagline: 'Narmada Valley • Famous Khoya Jalebi, MP Poha Jalebi & Sabudana Vada',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Bhedaghat Marble Rocks', 'Civic Center', 'Madan Mahal Fort', 'Balancing Rock'],
    dishes: ['Famous Khoya Jalebi', 'MP Poha Jalebi', 'Sabudana Vada', 'Mutton Korma']
  },
  {
    id: 'Jammu',
    name: 'Jammu & Katra Vaishno Devi',
    count: 800,
    icon: '🏔️',
    tagline: 'City of Temples • Unique Kashmiri Kalari Kulcha & Jammu Rajma Chawal',
    image: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Raghunath Temple', 'Bahu Fort', 'Katra Vaishno Base', 'Amar Mahal'],
    dishes: ['Kashmiri Kalari Kulcha', 'Jammu Rajma Chawal', 'Sund Panjeeri', 'Dogra Thali']
  },
  {
    id: 'Shillong',
    name: 'Shillong & Cherrapunji',
    count: 800,
    icon: '🌧️',
    tagline: 'Scotland of the East • Khasi Jadoh, Dohneiiong & Police Bazar Cafes',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Police Bazar', 'Elephant Falls', 'Umiam Barapani Lake', 'Living Root Bridge'],
    dishes: ['Khasi Jadoh', 'Dohneiiong Pork Black Sesame', 'Bamboo Shoot Curry', 'Police Bazar Cafes']
  },
  {
    id: 'Imphal',
    name: 'Imphal & Loktak Lake',
    count: 800,
    icon: '⛵',
    tagline: 'Jeweled Land • Manipuri Eromba, Singju Salad & Ima Keithel Meals',
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kangla Fort', 'Ima Keithel Market', 'Loktak Lake', 'Shaheed Minar'],
    dishes: ['Manipuri Eromba', 'Singju Salad', 'Manipur Fish Curry', 'Local Thali']
  },
  {
    id: 'Aizawl',
    name: 'Aizawl Mizo Highlands',
    count: 800,
    icon: '🏔️',
    tagline: 'Highland Realm • Traditional Mizo Bai, Vawksa Rep & Bamboo Shoots',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Bara Bazar', 'Reiek Peak', 'Solomon Temple', 'Mizoram Museum'],
    dishes: ['Traditional Mizo Bai', 'Vawksa Rep Smoked Pork', 'Bamboo Shoot Curry', 'Mizo Thali']
  },
  {
    id: 'Kohima',
    name: 'Kohima & Dimapur Naga Realm',
    count: 800,
    icon: '🌶️',
    tagline: 'Land of Festivals • Naga Smoked Pork with Axone & Raja Mircha',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kisama Naga Village', 'War Memorial', 'Kohima Cathedral', 'Dimapur Ruins'],
    dishes: ['Naga Smoked Pork Axone', 'Raja Mircha Chutney', 'Hornbill Heritage Feast', 'Bamboo Pork']
  },
  {
    id: 'Agartala',
    name: 'Agartala Tripuri Capital',
    count: 800,
    icon: '🏰',
    tagline: 'Royal Palace Realm • Tripuri Mui Borok, Bamboo Shoots & Palace Feast',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Ujjayanta Palace', 'Heritage Park', 'Neermahal Palace', 'Tripura Sundari'],
    dishes: ['Tripuri Mui Borok', 'Bamboo Shoots', 'Tripuri Fish Curry', 'Ujjayanta Royal Thali']
  },
  {
    id: 'Itanagar',
    name: 'Itanagar Himalayan Seat',
    count: 800,
    icon: '🏔️',
    tagline: 'Land of Dawn • Arunachali Lukter, Chura Sabji, Pika Pila & Momos',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Ita Fort', 'Ganga Lake Gyakar', 'State Museum', 'Gompa Temple'],
    dishes: ['Arunachali Lukter', 'Chura Sabji', 'Pika Pila', 'Himalayan Steamed Momos']
  },
  {
    id: 'Jamshedpur',
    name: 'Jamshedpur Steel City',
    count: 800,
    icon: '🏭',
    tagline: 'First Industrial City • Bistupur Heritage Cafes, Dhuska & Bakeries',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Jubilee Park', 'Bistupur Plaza', 'Dimna Lake', 'Sir Dorabji Park'],
    dishes: ['Bistupur Heritage Cafe Treats', 'Jharkhand Dhuska', 'Litti Chokha', 'Steel City Bakeries']
  },
  {
    id: 'Dhanbad',
    name: 'Dhanbad Coal Capital',
    count: 800,
    icon: '⛏️',
    tagline: 'Coalfield Hub • Coalfield Kebabs, Bihari Litti Chokha & Sattu Paratha',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['IIT ISM Campus', 'Maithon Dam', 'Bhatinda Falls', 'Bank More Plaza'],
    dishes: ['Coalfield Kebabs', 'Bihari Litti Chokha', 'Sattu Paratha', 'Dhanbad Sweets']
  },
  {
    id: 'Rourkela',
    name: 'Rourkela Steel City',
    count: 800,
    icon: '🏭',
    tagline: 'Steel & Sports City • Odia Thali, GI Chhena Poda & Sector Street Food',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Hanuman Vatika', 'Indira Gandhi Park', 'Mandira Dam', 'Sector 5 Promenade'],
    dishes: ['Odia Thali', 'GI Chhena Poda', 'Sector 5 Street Food Snacks', 'South Indian Tiffins']
  },
  {
    id: 'Solapur',
    name: 'Solapur Textile Capital',
    count: 800,
    icon: '🛕',
    tagline: 'Deccan Citadel • Solapuri Shenga Chutney, Jowar Bhakri & Kheema',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Siddheshwar Temple', 'Pandharpur Vitthal', 'Solapur Fort', 'Bustard Sanctuary'],
    dishes: ['Solapuri Shenga Chutney', 'Solapuri Jowar Bhakri', 'Mutton Kheema', 'Shenga Ladoo']
  },
  {
    id: 'Vellore',
    name: 'Vellore & Ambur Biryani Realm',
    count: 800,
    icon: '🏰',
    tagline: 'Fort City • World Famous Ambur Star Mutton Biryani & Tiffins',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Vellore Fort', 'Sripuram Golden Temple', 'VIT Campus', 'Ambur Corridor'],
    dishes: ['World Famous Ambur Star Mutton Biryani', 'Vellore Tiffins', 'Fort View Dining', 'Filter Coffee']
  },
  {
    id: 'Karaikudi',
    name: 'Karaikudi Chettinad Realm',
    count: 700,
    icon: '🍲',
    tagline: 'Chettinad Heritage • Pepper Chicken, Seepu Seedai & Mansion Feasts',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Chettinad Palace', 'Kannadhasan Manimandapam', 'Ariyakudi Temple', 'Heritage Mansion Zone'],
    dishes: ['Chettinad Pepper Chicken', 'Seepu Seedai', 'Meen Kuzhambu', 'Athangudi Special']
  },
  {
    id: 'Salem',
    name: 'Salem Mango City',
    count: 700,
    icon: '🥭',
    tagline: 'Kongu Foothills • Salem Thattu Vadai Set, Salem RR Biryani & Parfait',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Yercaud Foothills', 'Sugavaneshwarar Temple', 'Mettur Road', 'Four Roads Market'],
    dishes: ['Salem Thattu Vadai Set', 'Salem Mango Parfait', 'Salem RR Mutton Biryani', 'Kongu Chicken Fry']
  },
  {
    id: 'Tirunelveli',
    name: 'Tirunelveli Halwa Realm',
    count: 600,
    icon: '🍮',
    tagline: 'Tamirabharani Bank • Iruttu Kadai Halwa, Tirunelveli Sodhi & Chukka',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Nellaiappar Temple', 'Iruttu Kadai Street', 'Tamirabharani River', 'Palayamkottai'],
    dishes: ['Iruttu Kadai Halwa', 'Tirunelveli Sodhi', 'Ulundhu Kali', 'Nellai Mutton Chukka']
  },
  {
    id: 'Thanjavur',
    name: 'Thanjavur Delta Heritage',
    count: 600,
    icon: '🛕',
    tagline: 'Chola Capital • Tanjore Maratha Thali, Ashoka Halwa & Degree Coffee',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Brihadeeswarar Temple', 'Thanjavur Royal Palace', 'Saraswathi Mahal', 'Schwartz Church'],
    dishes: ['Tanjore Maratha Thali', 'Ashoka Halwa', 'Thanjavur Degree Coffee', 'Paruppu Urundai']
  },
  {
    id: 'Kanyakumari',
    name: 'Kanyakumari Sunset Point',
    count: 500,
    icon: '🌅',
    tagline: 'Southern Apex • Nanjil Nadu Fish Curry, Banana Leaf Feast & Crabs',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Vivekananda Rock', 'Thiruvalluvar Statue', 'Sunset View Point', 'Kanyakumari Temple'],
    dishes: ['Nanjil Nadu Fish Curry', 'Banana Leaf Feast', 'Coastal Crab Roast', 'Prawn Fry']
  },
  {
    id: 'Erode',
    name: 'Erode Kongu Hub',
    count: 500,
    icon: '🌾',
    tagline: 'Kongu Belt • Pallipalayam Chicken, Santhakai & Mutton Chukka',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Brough Road Market', 'Periyar Park', 'Thindal Temple', 'Cauvery Bank'],
    dishes: ['Pallipalayam Chicken', 'Santhakai', 'Erode Kuchi Roti', 'Kongu Mutton Chukka']
  },
  {
    id: 'Rameswaram',
    name: 'Rameswaram Island Realm',
    count: 500,
    icon: '⛵',
    tagline: 'Pamban Island • Island Crab Curry, Temple Veg Prasadam & Squid Sukka',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Ramanathaswamy Temple', 'Dhanushkodi Beach', 'Pamban Bridge', 'Kalam Memorial'],
    dishes: ['Rameswaram Crab Curry', 'Temple Veg Prasadam', 'Grilled Sea Fish', 'Squid Sukka']
  },
  {
    id: 'Thrissur',
    name: 'Thrissur Cultural Hub',
    count: 500,
    icon: '🐘',
    tagline: 'Pooram City • Thrissur Sadhya, Porotta & Beef Roast, Fish Peera',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Vadakkunnathan Temple', 'Swaraj Round', 'Bible Tower', 'Sakthan Palace'],
    dishes: ['Thrissur Sadhya', 'Porotta & Beef Roast', 'Vellayappam with Stew', 'Thrissur Halwa']
  },
  {
    id: 'Varkala',
    name: 'Varkala Cliff Haven',
    count: 500,
    icon: '🏖️',
    tagline: 'Cliff Paradise • Ocean Seafood Grills, Banana Pancakes & Vegan Bowls',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Varkala North Cliff', 'Janardhanaswamy Temple', 'Black Sand Beach', 'Helipad Cliff'],
    dishes: ['Ocean Seafood Grills', 'Banana Pancake', 'Kerala Fish Curry', 'Vegan Buddha Bowls']
  },
  {
    id: 'Wayanad',
    name: 'Wayanad High Range',
    count: 500,
    icon: '🏔️',
    tagline: 'Highland Spice • Wayanad Bamboo Rice, Naadan Chicken & Coffee',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Chembra Peak', 'Edakkal Caves', 'Kalpetta Town', 'Banasura Sagar Dam'],
    dishes: ['Wayanad Bamboo Rice', 'Kattu Naadan Chicken', 'Puttu & Kadala', 'Plantation Coffee']
  },
  {
    id: 'Palakkad',
    name: 'Palakkad Gap Gateway',
    count: 500,
    icon: '🏰',
    tagline: 'Heritage Gateway • Ramassery Flat Idli, Palakkad Iyer Sadya & Parotta',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Palakkad Fort', 'Ramassery Village', 'Kalpathy Heritage', 'Malampuzha'],
    dishes: ['Ramassery Flat Idli', 'Palakkad Iyer Sadya', 'Kerala Parotta Mutton', 'Elaneer Payasam']
  },
  {
    id: 'Kollam',
    name: 'Kollam Backwater Basin',
    count: 500,
    icon: '⛵',
    tagline: 'Ashtamudi Realm • Kollam Fish Curry, Kappa & Meen Curry & Cashew Halwa',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Ashtamudi Backwaters', 'Thangassery Lighthouse', 'Kollam Beach', 'Chinnakada'],
    dishes: ['Kollam Fish Curry', 'Kappa & Meen Curry', 'Quilon Fried Prawns', 'Cashew Halwa']
  },
  {
    id: 'Davangere',
    name: 'Davangere Dosa Capital',
    count: 500,
    icon: '🧈',
    tagline: 'Butter Dosa City • Famous Davangere Benne Dosa, Mirchi Bajji & Kara Bath',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    landmarks: ['PB Road Food Street', 'Bapuji District', 'Glass House Park', 'Durgambika Temple'],
    dishes: ['Davangere Benne Dosa', 'Mirchi Bajji', 'Kara Bath', 'Nargis Mandakki']
  },
  {
    id: 'Coorg',
    name: 'Coorg Kodagu Highlands',
    count: 500,
    icon: '☕',
    tagline: 'Scotland of India • Kodava Pandi Curry, Akki Oti & Estate Coffee',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Madikeri Fort', "Raja's Seat", 'Abbey Falls', 'Coffee Plantation Belt'],
    dishes: ['Kodava Pandi Curry', 'Akki Oti', 'Kadambuttu', 'Fresh Estate Coffee']
  },
  {
    id: 'Hubli',
    name: 'Hubli North Karnataka Hub',
    count: 500,
    icon: '🍬',
    tagline: 'Twin City Realm • Famous Dharwad Peda, Jolada Rotti Oota & Girmit',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Unkal Lake Promenade', 'Chennamma Circle', 'Dharwad Peda Line', 'Glass House'],
    dishes: ['Dharwad Peda', 'Jolada Rotti Oota', 'Girmit Snack', 'Yennegai']
  },
  {
    id: 'Hampi',
    name: 'Hampi Vijayanagara Realm',
    count: 500,
    icon: '🛕',
    tagline: 'UNESCO Heritage • Israeli Shakshuka, South Indian Thalis & Herbal Tea',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Virupaksha Temple', 'Hampi Bazaar', 'Vittala Temple', 'Hippie Island'],
    dishes: ['Israeli Shakshuka', 'South Indian Thali', 'Fresh Mango Lassi', 'Hampi Herbal Tea']
  },
  {
    id: 'Chikmagalur',
    name: 'Chikmagalur Coffee Country',
    count: 500,
    icon: '🌿',
    tagline: 'Coffee Heartland • Malnad Chicken Curry, Akki Rotti & Filter Coffee',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Mullayanagiri Base', 'Coffee Museum', 'MG Road Market', 'Baba Budangiri'],
    dishes: ['Malnad Chicken Curry', 'Akki Rotti', 'Midigayi Pickle', 'Fresh Filter Coffee']
  },
  {
    id: 'Warangal',
    name: 'Warangal Kakatiya Seat',
    count: 500,
    icon: '🏛️',
    tagline: 'Kakatiya Realm • Telangana Mutton Curry, Sarva Pindi & Sakinalu',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Warangal Fort Gate', 'Thousand Pillar Temple', 'Bhadrakali Lake', 'NIT Campus'],
    dishes: ['Sarva Pindi', 'Telangana Mutton Curry', 'Sakinalu', 'Telangana Thali']
  },
  {
    id: 'Karimnagar',
    name: 'Karimnagar Telangana Belt',
    count: 500,
    icon: '🗼',
    tagline: 'North Telangana • Spicy Telangana Natukodi, Kudumulu & Biryani',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Elgandal Fort', 'Lower Manair Dam', 'Tower Circle', 'Collectorate'],
    dishes: ['Telangana Spicy Natukodi', 'Kudumulu', 'Telangana Biryani', 'Gongura Royyalu']
  },
  {
    id: 'Guntur',
    name: 'Guntur Chili Capital',
    count: 500,
    icon: '🌶️',
    tagline: 'Chili Heartland • Guntur Mirchi Bajji, Gongura Mutton & Fiery Chicken',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Chili Market Yard', 'Jinnah Tower', 'Nagarjuna University', 'Brodipet'],
    dishes: ['Guntur Mirchi Bajji', 'Fiery Guntur Chicken', 'Gongura Mutton', 'Royyala Iguru']
  },
  {
    id: 'Rajahmundry',
    name: 'Rajahmundry Godavari Basin',
    count: 500,
    icon: '🌉',
    tagline: 'Godavari Realm • Godavari Fish Pulusu, Rose Milk & Pootharekulu',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Godavari Arch Bridge', 'Pushkar Ghat', 'Kotipalli Circle', 'Danavaipeta'],
    dishes: ['Godavari Fish Pulusu', 'Rajahmundry Rose Milk', 'Godavari Prawn Fry', 'Pootharekulu']
  },
  {
    id: 'Nellore',
    name: 'Nellore Coastal Andhra',
    count: 500,
    icon: '🐟',
    tagline: 'South Coastal Andhra • World Famous Nellore Chepala Pulusu & Malai Khaja',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Penna River Bridge', 'Mypadu Beach', 'Trunk Road', 'Ranganathaswamy'],
    dishes: ['Nellore Chepala Pulusu', 'Nellore Dosa', 'Malai Khaja', 'Gongura Chicken']
  },
  {
    id: 'Bhavnagar',
    name: 'Bhavnagar Gohilwad Realm',
    count: 500,
    icon: '🪁',
    tagline: 'Kathiyawad Hub • Bhavnagari Gathiya, Sev Mamra & Thali',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Takhteshwar Temple', 'Gaurishankar Lake', 'Barton Library', 'Victoria Park'],
    dishes: ['Bhavnagari Gathiya', 'Sev Mamra', 'Kathiyawadi Thali', 'Bataka Vada']
  },
  {
    id: 'Jamnagar',
    name: 'Jamnagar Jewel Realm',
    count: 500,
    icon: '👑',
    tagline: 'Saurashtra Jewel • Dry Fruit Kachori, Lakhota Lake & Gathiya',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Lakhota Lake Palace', 'Bala Hanuman Temple', 'Darbar Gadh', 'Khijadiya'],
    dishes: ['Dry Fruit Kachori', 'Jamnagari Gathiya', 'Kathiyawadi Undhiyu', 'Rabdi']
  },
  {
    id: 'Gandhinagar',
    name: 'Gandhinagar Capital Green',
    count: 500,
    icon: '🏛️',
    tagline: 'Green Capital • Akshardham Prasadam, Capital Thali & Khaman',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Akshardham Temple', 'Indroda Nature Park', 'Sarita Udyan', 'Infocity Hub'],
    dishes: ['Akshardham Prasadam', 'Capital Guj Thali', 'Fafda Jalebi', 'Khaman Dhokla']
  },
  {
    id: 'Bhuj',
    name: 'Bhuj & Kutch Realm',
    count: 500,
    icon: '🏜️',
    tagline: 'Kutch Heritage • Original Kutchi Dabeli, Gulab Pak & Craft Thali',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Aina Mahal', 'Prag Mahal', 'Hamirsar Lake', 'Bhujiyo Fort'],
    dishes: ['Original Kutchi Dabeli', 'Kutchi Craft Thali', 'Gulab Pak', 'Ringan No Oro']
  },
  {
    id: 'Anand',
    name: 'Anand Milk Capital',
    count: 500,
    icon: '🥛',
    tagline: 'Amul Heartland • Butter Cheese Dosa, Cheese Masala & Guj Thali',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Amul Chocolate Plant', 'Amul Dairy Museum', 'V.V. Nagar', 'Ganesh Crossing'],
    dishes: ['Amul Butter Cheese Dosa', 'Cheese Butter Masala', 'Charotar Thali', 'Sundae']
  },
  {
    id: 'Vapi',
    name: 'Vapi & Daman Coast',
    count: 500,
    icon: '🏖️',
    tagline: 'Border Gateway • Coastal Guj-Parsi Seafood, Chicken Farcha & Shacks',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Daman Devka Beach', 'GIDC Garden', 'Silvassa Border', 'Daman Ganga'],
    dishes: ['Coastal Parsi Fish Curry', 'Chicken Farcha', 'Daman Seafood Platter']
  },
  {
    id: 'Ratnagiri',
    name: 'Ratnagiri Alphonso Coast',
    count: 500,
    icon: '🥭',
    tagline: 'Konkan Realm • Alphonso Amras, Malvani Fish Thali & Solkadhi',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Ratnadurg Fort', 'Mandavi Beach', 'Thiba Palace', 'Ganpatipule'],
    dishes: ['Alphonso Mango Amras', 'Malvani Fish Thali', 'Ukdiche Modak', 'Solkadhi']
  },
  {
    id: 'Alibaug',
    name: 'Alibaug Konkan Haven',
    count: 500,
    icon: '⛵',
    tagline: 'Coastal Escape • Alibaug Fish Thali, Coconut Crab Curry & Solkadhi',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kolaba Fort', 'Varsoli Beach', 'Nagaon Beach', 'Mandwa Jetty'],
    dishes: ['Alibaug Fish Thali', 'Coconut Crab Curry', 'Popti Roast', 'Solkadhi']
  },
  {
    id: 'Mahabaleshwar',
    name: 'Mahabaleshwar Strawberry Hill',
    count: 500,
    icon: '🍓',
    tagline: 'Sahyadri Crown • Fresh Strawberry & Cream, Mapro Pizza & Patties',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Venna Lake', 'Arthur Seat', 'Mapro Garden', 'Elphinstone Point'],
    dishes: ['Fresh Strawberry Cream', 'Mapro Woodfired Pizza', 'Corn Patties', 'Chana Masala']
  },
  {
    id: 'Nanded',
    name: 'Nanded Hazur Sahib Seat',
    count: 500,
    icon: '🛕',
    tagline: 'Marathwada Seat • Hazur Sahib Langar, Spicy Mutton Sukka & Naan Lia',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Hazur Sahib Gurudwara', 'Godavari River Bank', 'Kaleshwar Temple', 'Nanded Fort'],
    dishes: ['Hazur Sahib Langar', 'Marathwada Mutton Sukka', 'Naan Lia', 'Shev Bhaji']
  },
  {
    id: 'Amravati',
    name: 'Amravati Vidarbha Heart',
    count: 500,
    icon: '🌾',
    tagline: 'Vidarbha Realm • Varhadi Chicken Rassa, Zunka Bhakri & Tarri Poha',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Ambadevi Temple', 'Chhatri Talao Lake', 'Melghat Gateway', 'Rajkamal Square'],
    dishes: ['Varhadi Chicken Rassa', 'Zunka Bhakri', 'Vidarbha Gupchup', 'Tarri Poha']
  },
  {
    id: 'Latur',
    name: 'Latur Marathwada District',
    count: 500,
    icon: '🏰',
    tagline: 'Marathwada Hub • Famous Latur Kandi Peda, Spicy Shev Bhaji & Saoji',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Siddheshwar Temple', 'Ausa Fort Base', 'Ganj Golai Market', 'Wadwal Nagnath'],
    dishes: ['Latur Kandi Peda', 'Spicy Shev Bhaji', 'Mutton Saoji', 'Jowar Bhakri']
  },
  {
    id: 'Kota',
    name: 'Kota Chambal City',
    count: 500,
    icon: '📚',
    tagline: 'Chambal Realm • Famous Kota Hing Kachori, Dal Baati & Rabdi Ghevar',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Chambal Riverfront', 'Seven Wonders Park', 'Kota Garh Palace', 'Kotah Club'],
    dishes: ['Famous Kota Hing Kachori', 'Kota Stone Dal Baati', 'Gatta Curry', 'Rabdi Ghevar']
  },
  {
    id: 'MountAbu',
    name: 'Mount Abu Aravalli Hill',
    count: 500,
    icon: '⛰️',
    tagline: 'Aravalli Crown • Hill Rabdi & Malpua, Rajasthani Dal Baati & Lakes',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Nakki Lake', 'Dilwara Temples', 'Sunset Point', 'Guru Shikhar'],
    dishes: ['Mount Abu Rabdi Malpua', 'Rajasthani Dal Baati', 'Nakki Lake Pizza', 'Hot Soup']
  },
  {
    id: 'Bhilwara',
    name: 'Bhilwara Textile Hub',
    count: 500,
    icon: '🧶',
    tagline: 'Mewar Hub • Bhilwara Kachori, Rabdi Ghevar & Mewari Dal Baati',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Harni Mahadev Temple', 'Smriti Van Park', 'Mandalgarh Fort', 'Love Garden'],
    dishes: ['Bhilwara Kachori', 'Rabdi Ghevar', 'Mewari Dal Baati', 'Gatte Ki Sabji']
  },
  {
    id: 'Chittorgarh',
    name: 'Chittorgarh Mewar Fort',
    count: 500,
    icon: '🏰',
    tagline: 'Mewar Citadel • Chittori Laal Maas, Fort Citadel Dal Baati & Mawa Kachori',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Chittorgarh Fort', 'Vijay Stambha', 'Padmini Palace', 'Gaumukh Reservoir'],
    dishes: ['Chittori Laal Maas', 'Fort Citadel Dal Baati', 'Mawa Kachori', 'Mewari Bajra Roti']
  },
  {
    id: 'Prayagraj',
    name: 'Prayagraj Triveni Sangam',
    count: 500,
    icon: '🌊',
    tagline: 'Sangam City • Netram Bedmi Kachori, Allahabad Guavas & Rasgulla',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Triveni Sangam', 'Anand Bhavan', 'Allahabad Fort', 'Civil Lines'],
    dishes: ['Netram Bedmi Kachori', 'Allahabad Guava Sundae', 'Dehati Rasgulla', 'Mughlai Biryani']
  },
  {
    id: 'Ayodhya',
    name: 'Ayodhya Ram Janmabhoomi',
    count: 500,
    icon: '🛕',
    tagline: 'Sacred Seat • Awadhi Pure Veg Thali, Ram Ki Paudi Rabdi & Peda',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Ram Mandir Complex', 'Hanuman Garhi', 'Ram Ki Paudi', 'Kanak Bhawan'],
    dishes: ['Awadhi Pure Veg Thali', 'Ram Ki Paudi Rabdi Jalebi', 'Mathura Peda', 'Kachori']
  },
  {
    id: 'Gorakhpur',
    name: 'Gorakhpur Terai Gateway',
    count: 500,
    icon: '🛕',
    tagline: 'Terai Realm • Gorakhpur Mutton Chukka, Ramgarh Taal Street Food & Tikki',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Gorakhnath Temple', 'Ramgarh Taal Lake', 'Gita Press', 'Golghar'],
    dishes: ['Gorakhpur Mutton Chukka', 'Ramgarh Taal Street Food', 'Aloo Tikki', 'Biryani']
  },
  {
    id: 'Mathura',
    name: 'Mathura Braj Heritage',
    count: 500,
    icon: '🛕',
    tagline: 'Braj Realm • Famous Mathura Peda, Makhan Mishri & Bedai Poori',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Shri Krishna Janmabhoomi', 'Vishram Ghat', 'Dwarkadhish', 'Vrindavan'],
    dishes: ['Famous Mathura Peda', 'Makhan Mishri', 'Bedai Poori', 'Thandai']
  },
  {
    id: 'Bareilly',
    name: 'Bareilly Rohilkhand Seat',
    count: 500,
    icon: '🍢',
    tagline: 'Surma Realm • Bareilly Seekh Kebab, Bareilly Rabdi & Biryani',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Alakhnath Temple', 'Trivatinath Temple', 'Phoenix United Mall', 'Civil Lines'],
    dishes: ['Bareilly Seekh Kebab', 'Bareilly Rabdi', 'Rohilkhand Biryani', 'Bedmi Poori']
  },
  {
    id: 'Aligarh',
    name: 'Aligarh Educational Seat',
    count: 500,
    icon: '🎓',
    tagline: 'University Realm • Aligarh Naan Khatai, AMU Campus Kebabs & Biryani',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Aligarh Muslim University', 'Aligarh Fort', 'Center Point', 'Naqvi Park'],
    dishes: ['Aligarh Naan Khatai', 'AMU Campus Kebabs', 'Aligarh Biryani', 'Mughlai Korma']
  },
  {
    id: 'Jhansi',
    name: 'Jhansi Bundelkhand Fort',
    count: 500,
    icon: '🏰',
    tagline: 'Citadel Realm • Bundelkhandi Thali, Jhansi Samosa Jalebi & Sweets',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Jhansi Fort', 'Rani Mahal', 'Barua Sagar Lake', 'Sadar Bazaar'],
    dishes: ['Bundelkhandi Thali', 'Jhansi Desi Ghee Samosa', 'Jalebi Rabdi', 'Bedai Poori']
  },
  {
    id: 'Meerut',
    name: 'Meerut Sports & Sugar Capital',
    count: 500,
    icon: '🍬',
    tagline: 'Western UP Hub • Famous Meerut Revdi & Gajak, Seekh Kebabs & Nan Khatai',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Augarnath Temple', 'Gandhi Bagh', 'Abu Lane Market', 'Suraj Kund'],
    dishes: ['Meerut Revdi & Gajak', 'Meerut Seekh Kebab', 'Nan Khatai', 'Butter Chicken']
  },
  {
    id: 'Moradabad',
    name: 'Moradabad Brassware Capital',
    count: 500,
    icon: '🏺',
    tagline: 'Brassware Hub • Famous Moradabadi Moong Dal & White Biryani',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Brass Market', 'Prem Water Kingdom', 'Civil Lines', 'Ramganga Bank'],
    dishes: ['Famous Moradabadi Moong Dal', 'Moradabadi White Biryani', 'Mughlai Korma']
  },
  {
    id: 'Noida',
    name: 'Noida NCR Commercial Hub',
    count: 500,
    icon: '🏢',
    tagline: 'NCR Tech Realm • Cyber Hub Dining, Street Food Markets & Fusion',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Mall of India', 'DLF Cyber Park', 'Botanical Garden', 'Brahmaputra Market'],
    dishes: ['Modern Indian Fusion', 'Brahmaputra Street Food', 'Tandoori Platters']
  },
  {
    id: 'Ratlam',
    name: 'Ratlam Malwa Sev Capital',
    count: 500,
    icon: '🥣',
    tagline: 'Sev Capital • World Famous Ratlami Sev, Sev Parmal & Malwari Pohay',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kalka Mata Temple', 'Cactus Garden', 'Station Road', 'Manek Chowk'],
    dishes: ['World Famous Ratlami Sev', 'Ratlami Sev Parmal', 'Malwari Pohay', 'Garadu Fry']
  },
  {
    id: 'Rewa',
    name: 'Rewa Baghelkhand Realm',
    count: 500,
    icon: '🐅',
    tagline: 'White Tiger Realm • Bagheli Thali, Indrani Sweets & Samosa',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Rewa Fort', 'Govindgarh Palace', 'Mukundpur Safari', 'Purohit Talab'],
    dishes: ['Bagheli Thali', 'Indrani Sweets', 'Baghelkhandi Samosa', 'Khoya Barfi']
  },
  {
    id: 'Sagar',
    name: 'Sagar Bundelkhand Seat',
    count: 500,
    icon: '🌊',
    tagline: 'Bundelkhand Seat • Famous Sagar Chirouji Barfi & Bundelkhandi Thali',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Lakha Banjara Lake', 'Dr Hari Singh Gour Univ', 'Rahatgarh Falls', 'Katra Bazaar'],
    dishes: ['Sagar Chirouji Barfi', 'Bundelkhandi Thali', 'Sagar Samosa', 'Malwa Pohay']
  },
  {
    id: 'Chhindwara',
    name: 'Chhindwara Corn City',
    count: 500,
    icon: '🌽',
    tagline: 'Corn Heartland • Chhindwara Corn Dishes, Tribal Thali & Bhutta Kees',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Patalkot Valley', 'Deogarh Fort', 'Corn Museum', 'Collectorate'],
    dishes: ['Chhindwara Corn Delicacies', 'Tribal Malwa Thali', 'Bhutta Kees', 'Corn Patties']
  },
  {
    id: 'Bilaspur',
    name: 'Bilaspur Rice Capital',
    count: 500,
    icon: '🌾',
    tagline: 'Chhattisgarh Rice Basin • Bilaspur Samosa, Chhattisgarhi Fara & Chela',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kanan Pendari Zoo', 'Ratanpur Fort', 'Arpa Riverfront', 'Vyapar Vihar'],
    dishes: ['Bilaspur Samosa', 'Chhattisgarhi Fara', 'Chela Dosa', 'Dubki Kadhi']
  },
  {
    id: 'Bhilai',
    name: 'Bhilai Steel City',
    count: 500,
    icon: '🏭',
    tagline: 'Steel City Hub • Civic Center Street Food, Chhattisgarhi Thali & Dosa',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Civic Center Bhilai', 'Maitri Bagh Zoo', 'Steel Plant Gate', 'Surya Mall'],
    dishes: ['Civic Center Street Food', 'Chhattisgarhi Thali', 'Steel City Dosa', 'Bhilai Biryani']
  },
  {
    id: 'Haridwar',
    name: 'Haridwar Sacred Ghats',
    count: 500,
    icon: '🌊',
    tagline: 'Ghat Realm • Haridwar Aloo Puri, Mathura Sweets & Chole Bhature',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Har Ki Pauri', 'Chandi Devi', 'Mansa Devi', 'Bara Bazaar'],
    dishes: ['Haridwar Aloo Puri', 'Mathura Sweets Chole Bhature', 'Rabdi', 'Lassi']
  },
  {
    id: 'Kullu',
    name: 'Kullu Valley of Gods',
    count: 500,
    icon: '🐟',
    tagline: 'Valley Crown • Kullu Trout Fish Fry, Himachali Siddu & Chana Madra',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Raghunath Temple', 'Bijli Mahadev', 'Kullu Shawl', 'Beas Riverfront'],
    dishes: ['Kullu Trout Fish Fry', 'Himachali Siddu', 'Mittha Rice', 'Chana Madra']
  },
  {
    id: 'Palampur',
    name: 'Palampur Tea Capital',
    count: 500,
    icon: '🌿',
    tagline: 'Tea Gardens • Kangra Dham Thali, Palampur Tea Scones & Siddu',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Palampur Tea Gardens', 'Neugal Khad', 'Tashi Jong', 'Bundla Stream'],
    dishes: ['Kangra Dham Thali', 'Palampur Tea & Scones', 'Himachali Siddu']
  },
  {
    id: 'Kasauli',
    name: 'Kasauli Colonial Ridge',
    count: 500,
    icon: '🥐',
    tagline: 'Colonial Hill • Kasauli Bun Samosa, Plum Wine Cake & Ridge Cafes',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Monkey Point', 'Mall Road', 'Christ Church', 'Gilbert Trail'],
    dishes: ['Kasauli Bun Samosa', 'Plum Wine Cake', 'Himachali Siddu', 'Hot Chocolate']
  },
  {
    id: 'Kargil',
    name: 'Kargil High Frontier',
    count: 500,
    icon: '🍲',
    tagline: 'Frontier Gateway • Ladakhi Thukpa, Apricot Soup & Mok Mok Momos',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['War Memorial', 'Suru River', 'Drass Valley', 'Main Bazaar'],
    dishes: ['Ladakhi Thukpa', 'Apricot Soup', 'Skyu Pasta', 'Butter Tea']
  },
  {
    id: 'Rudrapur',
    name: 'Rudrapur Kumaon Gateway',
    count: 500,
    icon: '🏛️',
    tagline: 'Tarai Realm • Kumaoni Singodi, Bal Mithai & Tarai Butter Chicken',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Atariya Temple', 'Metropolis Mall', 'Pantnagar Univ', 'Kumaon Gate'],
    dishes: ['Kumaoni Singodi', 'Bal Mithai', 'Tarai Butter Chicken', 'Aloo Ke Gutke']
  },
  {
    id: 'Dwarka',
    name: 'Dwarka Sacred Coast',
    count: 500,
    icon: '🛕',
    tagline: 'Coastal Sacred Seat • Dwarkadhish Prasadam & Kathiyawadi Thali',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Dwarkadhish Temple', 'Bhet Dwarka', 'Rukmini Devi', 'Gomti Ghat'],
    dishes: ['Dwarkadhish Prasadam', 'Kathiyawadi Thali', 'Kutchi Dabeli', 'Fafda']
  },
  {
    id: 'Somnath',
    name: 'Somnath Jyotirlinga Coast',
    count: 500,
    icon: '🌊',
    tagline: 'Jyotirlinga Seat • Somnath Pure Veg Thali & Veraval Seafood Platter',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Somnath Temple', 'Triveni Sangam', 'Veraval Port', 'Chorwad Beach'],
    dishes: ['Somnath Pure Veg Thali', 'Veraval Coastal Seafood', 'Kathiyawadi Dhokla']
  },
  {
    id: 'Junagadh',
    name: 'Junagadh Girnar Foothills',
    count: 500,
    icon: '🥭',
    tagline: 'Girnar Crown • Junagadh Kesar Mango Amras, Ringan Oro & Fafda',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Girnar Ropeway', 'Uparkot Fort', 'Mahabat Maqbara', 'Damodar Kund'],
    dishes: ['Junagadh Gir Kesar Amras', 'Kathiyawadi Ringan Oro', 'Bataka Vada']
  },
  {
    id: 'Porbandar',
    name: 'Porbandar Coastal Port',
    count: 500,
    icon: '🏖️',
    tagline: 'Coastal Heritage • Porbandar Fish Fry, Kathiyawadi Thali & Gathiya',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kirti Mandir', 'Porbandar Beach', 'Harsiddhi Mata', 'Chowpatty'],
    dishes: ['Porbandar Fish Fry', 'Kathiyawadi Thali', 'Porbandari Sweets', 'Gathiya']
  },
  {
    id: 'Pushkar',
    name: 'Pushkar Sacred Lake',
    count: 500,
    icon: '🥞',
    tagline: 'Sacred Lake • Famous Pushkar Malpua, Falafel Roll & Dal Baati',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Brahma Temple', 'Pushkar Lake Ghats', 'Savitri Mata', 'Camel Fair'],
    dishes: ['Famous Pushkar Malpua', 'Pushkar Falafel Roll', 'Rabdi Ghevar', 'Dal Baati']
  },
  {
    id: 'Sawaimadhopur',
    name: 'Sawaimadhopur Ranthambore',
    count: 500,
    icon: '🐅',
    tagline: 'Tiger Sanctuary • Ranthambore Laal Maas & Royal Rajasthani Thali',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Ranthambore Park', 'Ranthambore Fort', 'Trinetra Ganesha', 'Surwal Lake'],
    dishes: ['Ranthambore Laal Maas', 'Rajasthani Ker Sangri', 'Junglee Mutton', 'Dal Baati']
  },
  {
    id: 'Kottayam',
    name: 'Kottayam Spice Heartland',
    count: 500,
    icon: '🦆',
    tagline: 'Meenachil Realm • Kottayam Duck Roast & Karimeen Pollichathu',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Vembanad Kumarakom', 'Thirunakkara', 'Illikkal Kallu', 'Meenachil River'],
    dishes: ['Kottayam Duck Roast', 'Meenachil Karimeen Pollichathu', 'Kerala Beef Roast']
  },
  {
    id: 'Kasaragod',
    name: 'Kasaragod Malabar Fort',
    count: 500,
    icon: '🏰',
    tagline: 'Bekal Realm • Kasaragod Malabar Biryani & Bekal Fish Curry',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Bekal Fort', 'Ananthapura Temple', 'Ranipuram Hills', 'Chandragiri Fort'],
    dishes: ['Kasaragod Malabar Biryani', 'Bekal Coastal Fish Curry', 'Pathiri']
  },
  {
    id: 'Kurnool',
    name: 'Kurnool Rayalaseema Seat',
    count: 500,
    icon: '🌶️',
    tagline: 'Rayalaseema Seat • Famous Kurnool Uggani Bajji & Natukodi Pulusu',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Konda Reddy Buroju', 'Orvakal Rock Garden', 'Rollapadu', 'Tungabhadra'],
    dishes: ['Kurnool Uggani Bajji', 'Spicy Natukodi Pulusu', 'Rayalaseema Ragi Mudda']
  },
  {
    id: 'Anantapur',
    name: 'Anantapur Rayalaseema Heart',
    count: 500,
    icon: '🌾',
    tagline: 'Rayalaseema Heartland • Rayalaseema Ragi Sankati & Obbattu',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['ISKCON Temple', 'Clock Tower', 'Lepakshi Temple', 'Penukonda Fort'],
    dishes: ['Rayalaseema Ragi Sankati', 'Natukodi Chicken Fry', 'Anantapur Obbattu']
  },
  {
    id: 'Belgaum',
    name: 'Belgaum Border Capital',
    count: 500,
    icon: '🥛',
    tagline: 'Border Realm • World Famous Belgaum Kunda & Jolada Roti Thali',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Belgaum Fort', 'Yellur Fort', 'Gokak Falls', 'College Road'],
    dishes: ['World Famous Belgaum Kunda', 'Manda Sweet', 'Jolada Roti Thali', 'Biryani']
  },
  {
    id: 'Nalgonda',
    name: 'Nalgonda Telangana Deccan',
    count: 500,
    icon: '🍗',
    tagline: 'Telangana Heartland • Spicy Naatu Kodi Curry & Nalgonda Biryani',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Nalgonda Fort', 'Nagarjuna Sagar', 'Pangali Temple', 'Clock Tower'],
    dishes: ['Spicy Telangana Naatu Kodi', 'Gongura Mutton Curry', 'Nalgonda Biryani']
  },
  {
    id: 'Puri',
    name: 'Puri Holy Coastal Dham',
    count: 500,
    icon: '🛕',
    tagline: 'Holy Coastal Seat • Abhada Mahaprasad, Puri Khaja & Beach Seafood',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Shree Jagannath Temple', 'Puri Golden Beach', 'Swargadwar', 'Konark Sun Temple'],
    dishes: ['Abhada Mahaprasad', 'Famous Puri Khaja', 'Puri Beach Prawn Fry', 'Chhena Poda']
  },
  {
    id: 'Sambalpur',
    name: 'Sambalpur Western Odisha',
    count: 500,
    icon: '🍬',
    tagline: 'Western Odisha • Famous Sarsatia Sweet, Pakala Bhata & Fish Fry',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Samaleswari Temple', 'Hirakud Dam', 'Lean Tower of Huma', 'VSSUT Burla'],
    dishes: ['Famous Sambalpuri Sarsatia Sweet', 'Pakala Bhata with Fish Fry', 'Chhena Gaja']
  },
  {
    id: 'Motihari',
    name: 'Motihari Champaran Mutton',
    count: 500,
    icon: '🍲',
    tagline: 'Champaran Realm • Original Champaran Ahuna Handi Mutton & Litti',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Orwell Birthplace', 'Kesaria Stupa', 'Moti Jheel', 'Main Market'],
    dishes: ['Original Champaran Ahuna Handi Mutton', 'Ahuna Chicken', 'Litti Chokha']
  },
  {
    id: 'Silchar',
    name: 'Silchar Barak Valley',
    count: 500,
    icon: '🐟',
    tagline: 'Barak Realm • Sylheti Fish Curry (Ilish & Ruhi) & Pitha Sweets',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Barak Riverfront', 'Khaspur Ruins', 'Silchar NIT', 'Goldighi Mall'],
    dishes: ['Sylheti Fish Curry', 'Assamese Pitha & Laru', 'Barak Valley Pork Chukka']
  },
  {
    id: 'Jorhat',
    name: 'Jorhat Assam Tea Capital',
    count: 500,
    icon: '🍵',
    tagline: 'Tea Realm • Authentic Assamese Thali & Duck Roast with Ash Gourd',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Tocklai Tea Inst', 'Majuli Ferry Gate', 'Gymkhana Club', 'Garh Ali'],
    dishes: ['Authentic Assamese Thali', 'Assamese Duck Roast', 'Bamboo Shoot Pork']
  },
  {
    id: 'Dimapur',
    name: 'Dimapur Nagaland Gateway',
    count: 500,
    icon: '🪵',
    tagline: 'Naga Gateway • Naga Smoked Pork with Axone & Raja Mircha',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kachari Ruins', 'Night Market', 'Triple Falls', 'Hong Kong Market'],
    dishes: ['Naga Smoked Pork with Axone', 'Raja Mircha Chicken', 'Steamed Momos']
  },
  {
    id: 'Diu',
    name: 'Diu Portuguese Island',
    count: 500,
    icon: '🦞',
    tagline: 'Island Paradise • Diu Portuguese Seafood Platter & Beach Shacks',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Diu Fort Citadel', 'Nagoa Beach', 'St Paul Church', 'Gangeshwar Rocks'],
    dishes: ['Diu Portuguese Seafood Platter', 'Lobster Thermidor', 'Beach Shack Fish Curry']
  },
  {
    id: 'Roorkee',
    name: 'Roorkee IIT Heritage',
    count: 500,
    icon: '🎓',
    tagline: 'IIT Realm • Roorkee Highway Parathas, Campus Kebabs & Sweets',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['IIT Roorkee', 'Solani Aqueduct', 'Civil Lines', 'Cantonment'],
    dishes: ['Roorkee Highway Parathas', 'IIT Campus Kebabs', 'Aloo Puri']
  },
  {
    id: 'Solan',
    name: 'Solan Mushroom Capital',
    count: 500,
    icon: '🍄',
    tagline: 'Mushroom City • Solan Mushroom Delicacies & Himachali Bun Samosa',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Shoolini Temple', 'Mushroom Inst', 'Mall Road', 'Mohan Park'],
    dishes: ['Mushroom Delicacies', 'Himachali Bun Samosa', 'Chana Madra']
  },
  {
    id: 'Mandi',
    name: 'Mandi Choti Kashi',
    count: 500,
    icon: '🛕',
    tagline: 'Sacred Hill Seat • Mandi Sepu Badi Dham, Siddu & Rewalsar Sweets',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Bhutnath Temple', 'Rewalsar Lake', 'Victoria Bridge', 'Sunken Garden'],
    dishes: ['Mandi Sepu Badi Dham', 'Himachali Siddu', 'Kachori', 'Chana Madra']
  },
  {
    id: 'Dalhousie',
    name: 'Dalhousie Colonial Crown',
    count: 500,
    icon: '🌲',
    tagline: 'Mini Switzerland • Khajjiar Siddu, Dalhousie Plum Cake & Cafes',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Khajjiar', 'Subhash Chowk', 'Gandhi Chowk', 'Panchpula'],
    dishes: ['Khajjiar Siddu & Soup', 'Dalhousie Plum Cake', 'Himachali Dham']
  },
  {
    id: 'Pathankot',
    name: 'Pathankot Punjab Gateway',
    count: 500,
    icon: '🚗',
    tagline: 'Highway Realm • Pathankot Parathas, Amritsari Kulcha & Lassi',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Nurpur Fort', 'Mukteshwar Temple', 'Ranjit Sagar', 'Main Market'],
    dishes: ['Pathankot Highway Parathas', 'Amritsari Kulcha', 'Butter Chicken']
  },
  {
    id: 'Mehsana',
    name: 'Mehsana Milk Realm',
    count: 500,
    icon: '🥛',
    tagline: 'North Gujarat • Mehsani Milk Sweets, Dudhsagar Ice Cream & Fafda',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Modhera Sun Temple', 'Dudhsagar Dairy', 'Toran Water Park', 'Mehsana Highway'],
    dishes: ['Mehsani Milk Sweets', 'Gujarati Thali', 'Fafda Jalebi', 'Khaman']
  },
  {
    id: 'Patan',
    name: 'Patan UNESCO Seat',
    count: 500,
    icon: '🏛️',
    tagline: 'Heritage Realm • Patan Devda Sweet & Patole Kathiyawadi Thali',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Rani Ki Vav', 'Patola House', 'Sahastralinga Talav', 'Patan Fort'],
    dishes: ['Patan Devda Sweet', 'Patole Kathiyawadi Thali', 'Khaman', 'Khakhra']
  },
  {
    id: 'Satna',
    name: 'Satna Chitrakoot Realm',
    count: 500,
    icon: '🛕',
    tagline: 'Chitrakoot Gateway • Maihar Devi Prasadam, Satna Samosa & Rabdi',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Chitrakoot Ghats', 'Maihar Devi', 'Bharhut Stupa', 'Civil Lines'],
    dishes: ['Bundelkhandi Thali', 'Satna Samosa Jalebi', 'Chitrakoot Rabdi']
  },
  {
    id: 'Godhra',
    name: 'Godhra Central Gateway',
    count: 500,
    icon: '🌊',
    tagline: 'Panchmahal Realm • Desi Gujarati Thali, Fafda Jalebi & Sev Mamra',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Kanelav Lake', 'Panchmahal Office', 'Pavagadh Base', 'Station Road'],
    dishes: ['Desi Guj Thali', 'Godhra Fafda Jalebi', 'Sev Mamra', 'Pav Bhaji']
  },
  {
    id: 'Seoni',
    name: 'Seoni Pench Mowgli Realm',
    count: 500,
    icon: '🐅',
    tagline: 'Pench Mowgli Realm • Pench Safari Mutton Curry & Tribal Thali',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Pench Safari Gate', 'Mowgli Monument', 'Athanor Lake', 'Main Market'],
    dishes: ['Pench Safari Mutton Curry', 'MP Tribal Thali', 'Bhutta Kees']
  },
  {
    id: 'Tirupur',
    name: 'Tirupur Textile Hub',
    count: 500,
    icon: '👕',
    tagline: 'Kongu Realm • Kongunadu Chicken Curry & Arisi Paruppu Sadam',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Avinashi Temple', 'Textile Park', 'Noyyal Riverfront', 'Kumaran Road'],
    dishes: ['Kongunadu Chicken Curry', 'Arisi Paruppu Sadam', 'Tirupur Biryani']
  },
  {
    id: 'Tuticorin',
    name: 'Tuticorin Pearl City Port',
    count: 500,
    icon: '🍬',
    tagline: 'Pearl City • Famous Thoothukudi Macaroons & Coastal Fish Curry',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Basilica', 'Tuticorin Port', 'Roche Park', 'VE Road Market'],
    dishes: ['Famous Thoothukudi Macaroons', 'Pearl City Fish Curry', 'Kottu Parotta']
  },
  {
    id: 'Hassan',
    name: 'Hassan Hoysala Heritage',
    count: 500,
    icon: '🏛️',
    tagline: 'Hoysala Seat • Malnad Veg Thali, Hassan Benne Dosa & Ragi Mudde',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Belur Temple', 'Halebidu Temple', 'Hassanamba', 'BM Road'],
    dishes: ['Malnad Veg Thali', 'Ragi Mudde with Chicken', 'Hassan Benne Dosa']
  },
  {
    id: 'Tumkur',
    name: 'Tumkur Thatte Idli City',
    count: 500,
    icon: '🥣',
    tagline: 'Coconut Hub • World Famous Tumkur Thatte Idli & Button Vada',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Siddaganga Mutt', 'Devarayanadurga', 'Shivagange', 'BH Road'],
    dishes: ['World Famous Tumkur Thatte Idli', 'Button Vada', 'Shenga Chutney']
  },
  {
    id: 'Nagapattinam',
    name: 'Nagapattinam Delta Coast',
    count: 500,
    icon: '🐟',
    tagline: 'Delta Coast • Nagapattinam Meen Kozhambu & Velankanni Seafood',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Velankanni Church', 'Nagore Dargah', 'Beach Promenade', 'Chola Port'],
    dishes: ['Nagapattinam Coastal Meen Kozhambu', 'Delta Fish Curry', 'Kottu']
  },
  {
    id: 'Berhampur',
    name: 'Berhampur Silk City',
    count: 500,
    icon: '🥣',
    tagline: 'Silk City • Famous Berhampur Puri Ghuguni, Pickle & Gopalpur Seafood',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Gopalpur Beach', 'Tara Tarini', 'Silk Market', 'Girija Square'],
    dishes: ['Famous Berhampur Puri & Ghuguni', 'Mango Pickle', 'Chhena Gaja']
  },
  {
    id: 'Kharagpur',
    name: 'Kharagpur IIT Junction',
    count: 500,
    icon: '🚂',
    tagline: 'IIT Railway Hub • Kharagpur Railway Cutlet, IIT Momos & Fish Thali',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    landmarks: ['IIT Kharagpur', 'Kharagpur Junction', 'Hijli Memorial', 'Gole Bazaar'],
    dishes: ['Kharagpur Railway Station Cutlet', 'IIT Campus Momos', 'Fish Thali']
  },
  {
    id: 'Dibrugarh',
    name: 'Dibrugarh Tea City',
    count: 500,
    icon: '🍵',
    tagline: 'Upper Assam • Brahmaputra Fish Curry (Borali) & Assamese Duck Roast',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Bogibeel Bridge', 'Tea Estates', 'Jalan Stadium', 'Chowkidinghee'],
    dishes: ['Brahmaputra Fish Curry', 'Assamese Duck Roast', 'Bamboo Shoot Pork']
  },
  {
    id: 'Tezpur',
    name: 'Tezpur Cultural Seat',
    count: 500,
    icon: '🏔️',
    tagline: 'Cultural Realm • Assamese Duck Roast with Joha Rice & Fish Tenga',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80',
    landmarks: ['Agnigarh Hill', 'Kolia Bhomora Bridge', 'Cole Park', 'Central Market'],
    dishes: ['Assamese Duck Roast with Joha Rice', 'Local Pitika', 'Fish Tenga']
  }
];

const APP_FEATURES = [
  {
    icon: Map,
    title: 'Interactive Dark Vector Maps',
    description: 'Explore 6,700+ venues mapped to exact coordinates with Carto Dark tiles and landmark proximity lines.'
  },
  {
    icon: Sparkles,
    title: 'AI Culinary Concierge',
    description: 'Instant mood & vibe recommendations based on natural language queries like "Romantic rooftop in Bandra".'
  },
  {
    icon: Filter,
    title: 'Multi-Dimensional Filters',
    description: 'Filter by budget (₹ to ₹₹₹₹), minimum rating, cuisine tags, rooftop seating, WiFi, valet, and bar amenities.'
  },
  {
    icon: Bookmark,
    title: 'Food Tour Itinerary Builder',
    description: 'Save venues to your custom food itinerary with live budget aggregation for two.'
  },
  {
    icon: ExternalLink,
    title: 'Swiggy & Phone Ordering',
    description: 'Direct 1-click Swiggy food ordering links, contact phone numbers, and Google Maps directions.'
  }
];

function IndiaLandingMap({ cities, selectedCity, onSelectCity }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Initialize Leaflet map centered on India
    const map = L.map(mapContainerRef.current, {
      center: [22.5937, 78.9629],
      zoom: 4.5,
      zoomControl: false,
      attributionControl: false
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 18,
      subdomains: 'abcd'
    }).addTo(map);

    L.control.zoom({ position: 'topright' }).addTo(map);

    mapInstanceRef.current = map;

    // Plot pins for all 200 cities
    cities.forEach((city) => {
      const cfg = CITY_CONFIG[city.id];
      if (!cfg || !cfg.center) return;
      const [lat, lng] = cfg.center;

      const isSelected = selectedCity === city.id;

      const customIcon = L.divIcon({
        className: 'custom-india-landing-pin',
        html: `
          <div class="group relative flex items-center justify-center cursor-pointer">
            <div class="pin-marker w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 ${
              isSelected ? 'bg-amber-500 text-black border-amber-300 ring-4 ring-amber-500/50 scale-125 z-50' : 'bg-slate-900/90 text-amber-400 border-amber-500/60 hover:scale-110 hover:border-amber-300 hover:bg-amber-500 hover:text-black'
            } shadow-lg transition-all flex items-center justify-center text-xs sm:text-sm font-bold">
              ${city.icon}
            </div>
            <div class="pointer-events-none absolute bottom-full mb-1.5 hidden group-hover:flex flex-col items-center z-50">
              <div class="bg-slate-950/95 text-white text-[10px] sm:text-xs font-bold px-2 py-1 rounded-lg border border-amber-500/40 shadow-xl whitespace-nowrap">
                ${city.name} (${city.count} Places)
              </div>
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);

      marker.on('click', () => {
        onSelectCity(city.id);
        map.flyTo([lat, lng], 8, { duration: 1.2 });
      });

      markersRef.current[city.id] = marker;
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update pin markers when selectedCity changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    cities.forEach((city) => {
      const marker = markersRef.current[city.id];
      if (!marker) return;

      const isSelected = selectedCity === city.id;

      const customIcon = L.divIcon({
        className: 'custom-india-landing-pin',
        html: `
          <div class="group relative flex items-center justify-center cursor-pointer">
            <div class="pin-marker w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 ${
              isSelected ? 'bg-amber-500 text-black border-amber-300 ring-4 ring-amber-500/50 scale-125 z-50' : 'bg-slate-900/90 text-amber-400 border-amber-500/60 hover:scale-110 hover:border-amber-300 hover:bg-amber-500 hover:text-black'
            } shadow-lg transition-all flex items-center justify-center text-xs sm:text-sm font-bold">
              ${city.icon}
            </div>
            <div class="pointer-events-none absolute bottom-full mb-1.5 hidden group-hover:flex flex-col items-center z-50">
              <div class="bg-slate-950/95 text-white text-[10px] sm:text-xs font-bold px-2 py-1 rounded-lg border border-amber-500/40 shadow-xl whitespace-nowrap">
                ${city.name} (${city.count} Places)
              </div>
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      marker.setIcon(customIcon);
    });
  }, [selectedCity, cities]);

  const resetIndiaView = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([22.5937, 78.9629], 4.5, { duration: 1 });
    }
  };

  const selectedObj = cities.find((c) => c.id === selectedCity) || cities[0];

  return (
    <div className="space-y-3">
      <div className="relative rounded-2xl overflow-hidden border-2 border-slate-800 bg-slate-950 shadow-2xl">
        <div ref={mapContainerRef} className="w-full h-[380px] sm:h-[460px] z-10" />

        {/* Map Header Overlay */}
        <div className="absolute top-3 left-3 z-20 bg-slate-950/90 backdrop-blur-md border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-200 shadow flex items-center gap-2">
          <Map className="w-4 h-4 text-amber-400" />
          <span>Interactive Zoomable India Map • <strong>200 City Pins</strong></span>
        </div>

        {/* Reset View Overlay Button */}
        <button
          onClick={resetIndiaView}
          className="absolute bottom-4 left-3 z-20 bg-slate-900/90 hover:bg-slate-800 text-amber-300 hover:text-white border border-amber-500/40 px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <span>🇮🇳 Reset India View</span>
        </button>

        {/* Selected City Floating Card Overlay */}
        {selectedObj && (
          <div className="absolute bottom-4 right-3 z-20 bg-slate-950/90 backdrop-blur-md border border-amber-500/50 p-3.5 rounded-2xl shadow-2xl max-w-xs space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-2xl">{selectedObj.icon}</span>
              <span className="bg-amber-500 text-black font-extrabold text-[10px] px-2 py-0.5 rounded-full">
                {selectedObj.count} Places Pinned
              </span>
            </div>
            <h4 className="font-extrabold text-white text-sm">{selectedObj.name}</h4>
            <p className="text-[11px] text-slate-300 leading-snug line-clamp-1">{selectedObj.tagline}</p>
            <div className="flex flex-wrap gap-1 pt-1">
              {selectedObj.dishes.slice(0, 3).map((d) => (
                <span key={d} className="bg-slate-900 text-amber-300 text-[9px] px-1.5 py-0.5 rounded border border-slate-800">
                  {d}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function LandingHeroModal({
  selectedCity,
  onSelectCity,
  onStartExploring
}) {
  const [tempCity, setTempCity] = useState(selectedCity || 'Kolkata');
  const [viewMode, setViewMode] = useState('map'); // 'map' or 'grid'
  const [citySearchTerm, setCitySearchTerm] = useState('');

  const filteredCities = useMemo(() => {
    if (!citySearchTerm.trim()) return CITIES;
    const q = citySearchTerm.toLowerCase();
    return CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.dishes.some((d) => d.toLowerCase().includes(q)) ||
        c.landmarks.some((l) => l.toLowerCase().includes(q))
    );
  }, [citySearchTerm]);

  const currentCityObj = CITIES.find((c) => c.id === tempCity) || CITIES[0];

  const handleConfirm = () => {
    onSelectCity(tempCity);
    onStartExploring();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="w-full max-w-4xl bg-[#0d121f] border border-amber-500/30 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Hero Top Banner */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-r from-amber-500/20 via-amber-400/10 to-slate-900 border-b border-slate-800">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-black font-extrabold text-2xl shadow-lg shadow-amber-500/20">
                💥
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit tracking-tight">
                    Khana<span className="text-amber-400">-e-</span>Khazana
                  </h2>
                  <span className="bg-amber-500/20 text-amber-300 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-500/40">
                    India 200-City Ultimate Edition
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                  Discover <strong>98,225</strong> top restaurants, cafes, fine dining & street food hotspots
                </p>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-700/80 px-3.5 py-2 rounded-xl text-xs text-slate-300 font-medium flex items-center gap-2 shadow">
              <Building2 className="w-4 h-4 text-amber-400" />
              <span>Coverage: <strong>200 Major Indian Culinary Capitals, Coastal Paradises, Hill Stations & North-East Realms</strong></span>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-8 flex-1">
          
          {/* App Features Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Web App Key Features</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {APP_FEATURES.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div key={idx} className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 space-y-1.5 hover:border-amber-500/40 transition-all group">
                    <div className="flex items-center gap-2 text-amber-400">
                      <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-xs text-white group-hover:text-amber-300 transition-colors">{feat.title}</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">{feat.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* City Selector Header, Tabs & Dropdown */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white font-outfit flex items-center gap-2">
                  <Compass className="w-5 h-5 text-amber-400" />
                  <span>Select Culinary Capital</span>
                </h3>
                <p className="text-xs text-slate-400">Click any pin point on the interactive India map or choose from grid cards</p>
              </div>

              {/* View Mode Switcher + Live Search + Quick Dropdown */}
              <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
                <div className="relative w-full sm:w-48">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-amber-400" />
                  <input
                    type="text"
                    value={citySearchTerm}
                    onChange={(e) => setCitySearchTerm(e.target.value)}
                    placeholder="Search city, cafe..."
                    className="w-full bg-slate-900 text-xs font-semibold text-slate-100 pl-8 pr-3 py-1.5 rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="bg-slate-900 p-1 rounded-xl border border-slate-800 flex items-center gap-1 w-full sm:w-auto">
                  <button
                    onClick={() => setViewMode('map')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      viewMode === 'map' ? 'bg-amber-500 text-black shadow' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Map className="w-3.5 h-3.5" />
                    <span>Map (200 Pins)</span>
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      viewMode === 'grid' ? 'bg-amber-500 text-black shadow' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Grid ({filteredCities.length})</span>
                  </button>
                </div>

                <div className="w-full sm:w-56">
                  <select
                    value={tempCity}
                    onChange={(e) => setTempCity(e.target.value)}
                    className="w-full bg-slate-900 text-amber-300 font-bold rounded-xl p-2 border-2 border-amber-500/50 focus:border-amber-400 focus:outline-none cursor-pointer text-xs shadow-lg shadow-amber-500/10"
                  >
                    {filteredCities.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.icon} {c.name} ({c.count.toLocaleString()} Places)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Render View Mode: Interactive Map or Cards Grid */}
            {viewMode === 'map' ? (
              <IndiaLandingMap
                cities={CITIES}
                selectedCity={tempCity}
                onSelectCity={(cityId) => setTempCity(cityId)}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCities.map((city) => {
                  const isSelected = tempCity === city.id;
                  return (
                    <div
                      key={city.id}
                      onClick={() => setTempCity(city.id)}
                      className={`relative rounded-2xl overflow-hidden cursor-pointer border-2 transition-all flex flex-col justify-between p-4 group ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-400 shadow-xl shadow-amber-500/20 scale-[1.02]'
                          : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                      }`}
                    >
                      {/* Background Image Preview */}
                      <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity">
                        <img
                          src={city.image}
                          alt={city.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80';
                          }}
                        />
                      </div>

                      <div className="relative z-10 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-2xl">{city.icon}</span>
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                            isSelected ? 'bg-amber-500 text-black border-amber-400' : 'bg-slate-800 text-amber-400 border-slate-700'
                          }`}>
                            {city.count} Places
                          </span>
                        </div>

                        <div>
                          <h4 className="font-bold text-white text-base group-hover:text-amber-300 transition-colors">{city.name}</h4>
                          <p className="text-[11px] text-slate-400 mt-0.5">{city.tagline}</p>
                        </div>

                        {/* Dishes pills */}
                        <div className="flex flex-wrap gap-1 pt-1">
                          {city.dishes.map((dish) => (
                            <span key={dish} className="bg-slate-950/80 text-slate-300 text-[9px] px-1.5 py-0.5 rounded border border-slate-800">
                              {dish}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="relative z-10 pt-4 flex items-center justify-between text-xs border-t border-slate-800/80 mt-3">
                        <span className={`font-bold flex items-center gap-1 ${isSelected ? 'text-amber-400' : 'text-slate-400'}`}>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                          {isSelected ? 'Selected City' : 'Click to Select'}
                        </span>
                        <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-amber-400 translate-x-1' : 'text-slate-500'} transition-transform`} />
                      </div>

                    </div>
                  );
                })}
              </div>
            )}

          </div>

        </div>

        {/* Modal Bottom CTA */}
        <div className="p-4 sm:p-5 bg-[#0d121f] border-t border-slate-800 flex items-center justify-between gap-3 sticky bottom-0 z-20">
          <div className="hidden sm:block text-xs text-slate-400">
            Current Selection: <strong className="text-amber-400">{currentCityObj.name}</strong> ({currentCityObj.count} venues ready)
          </div>

          <button
            onClick={handleConfirm}
            className="w-full sm:w-auto ml-auto bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-black font-extrabold px-7 py-3 rounded-xl text-sm shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            <span>Explore {currentCityObj.name} Culinary Scene</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>

      </div>
    </div>
  );
}
