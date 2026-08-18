import json
import os
import random

CITIES_19 = [
    {
        "id_name": "roorkee",
        "city": "Roorkee",
        "region": "Uttarakhand IIT Gateway",
        "lat": 29.8543,
        "lng": 77.8880,
        "landmarks": ["IIT Roorkee Main Building", "Solani Aqueduct", "Civil Lines Roorkee", "Roorkee Cantonment"],
        "dishes": ["Roorkee Highway Parathas", "IIT Campus Kebabs", "Aloo Puri", "Gulab Jamun", "Chole Bhature"],
        "restaurants": [
            ("IIT Campus Food Street", "IIT Campus Road, Roorkee", 4.8, 150, ["Student Snacks", "Fast Food", "Chinese"]),
            ("Solani Aqueduct Highway Dhaba", "Delhi Highway, Roorkee", 4.7, 300, ["Punjabi", "Parathas"]),
            ("Civil Lines Sweets & Chat", "Civil Lines, Roorkee", 4.6, 120, ["Sweets", "Aloo Puri"]),
            ("Hotel Center Point Dining", "Station Road, Roorkee", 4.4, 450, ["Multi-Cuisine", "Chinese"]),
            ("Roorkee Kulfi & Shake Corner", "Main Bazaar, Roorkee", 4.5, 90, ["Desserts", "Beverages"])
        ]
    },
    {
        "id_name": "solan",
        "city": "Solan",
        "region": "Himachal Mushroom Capital",
        "lat": 30.9084,
        "lng": 77.0999,
        "landmarks": ["Shoolini Mata Temple", "Mushroom Research Center", "Solan Mall Road", "Mohan Shakti Heritage Park"],
        "dishes": ["Mushroom Delicacies", "Himachali Bun Samosa", "Chana Madra", "Siddu", "Hot Soup"],
        "restaurants": [
            ("Mushroom City Restaurant", "Mall Road, Solan", 4.8, 300, ["Mushroom Special", "Himachali"]),
            ("Shoolini Mata Pure Veg Dhaba", "Temple Square, Solan", 4.7, 180, ["Himachali Dham", "Pure Veg"]),
            ("Solan Bun Samosa Corner", "Heritage Bazaar, Solan", 4.9, 80, ["Bun Samosa", "Legendary"]),
            ("Mohan Park View Cafe", "Chambaghat, Solan", 4.5, 400, ["Cafe", "Continental"]),
            ("Pine Retreat Family Dining", "Bypass Road, Solan", 4.4, 450, ["Multi-Cuisine", "Chinese"])
        ]
    },
    {
        "id_name": "mandi",
        "city": "Mandi",
        "region": "Himachal Choti Kashi",
        "lat": 31.7087,
        "lng": 76.9319,
        "landmarks": ["Bhutnath Temple", "Rewalsar Sacred Lake Base", "Victoria Suspension Bridge", "Sunken Garden"],
        "dishes": ["Mandi Sepu Badi Dham", "Himachali Siddu", "Kachori", "Chana Madra", "Mittha"],
        "restaurants": [
            ("Mandi Sepu Badi Dham House", "Sunken Garden, Mandi", 4.9, 150, ["Mandi Dham", "Legendary"]),
            ("Bhutnath Temple Bhojanalaya", "Temple Square, Mandi", 4.7, 120, ["Pure Veg", "Himachali"]),
            ("Victoria Bridge Cafe", "Beas Bank, Mandi", 4.6, 250, ["Cafe", "Fast Food"]),
            ("Rewalsar Lake View Dining", "Rewalsar Road, Mandi", 4.4, 300, ["North Indian", "Tibetan"]),
            ("Hotel Raj Mahal Dining", "Main Bazaar, Mandi", 4.5, 450, ["Multi-Cuisine", "Chinese"])
        ]
    },
    {
        "id_name": "dalhousie",
        "city": "Dalhousie",
        "region": "Himachal Colonial Hill Crown",
        "lat": 32.5387,
        "lng": 75.9710,
        "landmarks": ["Khajjiar Mini Switzerland", "Subhash Chowk", "Gandhi Chowk Mall Road", "Panchpula Waterfalls"],
        "dishes": ["Khajjiar Siddu & Soup", "Dalhousie Plum Cake", "Himachali Dham", "Hot Chocolate", "Tandoori Snacks"],
        "restaurants": [
            ("Khajjiar Pine View Cafe", "Khajjiar Meadow, Dalhousie", 4.8, 350, ["Himachali", "Cafe", "Snacks"]),
            ("Gandhi Chowk Heritage Bakery", "Mall Road, Dalhousie", 4.7, 200, ["Bakery", "Plum Cake"]),
            ("Subhash Chowk Pure Veg Dhaba", "Subhash Chowk, Dalhousie", 4.6, 250, ["North Indian", "Pure Veg"]),
            ("Panchpula Waterfall Retreat", "Panchpula, Dalhousie", 4.4, 300, ["Fast Food", "Maggi Cafe"]),
            ("Grand View Hotel Dining", "Near Bus Stand, Dalhousie", 4.5, 600, ["Fine Dining", "Multi-Cuisine"])
        ]
    },
    {
        "id_name": "pathankot",
        "city": "Pathankot",
        "region": "Punjab Gateway Junction",
        "lat": 32.2643,
        "lng": 75.6421,
        "landmarks": ["Nurpur Fort Base", "Mukteshwar Temple", "Ranjit Sagar Dam Base", "Main Market Pathankot"],
        "dishes": ["Pathankot Highway Parathas", "Amritsari Kulcha", "Butter Chicken", "Lassi", "Dal Makhani"],
        "restaurants": [
            ("Pathankot Paratha Junction", "NH44 Highway, Pathankot", 4.8, 200, ["Parathas", "Punjabi Dhaba"]),
            ("Amritsari Kulcha Land", "Station Road, Pathankot", 4.7, 150, ["Kulcha", "Street Food"]),
            ("Mukteshwar Heritage Dining", "Main Bazaar, Pathankot", 4.5, 300, ["North Indian", "Pure Veg"]),
            ("Hotel Venice Dining", "Dalhousie Road, Pathankot", 4.4, 500, ["Multi-Cuisine", "Chinese"]),
            ("Pathankot Lassi Corner", "Chowk Bazaar, Pathankot", 4.6, 80, ["Lassi", "Desserts"])
        ]
    },
    {
        "id_name": "mehsana",
        "city": "Mehsana",
        "region": "North Gujarat Heartland",
        "lat": 23.5880,
        "lng": 72.3693,
        "landmarks": ["Modhera Sun Temple Base", "Dudhsagar Dairy Plant", "Toran Water Park", "Mehsana Highway"],
        "dishes": ["Mehsani Milk Sweets", "Gujarati Thali", "Fafda Jalebi", "Khaman Dhokla", "Bataka Vada"],
        "restaurants": [
            ("Dudhsagar Dairy Outlet & Cafe", "Dairy Road, Mehsana", 4.9, 120, ["Dairy Sweets", "Ice Cream"]),
            ("Modhera Sun Temple Bhojanalaya", "Modhera Road, Mehsana", 4.7, 180, ["Gujarati Thali", "Pure Veg"]),
            ("Mehsana Fafda Jalebi Corner", "Station Road, Mehsana", 4.8, 90, ["Fafda", "Jalebi"]),
            ("Hotel Sahyog Highway Dining", "State Highway, Mehsana", 4.4, 350, ["Kathiyawadi", "Punjabi"]),
            ("Radhe Sweets & Snacks", "Toran Market, Mehsana", 4.5, 150, ["Sweets", "Dhokla"])
        ]
    },
    {
        "id_name": "patan",
        "city": "Patan",
        "region": "North Gujarat Heritage Seat",
        "lat": 23.8493,
        "lng": 72.1266,
        "landmarks": ["Rani Ki Vav UNESCO Heritage", "Patola Weaving House", "Sahastralinga Talav", "Patan Fort Base"],
        "dishes": ["Patan Devda Sweet", "Patole Kathiyawadi Thali", "Khaman", "Khakhra", "Bataka Vada"],
        "restaurants": [
            ("Patan Devda Sweet Mart", "Heritage Bazaar, Patan", 4.9, 100, ["Devda Sweet", "Legendary"]),
            ("Rani Ki Vav Pure Veg Dining", "Rani Ki Vav Promenade, Patan", 4.7, 180, ["Gujarati Thali", "Pure Veg"]),
            ("Patola Heritage Kitchen", "Station Road, Patan", 4.6, 250, ["Kathiyawadi", "North Indian"]),
            ("Sahastralinga Lake Cafe", "Talav Road, Patan", 4.4, 150, ["Snacks", "Tea"]),
            ("Hotel Resting Point Dining", "Highway Road, Patan", 4.3, 350, ["Multi-Cuisine", "Chinese"])
        ]
    },
    {
        "id_name": "satna",
        "city": "Satna",
        "region": "MP Sacred Chitrakoot Realm",
        "lat": 24.6005,
        "lng": 80.8322,
        "landmarks": ["Chitrakoot Ghats Gateway", "Maihar Sharada Devi Temple", "Bharhut Stupa Ruins", "Civil Lines Satna"],
        "dishes": ["Bundelkhandi Thali", "Satna Samosa Jalebi", "Chitrakoot Rabdi", "Dal Baati", "Khoya Sweets"],
        "restaurants": [
            ("Maihar Devi Pure Veg Bhojanalaya", "Maihar Road, Satna", 4.8, 150, ["Pure Veg", "Bundelkhandi"]),
            ("Chitrakoot Ghats Sweets & Rabdi", "Chitrakoot Highway, Satna", 4.7, 120, ["Rabdi", "Sweets"]),
            ("Satna Samosa Junction", "Civil Lines, Satna", 4.8, 80, ["Samosa", "Street Food"]),
            ("Hotel Park International", "Station Road, Satna", 4.4, 450, ["Multi-Cuisine", "Chinese"]),
            ("Bharhut Dhaba & Sweets", "National Highway, Satna", 4.3, 300, ["Punjabi", "North Indian"])
        ]
    },
    {
        "id_name": "godhra",
        "city": "Godhra",
        "region": "Central Gujarat Gateway",
        "lat": 22.7780,
        "lng": 73.6144,
        "landmarks": ["Kanelav Lake Promenade", "Panchmahal Collectorate", "Pavagadh Base", "Station Road Godhra"],
        "dishes": ["Desi Guj Thali", "Godhra Fafda Jalebi", "Sev Mamra", "Pav Bhaji", "Khaman Dhokla"],
        "restaurants": [
            ("Godhra Guj Thali House", "Station Road, Godhra", 4.7, 150, ["Gujarati Thali", "Pure Veg"]),
            ("Kanelav Lake View Cafe", "Lake Promenade, Godhra", 4.5, 180, ["Cafe", "Fast Food"]),
            ("Panchmahal Sweets & Fafda", "Main Bazaar, Godhra", 4.6, 90, ["Fafda", "Jalebi"]),
            ("Hotel Land Mark Dining", "Bypass Road, Godhra", 4.4, 350, ["Multi-Cuisine", "Chinese"]),
            ("Godhra Pav Bhaji Center", "Chowk Bazaar, Godhra", 4.5, 100, ["Pav Bhaji", "Street Food"])
        ]
    },
    {
        "id_name": "seoni",
        "city": "Seoni",
        "region": "MP Pench Mowgli Realm",
        "lat": 22.0850,
        "lng": 79.5440,
        "landmarks": ["Pench National Park Safari Gate", "Mowgli Land Monument", "Athanor Lake", "Main Market Seoni"],
        "dishes": ["Pench Safari Mutton Curry", "MP Tribal Thali", "Bhutta Kees", "Sabudana Khichdi", "Jowar Roti"],
        "restaurants": [
            ("Pench Safari Mowgli Kitchen", "Pench Safari Gate, Seoni", 4.8, 500, ["Tribal Thali", "Jungle Special"]),
            ("Mowgli Land Family Dhaba", "Nagpur Highway, Seoni", 4.6, 300, ["Multi-Cuisine", "Punjabi"]),
            ("Seoni Sweets & Snacks", "Station Road, Seoni", 4.5, 100, ["Sweets", "Samosa"]),
            ("Hotel Raj Palace Dining", "Main Market, Seoni", 4.3, 350, ["North Indian", "Chinese"]),
            ("Athanor Lake Cafe", "Lake Promenade, Seoni", 4.4, 150, ["Fast Food", "Tea"])
        ]
    },
    {
        "id_name": "tirupur",
        "city": "Tirupur",
        "region": "Tamil Nadu Knitwear Capital",
        "lat": 11.1085,
        "lng": 77.3411,
        "landmarks": ["Avinashi Temple", "Tirupur Textile Park", "Noyyal Riverfront", "Kumaran Road"],
        "dishes": ["Kongunadu Chicken Curry", "Arisi Paruppu Sadam", "Tirupur Biryani", "Kottu Parotta", "Jigarthanda"],
        "restaurants": [
            ("Kongunadu Kitchen", "Kumaran Road, Tirupur", 4.8, 250, ["Kongunadu", "Arisi Paruppu"]),
            ("Tirupur Biryani House", "Avinashi Road, Tirupur", 4.7, 300, ["Biryani", "Non-Veg"]),
            ("Avinashi Temple Veg Canteen", "Temple Square, Tirupur", 4.5, 120, ["South Indian", "Pure Veg"]),
            ("Hotel Poppys Tower Dining", "Pushpa Theatre Junction, Tirupur", 4.4, 500, ["Multi-Cuisine", "Chinese"]),
            ("Noyyal River Snacks", "Bridge Road, Tirupur", 4.3, 100, ["Kottu Parotta", "Street Food"])
        ]
    },
    {
        "id_name": "tuticorin",
        "city": "Tuticorin",
        "region": "Tamil Nadu Pearl City Port",
        "lat": 8.7642,
        "lng": 78.1348,
        "landmarks": ["Our Lady of Snows Basilica", "Tuticorin Port Trust", "Roche Park Beach", "VE Road Market"],
        "dishes": ["Famous Thoothukudi Macaroons", "Pearl City Fish Curry", "Kottu Parotta", "Mutton Chukka", "Crab Fry"],
        "restaurants": [
            ("Gnanam Sweets Thoothukudi Macaroons", "VE Road, Tuticorin", 4.9, 150, ["Macaroons", "Sweets", "Legendary"]),
            ("Pearl City Seafood Shack", "Roche Park Beach, Tuticorin", 4.8, 350, ["Seafood", "Fish Curry"]),
            ("Basilica Pure Veg Dining", "Church Road, Tuticorin", 4.5, 150, ["South Indian", "Pure Veg"]),
            ("Hotel Sathya Park Dining", "Palayamkottai Road, Tuticorin", 4.4, 450, ["Multi-Cuisine", "Chinese"]),
            ("Tuticorin Parotta Corner", "Old Bus Stand, Tuticorin", 4.6, 120, ["Parotta", "Mutton Chukka"])
        ]
    },
    {
        "id_name": "hassan",
        "city": "Hassan",
        "region": "Karnataka Hoysala Heritage",
        "lat": 13.0033,
        "lng": 76.1004,
        "landmarks": ["Belur Chennakeshava Temple Base", "Halebidu Hoysaleswara Base", "Hassanamba Temple", "BM Road"],
        "dishes": ["Malnad Veg Thali", "Ragi Mudde with Chicken Curry", "Akki Roti", "Hassan Benne Dosa", "Filter Coffee"],
        "restaurants": [
            ("Hoysala Heritage Dining", "Belur Road, Hassan", 4.8, 300, ["Malnad Thali", "Hoysala"]),
            ("Hassanamba Pure Veg Canteen", "Temple Square, Hassan", 4.6, 120, ["Benne Dosa", "Pure Veg"]),
            ("Malnad Kitchen Ragi Mudde", "BM Road, Hassan", 4.7, 200, ["Ragi Mudde", "Local"]),
            ("Hotel Suvarna Palace Dining", "Bus Stand Road, Hassan", 4.4, 400, ["Multi-Cuisine", "Chinese"]),
            ("Belur Gate Filter Coffee Stall", "Belur Crossing, Hassan", 4.5, 80, ["Coffee", "Tiffins"])
        ]
    },
    {
        "id_name": "tumkur",
        "city": "Tumkur",
        "region": "Karnataka Coconut & Industrial Hub",
        "lat": 13.3379,
        "lng": 77.1173,
        "landmarks": ["Siddaganga Mutt", "Devarayanadurga Hills", "Shivagange Base", "BH Road Tumkur"],
        "dishes": ["World Famous Tumkur Thatte Idli", "Button Vada", "Shenga Chutney", "Filter Coffee", "Akki Roti"],
        "restaurants": [
            ("Famous Tumkur Thatte Idli House", "BH Road, Tumkur", 4.9, 80, ["Thatte Idli", "Vada", "Legendary"]),
            ("Siddaganga Pure Veg Prasadam", "Mutt Road, Tumkur", 4.8, 60, ["Pure Veg", "Sacred"]),
            ("Devarayanadurga Hill Cafe", "Hill Base Road, Tumkur", 4.5, 180, ["Cafe", "Snacks"]),
            ("Hotel Sridevi Dining", "Ashoka Road, Tumkur", 4.4, 350, ["Multi-Cuisine", "South Indian"]),
            ("Tumkur Shenga Chutney Tiffins", "Town Hall Circle, Tumkur", 4.6, 100, ["Tiffins", "Coffee"])
        ]
    },
    {
        "id_name": "nagapattinam",
        "city": "Nagapattinam",
        "region": "Tamil Nadu Coastal Delta Seat",
        "lat": 10.7672,
        "lng": 79.8449,
        "landmarks": ["Velankanni Church Base", "Nagore Dargah Base", "Nagapattinam Beach", "Chola Port Monument"],
        "dishes": ["Nagapattinam Coastal Meen Kozhambu", "Delta Fish Curry", "Kottu Parotta", "Seafood Thali", "Halwa"],
        "restaurants": [
            ("Nagapattinam Coastal Fish Curry", "Beach Road, Nagapattinam", 4.8, 300, ["Seafood", "Meen Kozhambu"]),
            ("Velankanni Pilgrims Dining", "Church Road, Nagapattinam", 4.6, 200, ["South Indian", "Multi-Cuisine"]),
            ("Nagore Dargah Halwa Mart", "Dargah Street, Nagapattinam", 4.7, 100, ["Sweets", "Halwa"]),
            ("Hotel Sea Gate Dining", "Main Road, Nagapattinam", 4.4, 400, ["Multi-Cuisine", "Chinese"]),
            ("Delta Parotta Corner", "Bus Stand Area, Nagapattinam", 4.5, 120, ["Parotta", "Kottu"])
        ]
    },
    {
        "id_name": "berhampur",
        "city": "Berhampur",
        "region": "Odisha Silk City",
        "lat": 19.3150,
        "lng": 84.7941,
        "landmarks": ["Gopalpur Beach Base", "Tara Tarini Temple Base", "Silk Market Berhampur", "Girija Square"],
        "dishes": ["Famous Berhampur Puri & Ghuguni", "Berhampur Mango Pickle", "Papad Fry", "Chhena Gaja", "Fish Curry"],
        "restaurants": [
            ("Famous Berhampur Puri Ghuguni", "Girija Square, Berhampur", 4.9, 80, ["Puri Ghuguni", "Street Food", "Legendary"]),
            ("Gopalpur Beach Seafood Shack", "Gopalpur Promenade, Berhampur", 4.8, 350, ["Seafood", "Fish Curry"]),
            ("Berhampur Pickle & Sweets Mart", "Silk Market, Berhampur", 4.7, 120, ["Pickles", "Chhena Gaja"]),
            ("Tara Tarini Pure Veg Dining", "Temple Road, Berhampur", 4.5, 150, ["Odia Thali", "Pure Veg"]),
            ("Hotel Moti Dining", "Station Road, Berhampur", 4.4, 450, ["Multi-Cuisine", "Chinese"])
        ]
    },
    {
        "id_name": "kharagpur",
        "city": "Kharagpur",
        "region": "West Bengal IIT Railway Seat",
        "lat": 22.3460,
        "lng": 87.2320,
        "landmarks": ["IIT Kharagpur Main Gate", "Kharagpur Railway Junction Platform", "Hijli Detention Camp Memorial", "Gole Bazaar"],
        "dishes": ["Kharagpur Railway Station Cutlet", "IIT Campus Momos", "Bengali Fish Thali", "Rosogolla", "Kathi Rolls"],
        "restaurants": [
            ("IIT Campus Tech Market Cafe", "IIT Campus, Kharagpur", 4.8, 150, ["Student Snacks", "Momos", "Rolls"]),
            ("Kharagpur Railway Junction Cutlet", "Platform 1 Area, Kharagpur", 4.7, 90, ["Railway Cutlet", "Street Food"]),
            ("Gole Bazaar Bengali Sweets", "Gole Bazaar, Kharagpur", 4.6, 120, ["Rosogolla", "Sweets"]),
            ("Midnapore Kitchen & Thali", "Station Road, Kharagpur", 4.5, 250, ["Bengali Thali", "Fish Curry"]),
            ("Hotel Great India Dining", "Malancha Road, Kharagpur", 4.4, 400, ["Multi-Cuisine", "Chinese"])
        ]
    },
    {
        "id_name": "dibrugarh",
        "city": "Dibrugarh",
        "region": "Upper Assam Tea & Oil Hub",
        "lat": 27.4728,
        "lng": 94.9120,
        "landmarks": ["Brahmaputra Bogibeel Bridge", "Dibrugarh Tea Estates", "Jalan Outdoor Stadium", "Chowkidinghee"],
        "dishes": ["Brahmaputra Fish Curry (Borali)", "Assamese Duck Roast", "Bamboo Shoot Pork", "Assam Black Tea", "Pitha"],
        "restaurants": [
            ("Bogibeel Riverfront Kitchen", "Bogibeel Bridge Base, Dibrugarh", 4.8, 350, ["Assamese", "Fish Curry"]),
            ("Dibrugarh Tea Estate Club", "Jalan Tea Estate, Dibrugarh", 4.7, 500, ["Heritage", "Tea Cafe"]),
            ("Chowkidinghee Street Food Market", "Chowkidinghee, Dibrugarh", 4.6, 120, ["Momos", "Rolls", "Pitha"]),
            ("Hotel Tsewang Dining", "HS Road, Dibrugarh", 4.4, 450, ["Multi-Cuisine", "Chinese"]),
            ("Assam Pure Sweets Mart", "Main Market, Dibrugarh", 4.5, 100, ["Sweets", "Bakery"])
        ]
    },
    {
        "id_name": "tezpur",
        "city": "Tezpur",
        "region": "Assam Cultural Seat",
        "lat": 26.6338,
        "lng": 92.8000,
        "landmarks": ["Agnigarh Hill Park", "Kolia Bhomora Setu", "Cole Park Lake", "Tezpur Central Market"],
        "dishes": ["Assamese Duck Roast with Joha Rice", "Local Pitika", "Tezpur Pitha & Laru", "Fish Tenga", "Assam Tea"],
        "restaurants": [
            ("Agnigarh View Heritage Dining", "Agnigarh Hill Road, Tezpur", 4.8, 350, ["Assamese Thali", "Duck Roast"]),
            ("Kolia Bhomora Riverfront Cafe", "Bhomora Bridge Base, Tezpur", 4.6, 200, ["Cafe", "Fish Tenga"]),
            ("Cole Park Lake Side Snacks", "Cole Park, Tezpur", 4.5, 120, ["Snacks", "Tea", "Pitha"]),
            ("Hotel KRC Palace Dining", "Main Road, Tezpur", 4.4, 500, ["Multi-Cuisine", "Chinese"]),
            ("Tezpur Sweets Corner", "Central Market, Tezpur", 4.7, 100, ["Sweets", "Desserts"])
        ]
    }
]

output_dir = r"c:\Users\Ankit\Desktop\khana-e-khazana\src\data"
base_id = 600000

for city_info in CITIES_19:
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
            f"Must-visit food landmark in {city_name}. Loved the presentation and spices."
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
            "phones": [f"0{random.randint(50,99)} {random.randint(100000,999999)}"],
            "payments": ["Cash", "Cards accepted", "UPI accepted"],
            "reviews": reviews
        }
        restaurants_list.append(item)
    
    with open(file_path, "w", encoding="utf-8") as f:
        json.dump(restaurants_list, f, indent=2, ensure_ascii=False)
        
    print(f"Generated {file_name} with {len(restaurants_list)} entries.")

print("All 19 missing city datasets generated successfully!")
