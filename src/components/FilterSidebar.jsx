import React from 'react';
import { Filter, RotateCcw, Flame, MapPin, DollarSign, Star, Utensils, Wifi, Wine, Car, Truck, Sun } from 'lucide-react';

export default function FilterSidebar({
  selectedCity,
  selectedRegion,
  setSelectedRegion,
  selectedArea,
  setSelectedArea,
  selectedCuisines,
  toggleCuisine,
  selectedFeatures,
  toggleFeature,
  selectedPriceTier,
  setSelectedPriceTier,
  minRating,
  setMinRating,
  sortBy,
  setSortBy,
  onResetFilters,
  totalResults,
  rawData = []
}) {
  let regions = [];
  let popularAreas = [];
  let topCuisines = [];

  if (selectedCity === 'Mumbai') {
    regions = ['All Mumbai', 'South Mumbai', 'Western Suburbs', 'Eastern Suburbs', 'Navi Mumbai & Thane'];
    popularAreas = ['Lower Parel', 'Pali Hill, Bandra West', 'Juhu', 'Colaba', 'Powai', 'Fort', 'Bandra Kurla Complex', 'Malad West', 'Borivali West', 'Vashi'];
    topCuisines = ['North Indian', 'Italian', 'Continental', 'Asian', 'Cafe', 'Pizza', 'Mediterranean', 'Modern Indian', 'Finger Food', 'Japanese', 'Healthy Food', 'Chinese'];
  } else if (selectedCity === 'Kolkata') {
    regions = ['All Kolkata', 'Central & Heritage Kolkata', 'South Kolkata', 'North Kolkata', 'Salt Lake & IT Hub', 'New Town & Airport Corridor', 'Kolkata Suburbs & Howrah'];
    popularAreas = ['Park Street Area', 'Sector 5, Salt Lake', 'New Town', 'Ballygunge', 'Park Circus Area', 'Tollygunge', 'Behala', 'Chinar Park', 'Jadavpur', 'Dum Dum'];
    topCuisines = ['Bengali', 'Biryani', 'Mughlai', 'Chinese', 'Fast Food', 'Cafe', 'Desserts', 'North Indian', 'Continental', 'South Indian', 'Street Food'];
  } else if (selectedCity === 'Chennai') {
    regions = ['All Chennai', 'Central Chennai & T. Nagar', 'South Chennai & Coastal ECR', 'North & Heritage Chennai', 'OMR IT Corridor & Velachery', 'West & Suburbs Chennai'];
    popularAreas = ['T. Nagar', 'Nungambakkam', 'Besant Nagar', 'Adyar', 'Mylapore', 'Alwarpet', 'Anna Nagar', 'Velachery', 'Sholinganallur', 'RA Puram'];
    topCuisines = ['South Indian', 'Chettinad', 'Biryani', 'Seafood', 'North Indian', 'Chinese', 'Cafe', 'BBQ', 'Continental', 'Fast Food', 'Kerala', 'Street Food'];
  } else if (selectedCity === 'Indore') {
    regions = ['All Indore', 'Vijay Nagar & New Palasia', 'Old City & Rajwada Heritage', 'AB Road & Race Course', 'Sudama Nagar & South Indore', 'Central Indore & Sarwate'];
    popularAreas = ['Vijay Nagar', 'Sarafa Bazaar', 'Chappan Dukan', 'New Palasia', 'AB Road', 'Old Palasia', 'Rajwada', 'Race Course', 'Sudama Nagar', 'Annapurna'];
    topCuisines = ['North Indian', 'Fast Food', 'Street Food', 'Cafe', 'Chinese', 'Biryani', 'Mughlai', 'Desserts', 'South Indian', 'Continental', 'Pizza', 'Bakery'];
  } else if (selectedCity === 'Hyderabad') {
    regions = ['All Hyderabad', 'HITEC City & Gachibowli', 'Jubilee & Banjara Hills', 'Old City & Charminar', 'Secunderabad & Central Hyd', 'Kukatpally & North Hyd'];
    popularAreas = ['Gachibowli', 'HITEC City', 'Jubilee Hills', 'Banjara Hills', 'Madhapur', 'Kondapur', 'Kukatpally', 'Begumpet', 'Abids', 'Charminar'];
    topCuisines = ['Biryani', 'Hyderabadi', 'Kebab', 'North Indian', 'Chinese', 'Asian', 'Continental', 'South Indian', 'Seafood', 'European', 'Desserts'];
  } else if (selectedCity === 'Ahmedabad') {
    regions = ['All Ahmedabad', 'West Ahmedabad & SG Highway', 'CG Road & Navrangpura', 'Old City & Heritage Hub', 'Sabarmati & North Ahmedabad', 'Maninagar & East Ahmedabad'];
    popularAreas = ['Bodakdev', 'SG Highway', 'Prahlad Nagar', 'Satellite', 'CG Road', 'Navrangpura', 'Manek Chowk', 'Law Garden', 'Vastrapur', 'Motera'];
    topCuisines = ['Gujarati', 'North Indian', 'Thali', 'Street Food', 'Fast Food', 'Cafe', 'Mexican', 'Italian', 'Punjabi', 'Desserts', 'Chinese'];
  } else if (selectedCity === 'Bangalore') {
    regions = ['All Bangalore', 'Indiranagar & Koramangala', 'Central & MG Road', 'South Bangalore & Jayanagar', 'Whitefield & IT Corridor', 'North & Hebbal'];
    popularAreas = ['Koramangala', 'Indiranagar', 'MG Road', 'Jayanagar', 'HSR Layout', 'Whitefield', 'Basavanagudi', 'Lavelle Road', 'Malleshwaram', 'JP Nagar'];
    topCuisines = ['South Indian', 'Craft Beer', 'Continental', 'Italian', 'Biryani', 'Andhra', 'Mangalorean', 'Cafe', 'Asian', 'Burger', 'Desserts'];
  } else if (selectedCity === 'Pune') {
    regions = ['All Pune', 'Koregaon Park & Kalyani Nagar', 'FC Road & Deccan Gymkhana', 'Baner & Balewadi High Street', 'Camp & Swargate Heritage', 'Pimpri Chinchwad & Hinjewadi'];
    popularAreas = ['Koregaon Park', 'Kalyani Nagar', 'FC Road', 'Baner', 'Balewadi', 'Camp', 'Viman Nagar', 'Aundh', 'Deccan Gymkhana', 'Hinjewadi'];
    topCuisines = ['Maharashtrian', 'Misal', 'Irani Cafe', 'Craft Beer', 'Bakery', 'North Indian', 'Asian', 'Italian', 'Street Food', 'Continental'];
  } else if (selectedCity === 'Bhubaneswar') {
    regions = ['All Bhubaneswar', 'Saheed Nagar & Janpath', 'Jayadev Vihar & Patia IT Hub', 'Old Town & Temple Heritage', 'Khandagiri & Nayapalli', 'Master Canteen & Railway Station'];
    popularAreas = ['Patia', 'Saheed Nagar', 'Jayadev Vihar', 'Janpath', 'Old Town', 'Master Canteen', 'Khandagiri', 'Nayapalli', 'Chandrasekharpur', 'Infocity'];
    topCuisines = ['Odia', 'Seafood', 'Thali', 'South Indian', 'North Indian', 'Biryani', 'Chinese', 'Asian', 'Sweets', 'Desserts', 'Cafe'];
  } else if (selectedCity === 'Goa') {
    regions = ['All Goa', 'North Goa Beaches', 'Panaji & Central Goa', 'Assagao & Boutique Hub', 'South Goa Coast', 'Margao & Vasco Hub'];
    popularAreas = ['Anjuna', 'Baga', 'Calangute', 'Candolim', 'Panaji', 'Fontainhas', 'Assagao', 'Palolem', 'Colva', 'Margao'];
    topCuisines = ['Goan', 'Seafood', 'Portuguese', 'Grill', 'Continental', 'Italian', 'Cafe', 'Cocktails', 'Finger Food'];
  } else if (selectedCity === 'Jaipur') {
    regions = ['All Jaipur', 'Pink City & Heritage Walled City', 'C-Scheme & Civil Lines', 'Malviya Nagar & Tonk Road', 'Vaishali Nagar & West Jaipur', 'Raja Park & Mansarovar'];
    popularAreas = ['Johari Bazaar', 'C-Scheme', 'MI Road', 'Malviya Nagar', 'Vaishali Nagar', 'Raja Park', 'Civil Lines', 'Hawa Mahal Area'];
    topCuisines = ['Rajasthani', 'Dal Baati', 'Thali', 'North Indian', 'Mughlai', 'Street Food', 'Kachori', 'Sweets', 'Cafe'];
  } else if (selectedCity === 'Kochi') {
    regions = ['All Kochi', 'Fort Kochi & Mattancherry Heritage', 'Marine Drive & MG Road', 'Edapally & Lulu Mall Hub', 'Kakkanad & InfoPark IT Corridor', 'Vyttila & Kadavanthra'];
    popularAreas = ['Fort Kochi', 'Mattancherry', 'Marine Drive', 'Edapally', 'Kakkanad', 'Panampilly Nagar', 'MG Road', 'Vyttila'];
    topCuisines = ['Kerala', 'Seafood', 'South Indian', 'Malabar', 'Biryani', 'Continental', 'Cafe', 'Asian', 'Tiffins'];
  } else if (selectedCity === 'Vadodara') {
    regions = ['All Vadodara', 'Alkapuri & RC Dutt Road', 'Sayajigunj & Station Area', 'Old City & Mandvi Heritage', 'Akota & Old Padra Road', 'Manjalpur & Karelibaug'];
    popularAreas = ['Alkapuri', 'RC Dutt Road', 'Sayajigunj', 'Mandvi', 'Akota', 'Old Padra Road', 'Manjalpur', 'Karelibaug'];
    topCuisines = ['Gujarati', 'Sev Usal', 'Street Food', 'North Indian', 'Thali', 'Fast Food', 'Cafe', 'Chinese', 'Snacks'];
  } else if (selectedCity === 'Trichy') {
    regions = ['All Trichy', 'Thillai Nagar & Shastri Road', 'Cantonment & Central Station', 'Srirangam & Temple Island', 'Rockfort & Teppakulam Heritage', 'KK Nagar & Airport Corridor'];
    popularAreas = ['Thillai Nagar', 'Cantonment', 'Srirangam', 'Rockfort Area', 'Teppakulam', 'KK Nagar', 'Shastri Road'];
    topCuisines = ['South Indian', 'Chettinad', 'Non-Veg', 'Tiffins', 'Vegetarian', 'Biryani', 'Kebab', 'Chinese'];
  } else if (selectedCity === 'Kanpur') {
    regions = ['All Kanpur', 'Swaroop Nagar & Tilak Nagar', 'Civil Lines & Mall Road', 'Arya Nagar & Harsh Nagar', 'Kidwai Nagar & South Kanpur', 'IIT Kanpur & Kalyanpur'];
    popularAreas = ['Swaroop Nagar', 'Mall Road', 'Civil Lines', 'Arya Nagar', 'Kidwai Nagar', 'Kalyanpur', 'Harsh Nagar'];
    topCuisines = ['North Indian', 'Mughlai', 'Biryani', 'Street Food', 'Chaat', 'Sweets', 'Fast Food', 'Chinese'];
  } else if (selectedCity === 'Lucknow') {
    regions = ['All Lucknow', 'Hazratganj & Central Lucknow', 'Chowk & Old City Heritage', 'Gomti Nagar & IT City', 'Aliganj & Mahanagar', 'Indira Nagar & Transport Nagar'];
    popularAreas = ['Hazratganj', 'Chowk', 'Aminabad', 'Gomti Nagar', 'Aliganj', 'Mahanagar', 'Indira Nagar', 'Vibhuti Khand'];
    topCuisines = ['Awadhi', 'Mughlai', 'Kebabs', 'Lucknowi', 'Biryani', 'Street Food', 'Basket Chaat', 'Sweets', 'Kulfi'];
  } else if (selectedCity === 'Benaras') {
    regions = ['All Benaras', 'Ghats & Heritage Riverfront', 'Godowlia & Chowk Bazaar', 'Lanka & BHU Campus Hub', 'Cantonment & Varuna Riverfront', 'Sarnath & Airport Corridor'];
    popularAreas = ['Dashashwamedh Ghat', 'Assi Ghat', 'Godowlia', 'Chowk', 'Lanka', 'BHU Campus', 'Cantonment', 'Sarnath'];
    topCuisines = ['Banarasi', 'Street Food', 'Chaat', 'North Indian', 'Thali', 'Baati Chokha', 'Lassi', 'Sweets', 'Cafe'];
  } else if (selectedCity === 'Shimla') {
    regions = ['All Shimla', 'Mall Road & Ridge', 'Jakhu & Chotta Shimla', 'Sanjauli & Lakkar Bazaar', 'Kufri & Mashobra'];
    popularAreas = ['Mall Road', 'Jakhu', 'Sanjauli', 'Kufri', 'Chotta Shimla', 'Lakkar Bazaar'];
    topCuisines = ['Himachali', 'Siddu', 'Thali', 'Cafe', 'Desserts', 'Bakery', 'North Indian', 'Chinese', 'Continental'];
  } else if (selectedCity === 'Manali') {
    regions = ['All Manali', 'Old Manali & Vashisht', 'Mall Road & Aleo', 'Solang Valley & Palchan', 'Naggar Heritage'];
    popularAreas = ['Old Manali', 'Mall Road', 'Solang Valley', 'Vashisht', 'Aleo', 'Naggar'];
    topCuisines = ['Himachali', 'Trout Fish', 'Cafe', 'Israeli', 'Continental', 'North Indian', 'Chinese', 'Tibetan'];
  } else if (selectedCity === 'Darjeeling') {
    regions = ['All Darjeeling', 'Chowrasta & Mall Road', 'Ghoom & Jalapahar', 'Lebong & Zoo Road', 'Kurseong & Tea Estates'];
    popularAreas = ['Chowrasta', 'Ghoom', 'Lebong', 'Kurseong', 'Mall Road', 'Jalapahar'];
    topCuisines = ['Tibetan', 'Momos', 'Thukpa', 'Darjeeling Tea', 'Bakery', 'Desserts', 'Bengali', 'Chinese'];
  } else if (selectedCity === 'Dehradun') {
    regions = ['All Dehradun', 'Rajpur Road & EC Road', 'Clock Tower & Paltan Bazaar', 'Mussoorie & Landour', 'Clement Town & FRI'];
    popularAreas = ['Rajpur Road', 'Clock Tower', 'Mussoorie', 'Landour', 'Clement Town', 'Paltan Bazaar'];
    topCuisines = ['Garhwali', 'Kumaoni', 'Thali', 'Bakery', 'Desserts', 'Cafe', 'North Indian', 'Tibetan'];
  } else if (selectedCity === 'Udaipur') {
    regions = ['All Udaipur', 'City Palace & Lake Pichola', 'Fatehsagar Lakefront', 'Hiran Magri & Sukher', 'Old City Heritage'];
    popularAreas = ['City Palace', 'Fatehsagar', 'Hiran Magri', 'Old City', 'Lake Pichola'];
    topCuisines = ['Rajasthani', 'Dal Baati', 'Laal Maas', 'North Indian', 'Mughlai', 'Tandoor', 'Cafe', 'Continental'];
  } else if (selectedCity === 'Jodhpur') {
    regions = ['All Jodhpur', 'Clock Tower & Old City', 'Mehrangarh & Fort Road', 'Sardarpura & Residency Road', 'Ratanada & Paota'];
    popularAreas = ['Clock Tower', 'Mehrangarh', 'Sardarpura', 'Ratanada', 'Paota', 'Residency Road'];
    topCuisines = ['Rajasthani', 'Mawa Kachori', 'Thali', 'Street Food', 'Mirchi Bada', 'Sweets', 'North Indian'];
  } else if (selectedCity === 'Amritsar') {
    regions = ['All Amritsar', 'Golden Temple & Heritage Street', 'Lawrence Road & Mall Road', 'Ranjit Avenue & Green Avenue', 'Town Hall & Katra Ahluwalia'];
    popularAreas = ['Golden Temple', 'Lawrence Road', 'Ranjit Avenue', 'Katra Ahluwalia', 'Town Hall'];
    topCuisines = ['Punjabi', 'Kulcha', 'Dhaba', 'North Indian', 'Tandoor', 'Lassi', 'Street Food', 'Sweets'];
  } else if (selectedCity === 'Agra') {
    regions = ['All Agra', 'Taj Ganj & Heritage Zone', 'Sadar Bazaar & Cantt', 'Sanjay Place & Civil Lines', 'Kamla Nagar & Dayalbagh'];
    popularAreas = ['Taj Ganj', 'Sadar Bazaar', 'Sanjay Place', 'Kamla Nagar', 'Civil Lines', 'Dayalbagh'];
    topCuisines = ['Mughlai', 'North Indian', 'Kebabs', 'Street Food', 'Petha', 'Sweets', 'South Indian', 'Chinese'];
  } else if (selectedCity === 'Mangalore') {
    regions = ['All Mangalore', 'Balmatta & Jyothi Hub', 'Panambur & Beach Road', 'Kodialbail & MG Road', 'Ullal & Surathkal Coast'];
    popularAreas = ['Balmatta', 'Panambur', 'Kodialbail', 'Surathkal', 'Jyothi', 'Ullal'];
    topCuisines = ['Mangalorean', 'Seafood', 'Neer Dosa', 'South Indian', 'Tiffins', 'Filter Coffee', 'Ice Cream'];
  } else if (selectedCity === 'Puducherry') {
    regions = ['All Puducherry', 'White Town & Promenade', 'Heritage Town & Mission Street', 'Auroville & ECR', 'Lawspet & Muthialpet'];
    popularAreas = ['White Town', 'Heritage Town', 'Auroville', 'Lawspet', 'Promenade', 'Mission Street'];
    topCuisines = ['French', 'Continental', 'Bakery', 'Chettinad', 'Seafood', 'South Indian', 'Cafe', 'Pizza'];
  } else if (selectedCity === 'Visakhapatnam') {
    regions = ['All Visakhapatnam', 'RK Beach & Coast Road', 'Siripuram & VIP Road', 'Gajuwaka & MVP Colony', 'Rushikonda & Bheemili Coast'];
    popularAreas = ['RK Beach', 'Siripuram', 'MVP Colony', 'Rushikonda', 'VIP Road', 'Gajuwaka'];
    topCuisines = ['Andhra', 'Seafood', 'Biryani', 'South Indian', 'Tiffins', 'Meals', 'Continental', 'Italian'];
  } else if (selectedCity === 'Madurai') {
    regions = ['All Madurai', 'Meenakshi Temple & Town', 'Simmakkal & Goripalayam', 'Anna Nagar & KK Nagar', 'TVS Nagar & Bypass'];
    popularAreas = ['Meenakshi Temple Area', 'Simmakkal', 'Anna Nagar', 'TVS Nagar', 'Goripalayam', 'KK Nagar'];
    topCuisines = ['South Indian', 'Chettinad', 'Kari Dosa', 'Tiffins', 'Jigarthanda', 'Biryani', 'Non-Veg'];
  } else if (selectedCity === 'Surat') {
    regions = ['All Surat', 'Ghod Dod Road & Piplod', 'Adajan & Pal', 'Old City & Zampa Bazaar', 'Varachha & Katargam'];
    popularAreas = ['Ghod Dod Road', 'Adajan', 'Old City', 'Varachha', 'Piplod', 'Pal', 'Katargam'];
    topCuisines = ['Gujarati', 'Surti Locho', 'Street Food', 'Sweets', 'Ghari', 'Desserts', 'North Indian'];
  } else if (selectedCity === 'Nagpur') {
    regions = ['All Nagpur', 'Dharampeth & Sadar', 'Sitabuldi & Civil Lines', 'Wardha Road & VNIT', 'Manewada & Nandanvan'];
    popularAreas = ['Dharampeth', 'Sitabuldi', 'Wardha Road', 'Nandanvan', 'Sadar', 'Civil Lines'];
    topCuisines = ['Maharashtrian', 'Saoji', 'Tarri Poha', 'North Indian', 'Chinese', 'Fast Food', 'Desserts'];
  } else if (selectedCity === 'Chandigarh') {
    regions = ['All Chandigarh', 'Sector 17 & Sector 22', 'Sector 26 & Sector 35 Pub Hub', 'Elante & Industrial Area', 'Zirakpur & Mohali Suburbs'];
    popularAreas = ['Sector 17', 'Sector 26', 'Elante', 'Mohali', 'Sector 35', 'Sector 22', 'Zirakpur'];
    topCuisines = ['Punjabi', 'Chole Bhature', 'Dhaba', 'Craft Beer', 'Continental', 'North Indian', 'Chinese'];
  } else if (selectedCity === 'Guwahati') {
    regions = ['All Guwahati', 'GS Road & Dispur', 'Pan Bazaar & Fancy Bazaar', 'Zoo Road & Christian Basti', 'Jalukbari & Airport Road'];
    popularAreas = ['GS Road', 'Pan Bazaar', 'Zoo Road', 'Jalukbari', 'Fancy Bazaar', 'Christian Basti'];
    topCuisines = ['Assamese', 'Ethno', 'Thali', 'North Indian', 'Chinese', 'Asian', 'Cafe', 'Continental'];
  } else if (selectedCity === 'Patna') {
    regions = ['All Patna', 'Boring Road & Patliputra', 'Kankerbagh & Rajendra Nagar', 'Maurya Lok & Fraser Road', 'Bailey Road & Danapur'];
    popularAreas = ['Boring Road', 'Kankerbagh', 'Maurya Lok', 'Bailey Road', 'Patliputra', 'Fraser Road'];
    topCuisines = ['Bihari', 'Litti Chokha', 'Thali', 'North Indian', 'Sweets', 'Fast Food', 'Chinese'];
  } else if (selectedCity === 'Nashik') {
    regions = ['All Nashik', 'College Road & Gangapur Road', 'Panchavati & Old City', 'Indira Nagar & Mumbai Naka', 'Sula Vineyards & Trimbak Road'];
    popularAreas = ['College Road', 'Panchavati', 'Indira Nagar', 'Trimbak Road', 'Gangapur Road'];
    topCuisines = ['Maharashtrian', 'Misal', 'Wine Bistro', 'Continental', 'Italian', 'North Indian', 'South Indian'];
  } else if (selectedCity === 'Coimbatore') {
    regions = ['All Coimbatore', 'RS Puram & Race Course', 'Gandhipuram & Cross Cut Road', 'Peelamedu & TIDEL Park', 'Saravanampatti & Saibaba Colony'];
    popularAreas = ['RS Puram', 'Gandhipuram', 'Peelamedu', 'Saibaba Colony', 'Race Course', 'Cross Cut Road'];
    topCuisines = ['Kongunadu', 'Chettinad', 'Non-Veg', 'South Indian', 'Tiffins', 'Ghee Roast', 'North Indian'];
  } else if (selectedCity === 'Srinagar') {
    regions = ['All Srinagar', 'Dal Lake & Boulevard', 'Lal Chowk & Residency Road', 'Old City & Rajbagh', 'Hazratbal & Nishat Bagh'];
    popularAreas = ['Dal Lake Boulevard', 'Lal Chowk', 'Old City', 'Nishat Bagh', 'Residency Road', 'Rajbagh'];
    topCuisines = ['Kashmiri', 'Wazwan', 'Rogan Josh', 'Kahwa Tea', 'Bakery', 'Cafe', 'North Indian', 'Chinese'];
  } else if (selectedCity === 'Rishikesh') {
    regions = ['All Rishikesh', 'Tapovan & Laxman Jhula', 'Ram Jhula & Swarg Ashram', 'Triveni Ghat & Main Town', 'Neelkanth & Shivpuri'];
    popularAreas = ['Tapovan', 'Swarg Ashram', 'Triveni Ghat', 'Shivpuri', 'Laxman Jhula Area'];
    topCuisines = ['Sattvik', 'Ayurvedic', 'Thali', 'Cafe', 'Desserts', 'Bakery', 'North Indian', 'South Indian'];
  } else if (selectedCity === 'Dharamshala') {
    regions = ['All Dharamshala', 'McLeodGanj Main Square', 'Bhagsunag & Waterfall', 'Dharamkot & Triund Base', 'Kotwali Bazaar & Lower Dharamshala'];
    popularAreas = ['McLeodGanj', 'Bhagsunag', 'Dharamkot', 'Kotwali Bazaar', 'Triund Base'];
    topCuisines = ['Tibetan', 'Momos', 'Thukpa', 'Cafe', 'Desserts', 'Bakery', 'Himachali', 'Dham'];
  } else if (selectedCity === 'Leh') {
    regions = ['All Leh', 'Main Bazaar & Fort Road', 'Changspa & Upper Leh', 'Choglamsar & Shey', 'Stok & Hemis Corridor'];
    popularAreas = ['Main Bazaar', 'Changspa', 'Choglamsar', 'Hemis', 'Fort Road'];
    topCuisines = ['Ladakhi', 'Skyu', 'Thukpa', 'Tibetan', 'Momos', 'Cafe', 'North Indian'];
  } else if (selectedCity === 'Gangtok') {
    regions = ['All Gangtok', 'MG Marg Promenade', 'Rumtek & Deorali', 'Namnang & Tashiling', 'Tashi Viewpoint & Enchey'];
    popularAreas = ['MG Marg', 'Deorali', 'Namnang', 'Tashi Viewpoint', 'Rumtek'];
    topCuisines = ['Sikkimese', 'Phagshapa', 'Momos', 'Tibetan', 'Thukpa', 'Cafe', 'Bengali'];
  } else if (selectedCity === 'Nainital') {
    regions = ['All Nainital', 'Mallital & North Lake', 'Tallital & Bus Stand', 'Bhimtal & Naukuchiatal', 'Bhowali & Pangot'];
    popularAreas = ['Mallital', 'Tallital', 'Bhimtal', 'Bhowali', 'Pangot'];
    topCuisines = ['Kumaoni', 'Ras', 'Thali', 'Bakery', 'Desserts', 'Cafe', 'North Indian'];
  } else if (selectedCity === 'Jaisalmer') {
    regions = ['All Jaisalmer', 'Golden Fort & Old City', 'Hanuman Circle & Cantt', 'Sam Sand Dunes & Desert', 'Gadisar Lakefront'];
    popularAreas = ['Golden Fort', 'Hanuman Circle', 'Sam Sand Dunes', 'Gadisar Lake'];
    topCuisines = ['Rajasthani', 'Ker Sangri', 'Dal Baati', 'North Indian', 'Mughlai', 'Tandoor'];
  } else if (selectedCity === 'Bikaner') {
    regions = ['All Bikaner', 'Kote Gate & Old City', 'Junagarh & Museum Road', 'Rani Bazar & Station Area', 'Jayanagar & Vyas Colony'];
    popularAreas = ['Kote Gate', 'Junagarh', 'Rani Bazar', 'Vyas Colony'];
    topCuisines = ['Rajasthani', 'Bhujia', 'Kachori', 'Sweets', 'Rasgulla', 'Ghevar'];
  } else if (selectedCity === 'Ajmer') {
    regions = ['All Ajmer', 'Pushkar Lake & Market', 'Dargah Sharif & Old City', 'Ana Sagar Lakefront', 'Vaishali Nagar Ajmer'];
    popularAreas = ['Pushkar Lake', 'Dargah Sharif', 'Ana Sagar', 'Vaishali Nagar'];
    topCuisines = ['Rajasthani', 'Malpua', 'Rabri', 'Biryani', 'Mughlai', 'Halwa'];
  } else if (selectedCity === 'Gwalior') {
    regions = ['All Gwalior', 'Fort Area & Phoolbagh', 'Maharaj Bada & Sarafa', 'City Center & University', 'Laskar & Morar'];
    popularAreas = ['Fort Area', 'Maharaj Bada', 'City Center', 'Laskar', 'Morar'];
    topCuisines = ['North Indian', 'Bedai', 'Gajak', 'Mughlai', 'Kebabs', 'Biryani'];
  } else if (selectedCity === 'Mysore') {
    regions = ['All Mysore', 'Mysore Palace & Town', 'VV Mohalla & Gokulam', 'Chamundi Hill Corridor', 'Kuvempunagar & Saraswathipuram'];
    popularAreas = ['Mysore Palace Area', 'VV Mohalla', 'Chamundi Hill', 'Kuvempunagar'];
    topCuisines = ['South Indian', 'Mysore Pak', 'Dosa', 'Biryani', 'Non-Veg', 'Kebab'];
  } else if (selectedCity === 'Trivandrum') {
    regions = ['All Trivandrum', 'East Fort & Temple', 'Kovalam Beach Coast', 'Vazhuthacaud & Palayam', 'Technopark Kazhakkoottam'];
    popularAreas = ['East Fort', 'Kovalam Beach', 'Palayam', 'Technopark'];
    topCuisines = ['Kerala', 'Sadya', 'Fish Curry', 'South Indian', 'Appam', 'Seafood'];
  } else if (selectedCity === 'Kozhikode') {
    regions = ['All Kozhikode', 'SM Street & Paragon', 'Beach Road & Pier', 'Mavoor Road & Pottammal', 'Nallalam & Feroke'];
    popularAreas = ['SM Street', 'Beach Road', 'Mavoor Road', 'Feroke'];
    topCuisines = ['Malabar', 'Biryani', 'Seafood', 'Kozhikode Halwa', 'Snacks'];
  } else if (selectedCity === 'Vijayawada') {
    regions = ['All Vijayawada', 'Bandar Road & Governorpet', 'Kanaka Durga & Riverfront', 'Eluru Road & Satyanarayanapuram', 'Autonagar & Benz Circle'];
    popularAreas = ['Bandar Road', 'Kanaka Durga', 'Eluru Road', 'Benz Circle'];
    topCuisines = ['Andhra', 'Gongura', 'Biryani', 'South Indian', 'Tiffins', 'Punugulu'];
  } else if (selectedCity === 'Tirupati') {
    regions = ['All Tirupati', 'Tirumala Hills', 'Town Center & Railway Station', 'Alipiri & Zoo Road', 'Chandragiri & Bypass'];
    popularAreas = ['Tirumala Hills', 'Town Center', 'Alipiri', 'Chandragiri'];
    topCuisines = ['South Indian', 'Andhra Meals', 'Dosa', 'Tirupati Laddu', 'Pulihora'];
  } else if (selectedCity === 'Bhopal') {
    regions = ['All Bhopal', 'Upper Lake Marine Drive', 'New Market & Malviya Nagar', 'MP Nagar IT & Commercial', 'Arera Colony & Shahpura'];
    popularAreas = ['Upper Lake VIP Road', 'New Market', 'MP Nagar', 'Arera Colony'];
    topCuisines = ['Mughlai', 'Bhopali Korma', 'Kebabs', 'Street Food', 'Poha Jalebi'];
  } else if (selectedCity === 'Ujjain') {
    regions = ['All Ujjain', 'Mahakaleshwar & Ram Ghat', 'Freeganj & Station Road', 'Nanakheda & Kothi', 'Kal Bhairav Corridor'];
    popularAreas = ['Mahakaleshwar', 'Freeganj', 'Nanakheda', 'Kal Bhairav'];
    topCuisines = ['Sattvik', 'Prasadam', 'Thali', 'Street Food', 'Sabudana Khichdi', 'Malpua'];
  } else if (selectedCity === 'Rajkot') {
    regions = ['All Rajkot', 'Race Course Road', 'Yagnik Road & Kalawad Road', 'Old City & Dharmendra Road', 'Mavdi & University Road'];
    popularAreas = ['Race Course Road', 'Yagnik Road', 'Dharmendra Road', 'University Road'];
    topCuisines = ['Kathiyawadi', 'Gujarati Thali', 'Oro', 'Street Food', 'Fafda', 'Gola'];
  } else if (selectedCity === 'Ranchi') {
    regions = ['All Ranchi', 'Main Road & FIRALAL', 'Kanke Road & Rock Garden', 'Lalpur & Circular Road', 'Doranda & Hinoo'];
    popularAreas = ['Main Road', 'Kanke Road', 'Lalpur', 'Doranda'];
    topCuisines = ['Jharkhand', 'Dhuska', 'Rugra', 'North Indian', 'Mughlai', 'Chinese'];
  } else if (selectedCity === 'Raipur') {
    regions = ['All Raipur', 'Telibandha Lake & Marine Drive', 'Pandri & Clock Tower', 'VIP Road & Airport Corridor', 'Jaistambh Chowk & Sadar Bazaar'];
    popularAreas = ['Telibandha Lake', 'Pandri', 'VIP Road', 'Sadar Bazaar'];
    topCuisines = ['Chhattisgarhi', 'Chela', 'Fara', 'North Indian', 'Chinese'];
  } else if (selectedCity === 'Siliguri') {
    regions = ['All Siliguri', 'Hill Cart Road & Station', 'Bidhan Market & Sevoke Road', 'Matigara & City Centre', 'Pradhan Nagar & Jalpai'];
    popularAreas = ['Hill Cart Road', 'Bidhan Market', 'Matigara', 'Pradhan Nagar'];
    topCuisines = ['Momos', 'Thukpa', 'Tibetan', 'Bengali', 'Fish Thali', 'North Bengal'];
  } else if (selectedCity === 'Murshidabad') {
    regions = ['All Murshidabad', 'Hazarduari Palace Precinct', 'Berhampore Textile Chowk', 'Cossimbazar Rajbari', 'Lalbagh Market'];
    popularAreas = ['Hazarduari', 'Berhampore', 'Cossimbazar', 'Lalbagh'];
    topCuisines = ['Bengali', 'Biryani', 'Nawabi', 'Sweets', 'Chhana Bora', 'Manohara'];
  } else if (selectedCity === 'Shantiniketan') {
    regions = ['All Shantiniketan', 'Sonajhuri Haat & Khoai', 'Visva-Bharati Campus', 'Bolpur Station Road', 'Ratan Pally'];
    popularAreas = ['Sonajhuri', 'Visva Bharati', 'Bolpur', 'Ratan Pally'];
    topCuisines = ['Bengali', 'Thali', 'Pabda Jhol', 'Sweets', 'Kalo Jam', 'Payesh'];
  } else if (selectedCity === 'Bardhaman') {
    regions = ['All Bardhaman', 'Curzon Gate & Bada Bazaar', 'Rajbati & University Area', 'Tinkonia Bus Stand', 'Khagragarh'];
    popularAreas = ['Curzon Gate', 'Rajbati', 'Tinkonia', 'Khagragarh'];
    topCuisines = ['Bengali', 'Mihidana', 'Sitabhog', 'Kachori', 'Chicken Curry'];
  } else if (selectedCity === 'Digha') {
    regions = ['All Digha', 'Old Digha Sea Beach', 'New Digha Promenade', 'Mandarmani Beach Drive', 'Tajpur Coast'];
    popularAreas = ['Old Digha', 'New Digha', 'Mandarmani', 'Tajpur'];
    topCuisines = ['Seafood', 'Pomfret Fry', 'Crab Curry', 'Bengali', 'Chingri Malaikari'];
  } else if (selectedCity === 'Chandannagar') {
    regions = ['All Chandannagar', 'Chandannagar Strand', 'Serampore Rajbari & Battala', 'French Quarter & Church Road', 'Mankundu'];
    popularAreas = ['Strand', 'Serampore', 'French Quarter', 'Mankundu'];
    topCuisines = ['Bengali', 'Jolbhora Sandesh', 'Fish Fry', 'Bakery', 'Kathi Rolls'];
  } else if (selectedCity === 'Kalimpong') {
    regions = ['All Kalimpong', 'Kalimpong Main Bazaar', 'Teesta Bazaar', 'Lava-Pedong Corridor', 'Delo Hill'];
    popularAreas = ['Main Bazaar', 'Teesta Bazaar', 'Lava', 'Delo'];
    topCuisines = ['Tibetan', 'Momos', 'Thukpa', 'Kalimpong Cheese', 'Bakery'];
  } else if (selectedCity === 'Malda') {
    regions = ['All Malda', 'Rathbari & English Bazar', 'Foara More & Mangalbari', 'Gour Heritage Citadel', 'Adina Park'];
    popularAreas = ['English Bazar', 'Foara More', 'Gour', 'Adina'];
    topCuisines = ['Bengali', 'Fazli Mango', 'Posto Bora', 'Sweets', 'Kansat'];
  } else if (selectedCity === 'Durgapur') {
    regions = ['All Durgapur', 'City Centre Mall Plaza', 'Benachity Market', 'A-Zone & B-Zone Township', 'Junction Mall Corridor'];
    popularAreas = ['City Centre', 'Benachity', 'A-Zone', 'Junction Mall'];
    topCuisines = ['Bengali', 'Fish Curry', 'Mutton Kosha', 'Sweets', 'Rosogolla'];
  } else if (selectedCity === 'Asansol') {
    regions = ['All Asansol', 'GT Road Market', 'Hutton Road & Burnpur', 'Kalyanpur Satellite Town', 'Kanyaapur'];
    popularAreas = ['GT Road', 'Burnpur', 'Kalyanpur', 'Kanyaapur'];
    topCuisines = ['Mughlai', 'Biryani', 'Mutton Korma', 'Bengali', 'Kachori'];
  } else if (selectedCity === 'Bandel') {
    regions = ['All Bandel', 'Bandel Church & Station', 'Chinsurah Clock Tower', 'Tarakeswar Temple Precinct', 'Rishra & Konnagar'];
    popularAreas = ['Bandel Station', 'Chinsurah', 'Tarakeswar', 'Konnagar'];
    topCuisines = ['Bengali', 'Bandel Cheese', 'Fish Jhol', 'Sweets', 'Sandesh'];
  } else if (selectedCity === 'Gaya') {
    regions = ['All Gaya', 'Bodh Gaya Mahabodhi Temple', 'Tower Chowk & GB Road', 'AP Colony', 'Vishnupad Ghat Area'];
    popularAreas = ['Bodh Gaya', 'Tower Chowk', 'AP Colony', 'Vishnupad'];
    topCuisines = ['Bihari', 'Tilkut', 'Anarsa', 'Sattvik', 'Litti Chokha', 'Thali'];
  } else if (selectedCity === 'Muzaffarpur') {
    regions = ['All Muzaffarpur', 'Motijheel & Saraiyaganj', 'Kalambagh Road & Mithanpura', 'Junction Road & Sutapatti', 'Bairia Bus Stand Corridor'];
    popularAreas = ['Motijheel', 'Kalambagh Road', 'Sutapatti', 'Bairia'];
    topCuisines = ['Bihari', 'Litchi', 'Katarni Chura', 'North Indian', 'Fish Curry', 'Kachori'];
  } else if (selectedCity === 'Darbhanga') {
    regions = ['All Darbhanga', 'Tower Chowk & Laheriasarai', 'Darbhanga Raj Palace Ground', 'Donar Chowk', 'Kadirabad'];
    popularAreas = ['Tower Chowk', 'Raj Palace', 'Donar Chowk', 'Kadirabad'];
    topCuisines = ['Mithila', 'Machh Bhat', 'Makhana Kheer', 'Bihari', 'Dahi Chura', 'Khaja'];
  } else if (selectedCity === 'Nalanda') {
    regions = ['All Nalanda', 'Silao Khaja Bazaar', 'Rajgir Kund Area', 'Nalanda Ruins Plaza', 'Bihar Sharif Market'];
    popularAreas = ['Silao', 'Rajgir', 'Nalanda Ruins', 'Bihar Sharif'];
    topCuisines = ['Bihari', 'Silao Khaja', 'Rajgir Rabri', 'Sattvik', 'Litti Chokha'];
  } else if (selectedCity === 'Bhagalpur') {
    regions = ['All Bhagalpur', 'Station Road & Sujaganj', 'Tilkamanjhi & Barari', 'Vikramshila Corridor', 'Nathnagar'];
    popularAreas = ['Station Road', 'Tilkamanjhi', 'Vikramshila', 'Nathnagar'];
    topCuisines = ['Bihari', 'Katarni Rice', 'Pedha', 'North Indian', 'Desi Mutton'];
  } else if (selectedCity === 'Munger') {
    regions = ['All Munger', 'Munger Fort Area & Chowk', 'Jamalpur Corridor', 'Bari Bazaar', 'Station Road'];
    popularAreas = ['Fort Area', 'Jamalpur', 'Bari Bazaar', 'Station Road'];
    topCuisines = ['Bihari', 'Fish Curry', 'Tilkut', 'North Indian', 'Chura Jhal'];
  } else if (selectedCity === 'Ara') {
    regions = ['All Ara', 'Collectorate Road & Nawada', 'Gopaali Chowk', 'Railway Station Market', 'Anaith'];
    popularAreas = ['Collectorate Road', 'Gopaali Chowk', 'Station Market', 'Anaith'];
    topCuisines = ['Bihari', 'Belgrami Sweet', 'Litti Chokha', 'North Indian', 'Desi Mutton'];
  } else if (selectedCity === 'Purnea') {
    regions = ['All Purnea', 'Line Bazaar Medical Hub', 'Bhatta Bazaar', 'Bus Stand Plaza', 'Poly-Technic Chowk'];
    popularAreas = ['Line Bazaar', 'Bhatta Bazaar', 'Bus Stand', 'Polytechnic'];
    topCuisines = ['Bihari', 'Seemanchal Fish', 'Litti Chokha', 'North Indian', 'Desi Chicken'];
  } else if (selectedCity === 'Begusarai') {
    regions = ['All Begusarai', 'Traffic Chowk & Main Market', 'Harrakh Chowk', 'Refinery Township', 'Kapasiya'];
    popularAreas = ['Traffic Chowk', 'Harrakh', 'Refinery', 'Kapasiya'];
    topCuisines = ['Bihari', 'Khaja', 'Litti Chokha', 'North Indian', 'Veg Thali'];
  } else if (selectedCity === 'Chhapra') {
    regions = ['All Chhapra', 'Main Bazaar & Dahiyawan', 'Municipal Chowk', 'Station Road', 'Bhagwan Bazaar'];
    popularAreas = ['Main Bazaar', 'Municipal Chowk', 'Station Road', 'Bhagwan Bazaar'];
    topCuisines = ['Bihari', 'Chhapra Litti', 'Sattu Puri', 'North Indian', 'Mutton Curry'];
  } else if (selectedCity === 'Port Blair') {
    regions = ['All Port Blair', 'Aberdeen Bazaar & Water Sports', 'Cellular Jail Precinct', 'Havelock Island Coast', 'Corbyn\'s Cove & Airport'];
    popularAreas = ['Aberdeen Bazaar', 'Cellular Jail', 'Havelock', 'Corbyn\'s Cove'];
    topCuisines = ['Seafood', 'Lobster', 'Prawn Curry', 'South Indian', 'Coastal', 'Grill'];
  } else if (selectedCity === 'Alleppey') {
    regions = ['All Alleppey', 'Punnamada Lake & Houseboats', 'Alleppey Beach Promenade', 'Marari Beach Coast', 'Kollam Backwaters'];
    popularAreas = ['Punnamada', 'Alleppey Beach', 'Marari Beach', 'Kollam'];
    topCuisines = ['Kerala', 'Duck Curry', 'Karimeen', 'Seafood', 'Toddy Appam', 'Fish Fry'];
  } else if (selectedCity === 'Udupi') {
    regions = ['All Udupi', 'Sri Krishna Temple Precinct', 'Malpe Beach & St Mary\'s', 'Manipal University Town', 'Kaup Beach Lighthouse'];
    popularAreas = ['Sri Krishna Temple', 'Malpe Beach', 'Manipal', 'Kaup'];
    topCuisines = ['South Indian', 'Dosa', 'Goli Baje', 'Desserts', 'Gadbad', 'Ice Cream'];
  } else if (selectedCity === 'Kannur') {
    regions = ['All Kannur', 'Payyambalam Beach Coast', 'Fort St Angelo Precinct', 'Thalassery Malabar Hub', 'Bekal Fort Kasaragod'];
    popularAreas = ['Payyambalam', 'Fort St Angelo', 'Thalassery', 'Kasargod'];
    topCuisines = ['Malabar', 'Biryani', 'Seafood', 'Kannur', 'Chattipathiri', 'Unnakaya'];
  } else if (selectedCity === 'Ooty') {
    regions = ['All Ooty', 'Charring Cross & Botanical Gardens', 'Ooty Lakefront Promenade', 'Coonoor Tea Estates', 'Lovedale & Wellington'];
    popularAreas = ['Charring Cross', 'Ooty Lake', 'Coonoor', 'Lovedale'];
    topCuisines = ['Bakery', 'Chocolates', 'Varkey', 'South Indian', 'Tea', 'Cafe'];
  } else if (selectedCity === 'Kodaikanal') {
    regions = ['All Kodaikanal', 'Kodai Lake Promenade', 'Coaker\'s Walk Precinct', 'Pillar Rocks & Berijam', 'Naidupuram & Upper Lake'];
    popularAreas = ['Kodai Lake', 'Coaker\'s Walk', 'Pillar Rocks', 'Naidupuram'];
    topCuisines = ['Cafe', 'Cheese', 'Chocolates', 'South Indian', 'Tiffins', 'Soups'];
  } else if (selectedCity === 'Munnar') {
    regions = ['All Munnar', 'Munnar Town & Tea Gardens', 'Mattupetty Dam Corridor', 'Thekkady Periyar Sanctuary', 'Marayoor & Devikulam'];
    popularAreas = ['Munnar Town', 'Mattupetty', 'Thekkady', 'Devikulam'];
    topCuisines = ['Kerala', 'Malabar Parota', 'Sadya', 'Seafood', 'River Fish', 'Grill'];
  } else if (selectedCity === 'Mussoorie') {
    regions = ['All Mussoorie', 'Mall Road Promenade', 'Landour Cantt & Bakehouse', 'Kempty Falls Corridor', 'Library Bazaar & Camel Back'];
    popularAreas = ['Mall Road', 'Landour', 'Kempty Falls', 'Library Bazaar'];
    topCuisines = ['Bakery', 'Landour Crepes', 'Cafe', 'Tibetan', 'Momos', 'Thukpa'];
  } else if (selectedCity === 'Kolhapur') {
    regions = ['All Kolhapur', 'Mahalaxmi Temple Precinct', 'Rankala Lake Promenade', 'Rajarampuri & Shahupuri', 'Kadamwadi & Shiroli'];
    popularAreas = ['Mahalaxmi Temple', 'Rankala Lake', 'Rajarampuri', 'Shiroli'];
    topCuisines = ['Maharashtrian', 'Tambda Rassa', 'Misal', 'Mutton Sukka', 'Pandhra Rassa'];
  } else if (selectedCity === 'Aurangabad') {
    regions = ['All Aurangabad', 'Bibi Ka Maqbara Precinct', 'Nirala Bazaar & Kranti Chowk', 'Cidco IT Town', 'Ellora & Daulatabad Corridor'];
    popularAreas = ['Bibi Ka Maqbara', 'Nirala Bazaar', 'Cidco', 'Ellora Corridor'];
    topCuisines = ['Marathwada', 'Naan Qalia', 'Hurda', 'North Indian', 'Shev Bhaji', 'Thali'];
  } else if (selectedCity === 'Cuttack') {
    regions = ['All Cuttack', 'Barabati Fort & Stadium', 'Chandi Mandir Precinct', 'Choudhury Bazaar & Bada Bazaar', 'Link Road & Badambadi'];
    popularAreas = ['Barabati', 'Chandi Mandir', 'Choudhury Bazaar', 'Link Road'];
    topCuisines = ['Odia', 'Dahi Bara', 'Chena Gaja', 'Biryani', 'Cuttack Biryani'];
  } else if (selectedCity === 'Jabalpur') {
    regions = ['All Jabalpur', 'Bhedaghat Marble Rocks', 'Civic Center & Sadar', 'Napier Town & Wright Town', 'Madan Mahal Fort Corridor'];
    popularAreas = ['Bhedaghat', 'Civic Center', 'Napier Town', 'Madan Mahal'];
    topCuisines = ['North Indian', 'Khoya Jalebi', 'Poha', 'Sabudana Vada', 'Mutton Korma'];
  } else if (selectedCity === 'Jammu') {
    regions = ['All Jammu', 'Raghunath Bazaar & City', 'Tawi Riverfront Promenade', 'Gandhi Nagar & Residency Road', 'Katra Vaishno Devi Base'];
    popularAreas = ['Raghunath Bazaar', 'Tawi Riverfront', 'Gandhi Nagar', 'Katra'];
    topCuisines = ['Dogra', 'Kalari Kulcha', 'Rajma Chawal', 'Sattvik', 'Vaishno Thali'];
  } else if (selectedCity === 'Shillong') {
    regions = ['All Shillong', 'Police Bazar Promenade', 'Laitumkhrah & Campus', 'Umiam Lakefront', 'Cherrapunji Sohra Corridor'];
    popularAreas = ['Police Bazar', 'Laitumkhrah', 'Umiam', 'Cherrapunji'];
    topCuisines = ['Khasi', 'Jadoh', 'Pork Sesame', 'Bamboo Shoot', 'North East', 'Cafe'];
  } else if (selectedCity === 'Imphal') {
    regions = ['All Imphal', 'Kangla Fort & Town', 'IMA Keithel Women Market', 'Loktak Lakefront Moirang', 'Palace Compound'];
    popularAreas = ['Kangla Fort', 'IMA Keithel', 'Loktak Lake', 'Palace Compound'];
    topCuisines = ['Manipuri', 'Eromba', 'Singju', 'Fish Curry', 'Local Thali'];
  } else if (selectedCity === 'Aizawl') {
    regions = ['All Aizawl', 'Bara Bazar & Town Center', 'Zarkawt & Chanmari', 'Reiek Peak Corridor', 'Durtlang Hills'];
    popularAreas = ['Bara Bazar', 'Zarkawt', 'Reiek', 'Durtlang'];
    topCuisines = ['Mizo', 'Bai', 'Vawksa Rep', 'Smoked Pork', 'Bamboo Shoot', 'Thali'];
  } else if (selectedCity === 'Kohima') {
    regions = ['All Kohima', 'Naga Heritage Village Kisama', 'Town Center & Kohima War Cemetery', 'Dimapur Hong Kong Market', 'Highland Park'];
    popularAreas = ['Kisama', 'Town Center', 'Dimapur', 'Highland'];
    topCuisines = ['Naga', 'Smoked Pork', 'Axone', 'Raja Mircha', 'Bamboo Shoot', 'Hornbill Feast'];
  } else if (selectedCity === 'Agartala') {
    regions = ['All Agartala', 'Ujjayanta Palace Precinct', 'Heritage Park Chowk', 'Battala & Jagannath Bari', 'College Tilla'];
    popularAreas = ['Ujjayanta', 'Heritage Park', 'Battala', 'College Tilla'];
    topCuisines = ['Tripuri', 'Mui Borok', 'Bamboo Shoot', 'Fish Curry', 'Bengali'];
  } else if (selectedCity === 'Itanagar') {
    regions = ['All Itanagar', 'Ganga Lake Gyakar Sinyi', 'Ita Fort Precinct', 'Naharalagun Station Area', 'Chimpu & Zoo Road'];
    popularAreas = ['Ganga Lake', 'Ita Fort', 'Naharalagun', 'Chimpu'];
    topCuisines = ['Arunachali', 'Lukter', 'Chura Sabji', 'Steamed Momos', 'Pika Pila'];
  } else if (selectedCity === 'Jamshedpur') {
    regions = ['All Jamshedpur', 'Bistupur Heritage Hub', 'Jubilee Park Corridor', 'Sakchi Market Plaza', 'Kadma & Sonari'];
    popularAreas = ['Bistupur', 'Jubilee Park', 'Sakchi', 'Kadma'];
    topCuisines = ['Jharkhand', 'Dhuska', 'Litti Chokha', 'Steel City Bakery', 'Cafe'];
  } else if (selectedCity === 'Dhanbad') {
    regions = ['All Dhanbad', 'Bank More Commercial Hub', 'Hirapur & Saraidhela', 'ISM IIT Campus Area', 'Jharia & Maithon'];
    popularAreas = ['Bank More', 'Hirapur', 'ISM IIT', 'Maithon'];
    topCuisines = ['North Indian', 'Coalfield Kebabs', 'Litti Chokha', 'Sattu Paratha', 'Sweets'];
  } else if (selectedCity === 'Rourkela') {
    regions = ['All Rourkela', 'VIP Road & Civil Township', 'Sector 5 Fast Food Street', 'Panposh & Hanuman Vatika', 'Main Road & Uditnagar'];
    popularAreas = ['VIP Road', 'Sector 5', 'Hanuman Vatika', 'Main Road'];
    topCuisines = ['Odia', 'Chhena Poda', 'Thali', 'South Indian', 'Tiffins', 'Street Food'];
  } else if (selectedCity === 'Solapur') {
    regions = ['All Solapur', 'Siddheshwar Temple Precinct', 'Navi Peth Market', 'Hotgi Road & Murarji Peth', 'Pandharpur Corridor'];
    popularAreas = ['Siddheshwar', 'Navi Peth', 'Hotgi Road', 'Pandharpur'];
    topCuisines = ['Maharashtrian', 'Shenga Chutney', 'Jowar Bhakri', 'Mutton Kheema'];
  } else if (selectedCity === 'Vellore') {
    regions = ['All Vellore', 'Vellore Fort Precinct', 'Ambur Star Biryani Corridor', 'Katpadi & VIT University', 'Golden Temple Sripuram'];
    popularAreas = ['Vellore Fort', 'Ambur', 'Katpadi', 'Golden Temple'];
    topCuisines = ['Biryani', 'Ambur Biryani', 'Non-Veg', 'South Indian', 'Tiffins'];
  } else {
    const cityLabel = selectedCity === 'Delhi' ? 'Delhi NCR' : selectedCity;
    const defaultRegion = `All ${cityLabel}`;
    
    if (rawData && rawData.length > 0) {
      const rawRegions = Array.from(new Set(rawData.map((r) => r.region).filter(Boolean)));
      regions = [defaultRegion, ...rawRegions];
      popularAreas = Array.from(new Set(rawData.map((r) => r.area).filter(Boolean))).slice(0, 12);
      const datasetCuisines = Array.from(new Set(rawData.flatMap((r) => r.cuisines || []).filter(Boolean)));
      topCuisines = Array.from(new Set(['Cafe', ...datasetCuisines, 'North Indian', 'South Indian', 'Chinese', 'Fast Food', 'Desserts', 'Street Food']));
    } else {
      regions = [defaultRegion];
      popularAreas = [];
      topCuisines = ['Cafe', 'North Indian', 'South Indian', 'Chinese', 'Fast Food', 'Desserts', 'Street Food'];
    }
  }

  // Ensure 'Cafe' is ALWAYS present in topCuisines for easy filtering across all 200 cities!
  if (!topCuisines.includes('Cafe')) {
    topCuisines = ['Cafe', ...topCuisines];
  }

  const priceTiers = ['₹', '₹₹', '₹₹₹', '₹₹₹₹'];
  const ratings = [3.5, 4.0, 4.5];

  const featureOptions = [
    { key: 'rooftop', label: 'Rooftop Venue', icon: Sun },
    { key: 'alcohol', label: 'Alcohol & Bar', icon: Wine },
    { key: 'wifi', label: 'Free WiFi', icon: Wifi },
    { key: 'valetparking', label: 'Valet Parking', icon: Car },
    { key: 'homedelivery', label: 'Home Delivery', icon: Truck }
  ];

  return (
    <aside className="w-full bg-[#0d121f]/95 border-r border-slate-800/80 p-4 flex flex-col gap-5 overflow-y-auto max-h-full text-xs">
      
      {/* Header & Reset */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2 text-white font-bold text-sm">
          <Filter className="w-4 h-4 text-amber-400" />
          <span>{selectedCity} Filters</span>
          <span className="text-[10px] font-normal text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
            {totalResults} places
          </span>
        </div>
        <button
          onClick={onResetFilters}
          className="flex items-center gap-1 text-slate-400 hover:text-amber-400 text-[11px] font-medium transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Sort By Dropdown */}
      <div className="space-y-1.5">
        <label className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Sort Venues By</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full bg-slate-900 text-white rounded-lg p-2 border border-slate-700/80 focus:border-amber-500 focus:outline-none font-medium cursor-pointer"
        >
          <option value="rating_desc">Highest Rated (⭐ Rating)</option>
          <option value="cost_asc">Cost: Low to High (₹)</option>
          <option value="cost_desc">Cost: High to Low (₹₹₹₹)</option>
          <option value="name_asc">Name: A to Z</option>
        </select>
      </div>

      {/* Region Selector Tabs */}
      <div className="space-y-2">
        <label className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] flex items-center gap-1">
          <MapPin className="w-3 h-3 text-amber-400" />
          <span>{selectedCity} Region</span>
        </label>
        <div className="flex flex-wrap gap-1.5">
          {regions.map((reg) => (
            <button
              key={reg}
              onClick={() => {
                setSelectedRegion(reg);
                setSelectedArea('');
              }}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
                selectedRegion === reg
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {reg}
            </button>
          ))}
        </div>
      </div>

      {/* Popular Area Hotspots */}
      <div className="space-y-2">
        <label className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] flex items-center gap-1">
          <Flame className="w-3 h-3 text-amber-400" />
          <span>Popular Hotspots</span>
        </label>
        <div className="flex flex-wrap gap-1">
          {popularAreas.map((area) => (
            <button
              key={area}
              onClick={() => setSelectedArea(selectedArea === area ? '' : area)}
              className={`px-2 py-1 rounded-md text-[10px] transition-all border ${
                selectedArea === area
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 font-bold'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border-slate-800'
              }`}
            >
              {area.split(',')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Price Tier Filter */}
      <div className="space-y-2">
        <label className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] flex items-center gap-1">
          <DollarSign className="w-3 h-3 text-amber-400" />
          <span>Price Tier</span>
        </label>
        <div className="grid grid-cols-4 gap-1.5">
          {priceTiers.map((tier) => (
            <button
              key={tier}
              onClick={() => setSelectedPriceTier(selectedPriceTier === tier ? '' : tier)}
              className={`py-1.5 text-center rounded-lg font-bold text-[11px] transition-all border ${
                selectedPriceTier === tier
                  ? 'bg-amber-500 text-black border-amber-400 font-extrabold shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border-slate-800'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div className="space-y-2">
        <label className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] flex items-center gap-1">
          <Star className="w-3 h-3 text-amber-400" />
          <span>Minimum Rating</span>
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {ratings.map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(minRating === r ? 0 : r)}
              className={`py-1.5 text-center rounded-lg font-semibold text-[11px] flex items-center justify-center gap-1 transition-all border ${
                minRating === r
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border-slate-800'
              }`}
            >
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span>{r}+</span>
            </button>
          ))}
        </div>
      </div>

      {/* Cuisines Selector */}
      <div className="space-y-2">
        <label className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] flex items-center gap-1">
          <Utensils className="w-3 h-3 text-amber-400" />
          <span>Cuisines</span>
        </label>
        <div className="flex flex-wrap gap-1.5">
          {topCuisines.map((c) => {
            const isSelected = selectedCuisines.includes(c);
            return (
              <button
                key={c}
                onClick={() => toggleCuisine(c)}
                className={`px-2.5 py-1 rounded-full text-[11px] transition-all border ${
                  isSelected
                    ? 'bg-amber-500 text-black border-amber-400 font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border-slate-800'
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Features & Amenities Checkboxes */}
      <div className="space-y-2">
        <label className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Venue Features</label>
        <div className="space-y-1.5">
          {featureOptions.map(({ key, label, icon: Icon }) => {
            const isChecked = selectedFeatures.includes(key);
            return (
              <label
                key={key}
                onClick={() => toggleFeature(key)}
                className={`flex items-center justify-between p-2 rounded-lg cursor-pointer border transition-all ${
                  isChecked
                    ? 'bg-slate-800/90 border-amber-500/50 text-amber-300'
                    : 'bg-slate-900/60 border-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className={`w-3.5 h-3.5 ${isChecked ? 'text-amber-400' : 'text-slate-500'}`} />
                  <span className="font-medium text-[11px]">{label}</span>
                </div>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => {}}
                  className="accent-amber-500 rounded cursor-pointer"
                />
              </label>
            );
          })}
        </div>
      </div>

    </aside>
  );
}
