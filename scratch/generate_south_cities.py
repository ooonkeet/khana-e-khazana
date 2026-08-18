import json
import os
import random

CITIES_DATA = [
    {
        "id_name": "karaikudi",
        "city": "Karaikudi",
        "region": "Chettinad Heritage Region",
        "lat": 10.0735,
        "lng": 78.7732,
        "landmarks": ["Chettinad Palace", "Kannadhasan Manimandapam", "Ariyakudi", "Heritage Mansion Zone"],
        "dishes": ["Chettinad Pepper Chicken", "Seepu Seedai", "Meen Kuzhambu", "Athangudi Special", "Karaikudi Biryani"],
        "restaurants": [
            ("The Bangala Chettinad", "Senjai, Karaikudi", 4.7, 800, ["Chettinad", "South Indian", "Heritage"]),
            ("Meyyappan Hotel", "Church Road, Karaikudi", 4.5, 400, ["Chettinad", "Biryani", "Non-Veg"]),
            ("Chettinad Mess", "College Road, Karaikudi", 4.4, 300, ["South Indian", "Chettinad", "Thali"]),
            ("Anjappar Chettinad", "Subramaniapuram, Karaikudi", 4.3, 500, ["Chettinad", "Seafood"]),
            ("Kavitha Mess", "Sekkalai Road, Karaikudi", 4.6, 250, ["South Indian", "Fast Food", "Snacks"]),
            ("Visalam Dining", "Chettinad Heritage Zone", 4.8, 1200, ["Fine Dining", "Chettinad", "Luxury"]),
            ("Friends Tea & Tiffin", "New Bus Stand, Karaikudi", 4.2, 150, ["Cafe", "South Indian", "Tea"]),
        ]
    },
    {
        "id_name": "salem",
        "city": "Salem",
        "region": "Salem District",
        "lat": 11.6643,
        "lng": 78.1460,
        "landmarks": ["Yercaud Foothills", "Sugavaneshwarar Temple", "Mettur Road", "Four Roads Market"],
        "dishes": ["Salem Thattu Vadai Set", "Salem Mango Parfait", "Salem RR Mutton Biryani", "Kongu Chicken Fry"],
        "restaurants": [
            ("Salem RR Biryani Unavagam", "Four Roads, Salem", 4.5, 450, ["Biryani", "South Indian", "Non-Veg"]),
            ("Selvi Mess", "Meyyanur, Salem", 4.6, 350, ["Chettinad", "Kongu", "Seafood"]),
            ("Sri Saravana Bhavan", "Junction Main Road, Salem", 4.4, 250, ["South Indian", "Pure Veg", "Tiffin"]),
            ("Mango Grove Restaurant", "Yercaud Road, Salem", 4.3, 600, ["Multi-Cuisine", "Chinese", "North Indian"]),
            ("Thattu Vadai Set Corner", "Five Roads, Salem", 4.7, 100, ["Street Food", "Snacks", "Fast Food"]),
            ("Hotel Tamilnadu Dining", "Near Bus Stand, Salem", 4.1, 300, ["South Indian", "North Indian"]),
            ("Aasife Biryani", "Fairlands, Salem", 4.3, 500, ["Biryani", "Mughlai"])
        ]
    },
    {
        "id_name": "tirunelveli",
        "city": "Tirunelveli",
        "region": "Tamirabharani Valley",
        "lat": 8.7139,
        "lng": 77.7567,
        "landmarks": ["Nellaiappar Temple", "Iruttu Kadai Street", "Tamirabharani River", "Palayamkottai"],
        "dishes": ["Iruttu Kadai Halwa", "Tirunelveli Sodhi", "Ulundhu Kali", "Kootanchoru", "Nellai Mutton Chukka"],
        "restaurants": [
            ("Iruttu Kadai Halwa Stalls", "Town Swamy Sannathi, Tirunelveli", 4.9, 100, ["Desserts", "Sweets", "Street Food"]),
            ("Nellai Saravana Bhava", "Nellaiappar Car Street, Tirunelveli", 4.5, 250, ["Pure Veg", "South Indian", "Tiffin"]),
            ("Janakiram Hotel", "Madurai Road, Tirunelveli", 4.4, 500, ["Non-Veg", "Biryani", "Chettinad"]),
            ("Muniyandi Vilas", "Palayamkottai, Tirunelveli", 4.3, 300, ["South Indian", "Seafood", "Non-Veg"]),
            ("Vannarpettai Tiffin Center", "Vannarpettai, Tirunelveli", 4.2, 150, ["Fast Food", "South Indian"]),
            ("Hotel City Park", "Vannarpettai, Tirunelveli", 4.4, 600, ["Multi-Cuisine", "Chinese", "Tandoor"])
        ]
    },
    {
        "id_name": "thanjavur",
        "city": "Thanjavur",
        "region": "Delta Heritage Region",
        "lat": 10.7870,
        "lng": 79.1378,
        "landmarks": ["Brihadeeswarar Temple", "Thanjavur Royal Palace", "Saraswathi Mahal", "Schwartz Church"],
        "dishes": ["Tanjore Maratha Thali", "Ashoka Halwa", "Thanjavur Degree Coffee", "Paruppu Urundai Kuzhambu"],
        "restaurants": [
            ("Santhiya Restaurant", "South Rampart, Thanjavur", 4.5, 350, ["South Indian", "Maratha Thali", "Pure Veg"]),
            ("Hotel Tamil Nadu Royal", "Grand Anicut Road, Thanjavur", 4.3, 500, ["Multi-Cuisine", "Non-Veg"]),
            ("Bombay Halwa House", "Old Bus Stand, Thanjavur", 4.6, 200, ["Desserts", "Sweets", "Snacks"]),
            ("Degree Coffee Haven", "Trichy Road, Thanjavur", 4.8, 120, ["Beverages", "Cafe", "South Indian"]),
            ("Sri Sangeetha Veg", "Medical College Road, Thanjavur", 4.4, 300, ["South Indian", "Tiffin", "Pure Veg"]),
            ("Vasantha Bhavan", "East Main Street, Thanjavur", 4.2, 250, ["Fast Food", "South Indian"])
        ]
    },
    {
        "id_name": "kanyakumari",
        "city": "Kanyakumari",
        "region": "Coastal Nanjil Nadu",
        "lat": 8.0883,
        "lng": 77.5385,
        "landmarks": ["Vivekananda Rock", "Thiruvalluvar Statue", "Sunset View Point", "Kanyakumari Temple"],
        "dishes": ["Nanjil Nadu Fish Curry", "Banana Leaf Feast", "Coastal Crab Roast", "Kanyakumari Prawn Fry"],
        "restaurants": [
            ("Sea View Restaurant", "East Car Street, Kanyakumari", 4.6, 600, ["Seafood", "South Indian", "Coastal"]),
            ("Hotel Saravana", "Main Road, Kanyakumari", 4.4, 300, ["Pure Veg", "South Indian", "Thali"]),
            ("Sunset Cliff Cafe", "Sunset Beach Promenade, Kanyakumari", 4.5, 450, ["Cafe", "Continental", "Beverages"]),
            ("Oceanic Fish Land", "Near Lighthouse, Kanyakumari", 4.7, 400, ["Seafood", "Non-Veg", "Kerala"]),
            ("Land's End Kitchen", "Beach Road, Kanyakumari", 4.2, 350, ["Multi-Cuisine", "Chinese"])
        ]
    },
    {
        "id_name": "erode",
        "city": "Erode",
        "region": "Kongu Belt",
        "lat": 11.3410,
        "lng": 77.7172,
        "landmarks": ["Brough Road Market", "Periyar Park", "Thindal Murugan Temple", "Cauvery River Bank"],
        "dishes": ["Pallipalayam Chicken", "Santhakai", "Erode Kuchi Roti", "Kongu Style Mutton Chukka"],
        "restaurants": [
            ("Pallipalayam Chicken House", "Brough Road, Erode", 4.7, 400, ["Kongu", "Non-Veg", "Chettinad"]),
            ("Sri Sangeetha Veg", "Perundurai Road, Erode", 4.5, 250, ["Pure Veg", "South Indian", "Tiffin"]),
            ("Erode Parotta Corner", "Near Bus Stand, Erode", 4.4, 200, ["Fast Food", "South Indian"]),
            ("Hotel Le Jardin", "Mettur Road, Erode", 4.3, 700, ["Multi-Cuisine", "North Indian", "Chinese"]),
            ("Kongu Nadu Mess", "Thindal, Erode", 4.6, 300, ["Kongu", "Thali", "Non-Veg"])
        ]
    },
    {
        "id_name": "rameswaram",
        "city": "Rameswaram",
        "region": "Pamban Island",
        "lat": 9.2876,
        "lng": 79.3129,
        "landmarks": ["Ramanathaswamy Temple", "Dhanushkodi Beach", "Pamban Bridge", "APJ Abdul Kalam Memorial"],
        "dishes": ["Rameswaram Crab Curry", "Temple Veg Prasadam", "Grilled Sea Fish", "Squid Sukka"],
        "restaurants": [
            ("Gujarat Bhavan Pure Veg", "West Car Street, Rameswaram", 4.6, 250, ["Pure Veg", "Gujarati", "Thali"]),
            ("Sea Shell Seafood Restaurant", "Dhanushkodi Road, Rameswaram", 4.7, 500, ["Seafood", "Coastal", "Chettinad"]),
            ("Ahar Restaurant", "Near Temple North Gate, Rameswaram", 4.3, 300, ["South Indian", "North Indian"]),
            ("Pamban Breeze Cafe", "Pamban Bridge Viewpoint, Rameswaram", 4.5, 200, ["Cafe", "Snacks", "Beverages"]),
            ("Hotel Royal Park Dining", "Ramnad Highway, Rameswaram", 4.4, 600, ["Multi-Cuisine", "Biryani"])
        ]
    },
    {
        "id_name": "thrissur",
        "city": "Thrissur",
        "region": "Central Kerala",
        "lat": 10.5276,
        "lng": 76.2144,
        "landmarks": ["Vadakkunnathan Temple", "Swaraj Round", "Bible Tower", "Sakthan Thampuran Palace"],
        "dishes": ["Thrissur Sadhya", "Porotta & Beef Roast", "Vellayappam with Stew", "Fish Peera", "Thrissur Halwa"],
        "restaurants": [
            ("Ming Palace & Malabar Hotel", "Swaraj Round, Thrissur", 4.6, 500, ["Kerala", "Biryani", "Chinese"]),
            ("Akshaya Pure Veg", "MG Road, Thrissur", 4.5, 300, ["South Indian", "Pure Veg", "Sadhya"]),
            ("Cactus Cafe & Lounge", "East Fort, Thrissur", 4.4, 400, ["Cafe", "Continental", "Desserts"]),
            ("Hotel Mapash", "Near Railway Station, Thrissur", 4.3, 350, ["Non-Veg", "Seafood", "Kerala"]),
            ("Porotta & Beef Corner", "Round West, Thrissur", 4.8, 200, ["Street Food", "Kerala", "Fast Food"])
        ]
    },
    {
        "id_name": "varkala",
        "city": "Varkala",
        "region": "Coastal South Kerala",
        "lat": 8.7379,
        "lng": 76.7163,
        "landmarks": ["Varkala North Cliff", "Janardhanaswamy Temple", "Black Sand Beach", "Helipad Cliff"],
        "dishes": ["Ocean Seafood Grills", "Banana Pancake", "Kerala Fish Curry", "Coconut Smoothie", "Vegan Buddha Bowls"],
        "restaurants": [
            ("Clafouti Restaurant & Bakery", "North Cliff, Varkala", 4.7, 600, ["Seafood", "Continental", "Bakery"]),
            ("Abhiba Organic Cafe", "Helipad Cliff, Varkala", 4.8, 450, ["Vegan", "Healthy", "Cafe"]),
            ("Darjeeling Cafe Varkala", "North Cliff Beach, Varkala", 4.6, 500, ["Multi-Cuisine", "Italian", "Seafood"]),
            ("God's Own Country Kitchen", "Janardhanaswamy Temple Road, Varkala", 4.4, 300, ["Kerala", "Thali", "Seafood"]),
            ("Sunset Grill & Brew", "South Cliff, Varkala", 4.5, 700, ["Bar", "Grill", "Seafood"])
        ]
    },
    {
        "id_name": "wayanad",
        "city": "Wayanad",
        "region": "High Range Hills",
        "lat": 11.6050,
        "lng": 76.0830,
        "landmarks": ["Chembra Peak Base", "Edakkal Caves", "Kalpetta Town", "Banasura Sagar Dam"],
        "dishes": ["Wayanad Bamboo Rice", "Kattu Naadan Chicken Curry", "Puttu & Kadala", "Plantation Coffee", "Mulayari Payasam"],
        "restaurants": [
            ("1980's A Nostalgic Restaurant", "Kalpetta, Wayanad", 4.8, 400, ["Kerala", "Naadan", "Thali"]),
            ("Wilton Restaurant", "Lakkidi, Wayanad", 4.5, 500, ["Multi-Cuisine", "Chinese", "North Indian"]),
            ("Udupi Pure Veg", "Main Road, Kalpetta", 4.4, 250, ["South Indian", "Pure Veg"]),
            ("ClayHut Village Restaurant", "Vythiri, Wayanad", 4.7, 600, ["Heritage", "Kerala", "Seafood"]),
            ("Coffee County Cafe", "Meppadi, Wayanad", 4.6, 300, ["Cafe", "Beverages", "Snacks"])
        ]
    },
    {
        "id_name": "palakkad",
        "city": "Palakkad",
        "region": "Palakkad Gap Belt",
        "lat": 10.7867,
        "lng": 76.6548,
        "landmarks": ["Palakkad Fort", "Ramassery Village", "Kalpathy Heritage", "Malampuzha Gardens"],
        "dishes": ["Ramassery Flat Idli", "Palakkad Iyer Sadya", "Kerala Parotta with Mutton", "Elaneer Payasam"],
        "restaurants": [
            ("Ramassery Idli Center", "Ramassery, Palakkad", 4.9, 120, ["South Indian", "Street Food", "Tiffin"]),
            ("Nalanda Restaurant", "GB Road, Palakkad", 4.5, 350, ["Kerala", "South Indian", "North Indian"]),
            ("Kalpathy Heritage Mess", "Kalpathy Village, Palakkad", 4.7, 200, ["Pure Veg", "Iyer Sadya", "Traditional"]),
            ("KPM Tripenta Dining", "Stadium Bypass Road, Palakkad", 4.4, 600, ["Multi-Cuisine", "Chinese", "Bar"]),
            ("Noorjahan Fort Restaurant", "Near Tipu's Fort, Palakkad", 4.3, 300, ["Biryani", "Non-Veg", "Kerala"])
        ]
    },
    {
        "id_name": "kollam",
        "city": "Kollam",
        "region": "Ashtamudi Lake Basin",
        "lat": 8.8932,
        "lng": 76.6141,
        "landmarks": ["Ashtamudi Backwaters", "Thangassery Lighthouse", "Kollam Beach", "Chinnakada Clock Tower"],
        "dishes": ["Kollam Fish Curry", "Kappa & Meen Curry", "Quilon Fried Prawns", "Cashew Halwa"],
        "restaurants": [
            ("Ramees Restaurant", "Chinnakada, Kollam", 4.6, 450, ["Kerala", "Biryani", "Seafood"]),
            ("Fayaz Hotel Seafood", "Beach Road, Kollam", 4.7, 350, ["Seafood", "Non-Veg", "Fast Food"]),
            ("Hotel Raviz Ashtamudi Dining", "Thevally, Kollam", 4.8, 1200, ["Fine Dining", "Luxury", "Multi-Cuisine"]),
            ("Sri Suprabhatham Veg", "Main Road, Kollam", 4.3, 200, ["Pure Veg", "South Indian"]),
            ("Cashew House Cafe", "High School Junction, Kollam", 4.5, 250, ["Desserts", "Cafe", "Snacks"])
        ]
    },
    {
        "id_name": "davangere",
        "city": "Davangere",
        "region": "Central Karnataka",
        "lat": 14.4673,
        "lng": 75.9242,
        "landmarks": ["PB Road Food Street", "Bapuji District", "Glass House Park", "Durgambika Temple"],
        "dishes": ["Davangere Benne Dosa", "Mirchi Bajji", "Kara Bath", "Spicy Chutney", "Nargis Mandakki"],
        "restaurants": [
            ("Sri Guru Kottureshwara Benne Dosa", "PB Road, Davangere", 4.9, 150, ["South Indian", "Benne Dosa", "Street Food"]),
            ("Ganesh Benne Dosa Hotel", "Church Road, Davangere", 4.7, 150, ["South Indian", "Dosa", "Snacks"]),
            ("Hotel Saptagiri", "PJ Extension, Davangere", 4.4, 400, ["Multi-Cuisine", "North Indian", "Chinese"]),
            ("Mandakki & Mirchi Corner", "Market Road, Davangere", 4.6, 100, ["Street Food", "Fast Food"]),
            ("Bapuji Alumni Cafe", "MCC B Block, Davangere", 4.3, 250, ["Cafe", "Pizza", "Beverages"])
        ]
    },
    {
        "id_name": "coorg",
        "city": "Coorg",
        "region": "Kodagu Hills",
        "lat": 12.4244,
        "lng": 75.7382,
        "landmarks": ["Madikeri Fort", "Raja's Seat", "Abbey Falls Zone", "Coffee Plantation Belt"],
        "dishes": ["Kodava Pandi Curry", "Akki Oti", "Kadambuttu", "Bamboo Shoot Curry", "Fresh Estate Coffee"],
        "restaurants": [
            ("Coorg Cuisine", "Stuart Hill, Madikeri, Coorg", 4.8, 500, ["Kodava", "Non-Veg", "Local"]),
            ("Raintree Restaurant", "Kohinoor Road, Madikeri, Coorg", 4.6, 600, ["Multi-Cuisine", "North Indian", "Heritage"]),
            ("East End Hotel", "General Thimmaiah Road, Madikeri", 4.4, 350, ["South Indian", "Pandi Curry", "Biryani"]),
            ("Coffee Blossom Cafe", "Chikkapet, Madikeri", 4.7, 250, ["Cafe", "Coffee", "Desserts"]),
            ("Udupi Garden Pure Veg", "Mysore Road, Madikeri", 4.3, 250, ["Pure Veg", "South Indian"])
        ]
    },
    {
        "id_name": "hubli",
        "city": "Hubli",
        "region": "North Karnataka Twin Cities",
        "lat": 15.3647,
        "lng": 75.1240,
        "landmarks": ["Unkal Lake Promenade", "Chennamma Circle", "Dharwad Peda Line", "Glass House Hubli"],
        "dishes": ["Dharwad Peda", "Jolada Rotti Oota", "Girmit Snack", "Yennegai", "Shenga Chutney"],
        "restaurants": [
            ("Basaveshwar Khanavali", "Koppikar Road, Hubli", 4.8, 200, ["North Karnataka", "Jolada Rotti", "Pure Veg"]),
            ("Line Bazaar Dharwad Peda House", "Line Bazaar, Dharwad", 4.9, 150, ["Sweets", "Desserts"]),
            ("Gokul Veg Family Restaurant", "Gokul Road, Hubli", 4.4, 350, ["South Indian", "North Indian"]),
            ("Niyaz Hotel Biryani", "Station Road, Hubli", 4.5, 450, ["Biryani", "Mughlai", "Non-Veg"]),
            ("Unkal Lake View Lounge", "Unkal, Hubli", 4.3, 500, ["Multi-Cuisine", "Chinese", "Bar"])
        ]
    },
    {
        "id_name": "hampi",
        "city": "Hampi",
        "region": "Vijayanagara Heritage Zone",
        "lat": 15.3350,
        "lng": 76.4600,
        "landmarks": ["Virupaksha Temple", "Hampi Bazaar", "Vittala Temple", "Hippie Island Viewpoint"],
        "dishes": ["Israeli Shakshuka", "South Indian Thali", "Fresh Mango Lassi", "Wood-Fired Pizza", "Hampi Herbal Tea"],
        "restaurants": [
            ("Mango Tree Restaurant", "Near Virupaksha Temple, Hampi", 4.7, 350, ["Multi-Cuisine", "Israeli", "Indian"]),
            ("Laughing Buddha Cafe", "Hampi Bazaar, Hampi", 4.6, 400, ["Cafe", "Continental", "Pizza"]),
            ("Taste of Hampi Veg", "Main Road, Hampi", 4.4, 200, ["South Indian", "Thali", "Pure Veg"]),
            ("Gouthami Guest House Cafe", "Sanapur Reservoir Road, Hampi", 4.5, 300, ["Cafe", "Bakery", "Beverages"]),
            ("Heritage Stone Dining", "Hospet Road, Hampi", 4.3, 500, ["Multi-Cuisine", "Chinese"])
        ]
    },
    {
        "id_name": "chikmagalur",
        "city": "Chikmagalur",
        "region": "Malnad Western Ghats",
        "lat": 13.3161,
        "lng": 75.7720,
        "landmarks": ["Mullayanagiri Base", "Coffee Museum", "MG Road Market", "Baba Budangiri Road"],
        "dishes": ["Malnad Chicken Curry", "Akki Rotti", "Midigayi Pickle", "Fresh Filter Coffee", "Bamboo Shoot Fry"],
        "restaurants": [
            ("Town Canteen Benne Dosa", "MG Road, Chikmagalur", 4.8, 180, ["South Indian", "Tiffin", "Coffee"]),
            ("Planters Court Dining", "Indira Gandhi Road, Chikmagalur", 4.5, 450, ["Malnad", "Multi-Cuisine", "Non-Veg"]),
            ("World of Coffee Experience", "Kadur Bypass, Chikmagalur", 4.7, 300, ["Cafe", "Coffee", "Bakery"]),
            ("Vishnu Delicacy Pure Veg", "KM Road, Chikmagalur", 4.4, 300, ["Pure Veg", "South Indian"]),
            ("Siri Nature Roost Dining", "Mullayanagiri Road, Chikmagalur", 4.6, 900, ["Fine Dining", "Luxury"])
        ]
    },
    {
        "id_name": "warangal",
        "city": "Warangal",
        "region": "Kakatiya Heritage District",
        "lat": 17.9689,
        "lng": 79.5941,
        "landmarks": ["Warangal Fort Gate", "Thousand Pillar Temple", "Bhadrakali Lake", "NIT Warangal"],
        "dishes": ["Sarva Pindi", "Telangana Mutton Curry", "Sakinalu", "Telangana Thali", "Natu Kodi Pulusu"],
        "restaurants": [
            ("Kakatiya Mess", "Kazipet Road, Warangal", 4.7, 300, ["Telangana", "Thali", "Non-Veg"]),
            ("Subhari Family Restaurant", "Hanamkonda, Warangal", 4.5, 450, ["Biryani", "Telangana", "Chinese"]),
            ("Sri Kanya Pure Veg", "Naimnagar, Warangal", 4.4, 250, ["South Indian", "Pure Veg"]),
            ("NIT Student Adda Cafe", "NIT Campus Area, Warangal", 4.3, 150, ["Cafe", "Fast Food", "Beverages"]),
            ("Bhadrakali Grand Hotel", "Station Road, Warangal", 4.2, 500, ["Multi-Cuisine", "Mughlai"])
        ]
    },
    {
        "id_name": "karimnagar",
        "city": "Karimnagar",
        "region": "North Telangana Belt",
        "lat": 18.4386,
        "lng": 79.1288,
        "landmarks": ["Elgandal Fort", "Lower Manair Dam", "Tower Circle", "Collectorate District"],
        "dishes": ["Telangana Spicy Natukodi", "Kudumulu", "Telangana Biryani", "Gongura Royyalu"],
        "restaurants": [
            ("Ruchulu Telangana Kitchen", "Tower Circle, Karimnagar", 4.6, 350, ["Telangana", "Non-Veg", "Biryani"]),
            ("Sri Venkateshwara Tiffin", "Collectorate Road, Karimnagar", 4.5, 180, ["South Indian", "Pure Veg"]),
            ("Surabhi Grand Dining", "Mukarampura, Karimnagar", 4.3, 500, ["Multi-Cuisine", "Chinese", "North Indian"]),
            ("Manair Lake Side Cafe", "Lower Manair Dam Road, Karimnagar", 4.4, 300, ["Cafe", "Snacks", "Beverages"]),
            ("Royal Spice Family Restaurant", "Kothirampur, Karimnagar", 4.2, 400, ["Biryani", "Mughlai"])
        ]
    },
    {
        "id_name": "guntur",
        "city": "Guntur",
        "region": "Andhra Chili Belt",
        "lat": 16.3067,
        "lng": 80.4365,
        "landmarks": ["Chili Market Yard", "Jinnah Tower Circle", "Nagarjuna University", "Brodipet"],
        "dishes": ["Guntur Mirchi Bajji", "Fiery Guntur Chicken", "Gongura Mutton", "Royyala Iguru", "Ulava Charu"],
        "restaurants": [
            ("Spice Junction Guntur", "Brodipet, Guntur", 4.7, 450, ["Andhra", "Fiery", "Non-Veg"]),
            ("Brodipet Mirchi Bajji Stalls", "Brodipet 4th Line, Guntur", 4.9, 100, ["Street Food", "Snacks"]),
            ("Sri Kanya Andhra Meals", "Arundelpet, Guntur", 4.6, 300, ["Andhra Thali", "Biryani", "Seafood"]),
            ("Subbayya Gari Hotel Branch", "Guntur Main Road", 4.8, 350, ["Traditional Andhra", "Pure Veg", "Thali"]),
            ("Viceroy Family Restaurant", "Lakshmipuram, Guntur", 4.3, 600, ["Multi-Cuisine", "Chinese", "North Indian"])
        ]
    },
    {
        "id_name": "rajahmundry",
        "city": "Rajahmundry",
        "region": "Godavari Cultural Belt",
        "lat": 16.9891,
        "lng": 81.7835,
        "landmarks": ["Godavari Arch Bridge", "Pushkar Ghat", "Kotipalli Circle", "Danavaipeta"],
        "dishes": ["Godavari Fish Pulusu", "Rajahmundry Rose Milk", "Godavari Prawn Fry", "Pootharekulu", "Banana Leaf Thali"],
        "restaurants": [
            ("Rajahmundry Rose Milk House", "Kotipalli Bus Stand, Rajahmundry", 4.9, 80, ["Desserts", "Beverages", "Legendary"]),
            ("Godavari Ruchulu Seafood", "Pushkar Ghat Road, Rajahmundry", 4.7, 400, ["Seafood", "Andhra", "Fish Pulusu"]),
            ("Sri Saravana Bhavan", "Danavaipeta, Rajahmundry", 4.4, 250, ["Pure Veg", "South Indian"]),
            ("River Bay Resort Restaurant", "Godavari River Road, Rajahmundry", 4.6, 700, ["Fine Dining", "Multi-Cuisine"]),
            ("Kaka Mess Non-Veg", "Main Bazaar, Rajahmundry", 4.5, 300, ["Andhra", "Biryani", "Mutton"])
        ]
    },
    {
        "id_name": "nellore",
        "city": "Nellore",
        "region": "South Coastal Andhra",
        "lat": 14.4426,
        "lng": 79.9865,
        "landmarks": ["Penna River Bridge", "Mypadu Beach Road", "Trunk Road", "Ranganathaswamy Temple"],
        "dishes": ["Nellore Chepala Pulusu", "Nellore Dosa", "Malai Khaja", "Gongura Chicken Fry", "Rayalaseema Mutton"],
        "restaurants": [
            ("Murali Krishna Chepala Pulusu", "Trunk Road, Nellore", 4.8, 350, ["Andhra", "Fish Curry", "Legendary"]),
            ("Komala Vilas Veg", "Near Bus Stand, Nellore", 4.5, 200, ["Pure Veg", "South Indian", "Tiffin"]),
            ("Nellore Malai Khaja House", "Chinabazaar, Nellore", 4.9, 120, ["Sweets", "Desserts"]),
            ("Hotel Swarna Grand", "Dargamitta, Nellore", 4.4, 500, ["Multi-Cuisine", "Biryani"]),
            ("Mypadu Beach Grill", "Mypadu Beach Road, Nellore", 4.6, 400, ["Seafood", "Grill", "Coastal"])
        ]
    }
]

output_dir = r"c:\Users\Ankit\Desktop\khana-e-khazana\src\data"
base_id = 200000

for city_info in CITIES_DATA:
    city_name = city_info["city"]
    file_name = f"{city_info['id_name']}_restaurants.json"
    file_path = os.path.join(output_dir, file_name)
    
    restaurants_list = []
    for name, address, rating, cost, cuisines in city_info["restaurants"]:
        base_id += 1
        
        lat_offset = random.uniform(-0.02, 0.02)
        lng_offset = random.uniform(-0.02, 0.02)
        
        tier = "₹" if cost < 250 else ("₹₹" if cost < 500 else ("₹₹₹" if cost < 900 else "₹₹₹₹"))
        
        d1 = random.choice(city_info["dishes"])
        d2 = random.choice(city_info["dishes"])
        reviews = [
            f"Outstanding experience! The {d1} and {d2} were absolute highlights.",
            f"Authentic taste of {city_name}. Great service and warm atmosphere.",
            f"Must-visit food landmark in {city_name}. Loved the spices and presentation."
        ]
        
        item = {
            "id": base_id,
            "name": name,
            "latitude": round(city_info["lat"] + lat_offset, 6),
            "longitude": round(city_info["lng"] + lng_offset, 6),
            "address": address,
            "area": address.split(",")[-1].strip(),
            "city": city_name,
            "region": city_info["region"],
            "cost": cost,
            "price_tier": tier,
            "rating": rating,
            "cuisines": cuisines,
            "phones": [f"0{random.randint(40,99)} {random.randint(100000,999999)}"],
            "payments": ["Cash", "Cards accepted", "UPI accepted"],
            "reviews": reviews
        }
        restaurants_list.append(item)
    
    with open(file_path, "w", encoding="utf-8") as f:
        json.dump(restaurants_list, f, indent=2, ensure_ascii=False)
        
    print(f"Generated {file_name} with {len(restaurants_list)} entries.")

print("All 22 South Indian city datasets generated successfully!")
