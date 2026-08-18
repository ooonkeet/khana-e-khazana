import json
import os
import random

WEST_CITIES = [
    {
        "id_name": "bhavnagar",
        "city": "Bhavnagar",
        "region": "Gohilwad Kathiyawad",
        "lat": 21.7645,
        "lng": 72.1519,
        "landmarks": ["Takhteshwar Temple", "Gaurishankar Lake", "Barton Library", "Victoria Park"],
        "dishes": ["Bhavnagari Gathiya", "Sev Mamra", "Kathiyawadi Thali", "Bataka Vada", "Bhavnagar Peda"],
        "restaurants": [
            ("Bhavnagari Gathiya House", "Mangalsinhji Road, Bhavnagar", 4.9, 120, ["Street Food", "Gathiya", "Snacks"]),
            ("Jay Jalaram Kathiyawadi", "Waghawadi Road, Bhavnagar", 4.7, 300, ["Kathiyawadi", "Pure Veg", "Thali"]),
            ("Shreeji Dining Hall", "Kalanala, Bhavnagar", 4.5, 250, ["Gujarati Thali", "South Indian"]),
            ("Saffron Restaurant", "Vidhynagar, Bhavnagar", 4.4, 500, ["Multi-Cuisine", "Chinese", "North Indian"]),
            ("Gaurishankar Lake View Cafe", "Borse Talav, Bhavnagar", 4.3, 350, ["Cafe", "Beverages", "Fast Food"])
        ]
    },
    {
        "id_name": "jamnagar",
        "city": "Jamnagar",
        "region": "Saurashtra Coast",
        "lat": 22.4707,
        "lng": 70.0577,
        "landmarks": ["Lakhota Lake Palace", "Bala Hanuman Temple", "Darbar Gadh", "Khijadiya Bird Sanctuary"],
        "dishes": ["Jamnagari Dry Fruit Kachori", "Gathiya", "Kathiyawadi Undhiyu", "Kachori Chutney", "Rabdi"],
        "restaurants": [
            ("H.B. Kachoriwala", "Darbar Gadh, Jamnagar", 4.9, 100, ["Kachori", "Sweets", "Legendary"]),
            ("Lakhota Lake Food Court", "Lakhota Lake Promenade, Jamnagar", 4.6, 200, ["Street Food", "Fast Food"]),
            ("Swati Gujarati Thali", "Summair Club Road, Jamnagar", 4.5, 300, ["Gujarati Thali", "Pure Veg"]),
            ("Hotel President Dining", "Indira Marg, Jamnagar", 4.4, 550, ["Multi-Cuisine", "North Indian"]),
            ("Bharat Gathiya House", "Bedi Gate, Jamnagar", 4.7, 150, ["Street Food", "Snacks"])
        ]
    },
    {
        "id_name": "gandhinagar",
        "city": "Gandhinagar",
        "region": "Capital Region",
        "lat": 23.2156,
        "lng": 72.6369,
        "landmarks": ["Akshardham Temple", "Indroda Nature Park", "Sarita Udyan", "Infocity IT Hub"],
        "dishes": ["Capital Guj Thali", "Akshardham Prasadam", "Fafda Jalebi", "Khaman Dhokla", "Cheese Butter Masala"],
        "restaurants": [
            ("Premvati Food Court", "Akshardham Temple, Gandhinagar", 4.8, 200, ["Pure Veg", "Prasadam", "South Indian"]),
            ("Infocity Food Bazaar", "Infocity Sector 0, Gandhinagar", 4.6, 300, ["Multi-Cuisine", "Fast Food", "Chinese"]),
            ("Purohit Thali", "Sector 11, Gandhinagar", 4.5, 250, ["Gujarati Thali", "Punjabi"]),
            ("The Grand Bhagwati", "Sarkhej-Gandhinagar Highway", 4.7, 800, ["Fine Dining", "Buffet", "Luxury"]),
            ("Sector 21 Khau Gali", "Sector 21 Market, Gandhinagar", 4.4, 150, ["Street Food", "Chaats"])
        ]
    },
    {
        "id_name": "bhuj",
        "city": "Bhuj",
        "region": "Kutch Heritage District",
        "lat": 23.2420,
        "lng": 69.6669,
        "landmarks": ["Aina Mahal", "Prag Mahal", "Hamirsar Lake", "Bhujiyo Hill Fort"],
        "dishes": ["Original Kutchi Dabeli", "Kutchi Craft Thali", "Gulab Pak", "Ringan No Oro", "Mesub Sweet"],
        "restaurants": [
            ("Mandvi Dabeli Center", "Hamirsar Lake Road, Bhuj", 4.9, 80, ["Dabeli", "Street Food", "Legendary"]),
            ("Khavda Sweet House", "Main Bazaar, Bhuj", 4.8, 150, ["Sweets", "Gulab Pak", "Desserts"]),
            ("Green Hotel Dining", "Shroff Bazaar, Bhuj", 4.5, 250, ["Kutchi Thali", "Gujarati"]),
            ("Prince Hotel Restaurant", "Station Road, Bhuj", 4.4, 450, ["Multi-Cuisine", "Punjabi", "North Indian"]),
            ("Heritage Kutch Kitchen", "Near Aina Mahal, Bhuj", 4.6, 350, ["Local", "Kutchi", "Veg"])
        ]
    },
    {
        "id_name": "anand",
        "city": "Anand",
        "region": "Milk Capital Charotar",
        "lat": 22.5645,
        "lng": 72.9289,
        "landmarks": ["Amul Chocolate Plant", "Amul Dairy Museum", "V.V. Nagar University", "Ganesh Crossing"],
        "dishes": ["Amul Butter Cheese Dosa", "Cheese Butter Masala", "Charotar Thali", "Amul Ice Cream Sundae"],
        "restaurants": [
            ("Amul Food Plaza", "Amul Dairy Road, Anand", 4.8, 250, ["Fast Food", "Ice Cream", "Dairy"]),
            ("V.V. Nagar Student Adda", "Vallabh Vidyanagar, Anand", 4.6, 180, ["Cafe", "Pizza", "Street Food"]),
            ("Purohit Thali House", "Station Road, Anand", 4.4, 250, ["Gujarati Thali", "Pure Veg"]),
            ("Bhaikaka Flavors", "Near Town Hall, Anand", 4.3, 400, ["Multi-Cuisine", "Chinese"]),
            ("Charotar Mess", "Ganesh Chokdi, Anand", 4.5, 200, ["Local", "Thali"])
        ]
    },
    {
        "id_name": "vapi",
        "city": "Vapi",
        "region": "South Gujarat Coastal Border",
        "lat": 20.3893,
        "lng": 72.9106,
        "landmarks": ["Daman Devka Beach Road", "GIDC Garden", "Silvassa Border", "Daman Ganga River"],
        "dishes": ["Coastal Parsi Fish Curry", "Guxta Grill", "Chicken Farcha", "Daman Seafood Platter"],
        "restaurants": [
            ("Daman Sunba Beach Shack", "Devka Beach Road, Daman/Vapi", 4.7, 600, ["Seafood", "Bar", "Coastal"]),
            ("Parsi Dhaba", "NH48 Highway, Vapi", 4.6, 450, ["Parsi", "Non-Veg", "Gujarati"]),
            ("Hotel Apex Dining", "Char Rasta, Vapi", 4.4, 350, ["Multi-Cuisine", "North Indian"]),
            ("Vapi Khau Gali", "Koparli Road, Vapi", 4.3, 150, ["Street Food", "Chinese"]),
            ("Garden City Restaurant", "GIDC Phase 1, Vapi", 4.2, 300, ["Pure Veg", "South Indian"])
        ]
    },
    {
        "id_name": "ratnagiri",
        "city": "Ratnagiri",
        "region": "Konkan Coast",
        "lat": 16.9902,
        "lng": 73.3120,
        "landmarks": ["Ratnadurg Fort", "Mandavi Beach", "Thiba Palace", "Ganpatipule Temple Highway"],
        "dishes": ["Alphonso Mango Amras", "Malvani Fish Thali", "Ukdiche Modak", "Solkadhi", "Surmai Fry"],
        "restaurants": [
            ("Hotel Drive Inn Malvani", "Mumbai-Goa Highway, Ratnagiri", 4.8, 450, ["Malvani", "Seafood", "Konkani"]),
            ("Aram Hotel Fish Land", "Near Bus Stand, Ratnagiri", 4.6, 350, ["Seafood", "Fish Thali", "Local"]),
            ("Konkan Swad", "Mandavi Beach Promenade, Ratnagiri", 4.7, 400, ["Coastal", "Solkadhi", "Surmai"]),
            ("Thiba Palace Cafe", "Thiba Point, Ratnagiri", 4.4, 200, ["Cafe", "Beverages", "Mango Amras"]),
            ("Ganpati Pure Veg", "Main Market, Ratnagiri", 4.3, 220, ["South Indian", "Maharashtrian Thali"])
        ]
    },
    {
        "id_name": "alibaug",
        "city": "Alibaug",
        "region": "North Konkan Coast",
        "lat": 18.6414,
        "lng": 72.8722,
        "landmarks": ["Kolaba Fort", "Varsoli Beach", "Nagaon Beach", "Mandwa Jetty"],
        "dishes": ["Alibaug Fish Thali", "Coconut Crab Curry", "Popti (Earthen Pot Roast)", "Solkadhi", "Surmai Rava Fry"],
        "restaurants": [
            ("Sanman Restaurant", "Israel Mohalla, Alibaug", 4.8, 500, ["Konkani", "Seafood", "Legendary"]),
            ("Bohemian Sea Beach Cafe", "Varsoli Beach, Alibaug", 4.7, 650, ["Cafe", "Continental", "Seafood"]),
            ("Hotel Aparanta", "Nagaon Beach Road, Alibaug", 4.5, 400, ["Fish Thali", "Coastal"]),
            ("Boardwalk by Flamboyante", "Mandwa Jetty, Alibaug", 4.6, 1200, ["Luxury", "Seafood", "Fine Dining"]),
            ("Fulora Veg Dining", "Alibaug Circle", 4.3, 250, ["Pure Veg", "Thali"])
        ]
    },
    {
        "id_name": "mahabaleshwar",
        "city": "Mahabaleshwar",
        "region": "Sahyadri Hill Station",
        "lat": 17.9257,
        "lng": 73.6583,
        "landmarks": ["Venna Lake", "Arthur Seat", "Mapro Garden", "Elphinstone Point"],
        "dishes": ["Fresh Strawberry & Cream", "Mapro Woodfired Pizza", "Hot Corn Patties", "Chana Masala", "Choco Fudge"],
        "restaurants": [
            ("Mapro Garden & Bakery", "Panchgani Road, Mahabaleshwar", 4.9, 500, ["Bakery", "Pizza", "Strawberry Desserts"]),
            ("Venna Lake Food Stalls", "Venna Lake Promenade, Mahabaleshwar", 4.6, 200, ["Street Food", "Corn Patties", "Kebabs"]),
            ("Grapevine Restaurant", "Main Market, Mahabaleshwar", 4.5, 600, ["Continental", "Parsi", "Seafood"]),
            ("Bagicha Corner", "Panchgani Road, Mahabaleshwar", 4.7, 300, ["Strawberry Cream", "Fast Food", "Juices"]),
            ("Hotel Fountain Dining", "Opposite Koyna Valley, Mahabaleshwar", 4.4, 450, ["Multi-Cuisine", "Pure Veg"])
        ]
    },
    {
        "id_name": "nanded",
        "city": "Nanded",
        "region": "Marathwada Holy Seat",
        "lat": 19.1383,
        "lng": 77.3210,
        "landmarks": ["Hazur Sahib Gurudwara", "Godavari River Bank", "Kaleshwar Temple", "Nanded Fort"],
        "dishes": ["Marathwada Spicy Mutton Sukka", "Hazur Sahib Langar", "Naan Lia", "Shev Bhaji", "Jowar Bhakri"],
        "restaurants": [
            ("Hazur Sahib Langar Hall", "Gurudwara Complex, Nanded", 4.9, 50, ["Langar", "Pure Veg", "Blessed"]),
            ("Marathwada Non-Veg Mess", "Vazirabad, Nanded", 4.6, 300, ["Marathwada", "Mutton Sukka", "Non-Veg"]),
            ("Hotel Punjab Hotel", "Station Road, Nanded", 4.4, 350, ["Punjabi", "North Indian"]),
            ("Godavari Riverside Cafe", "River Promenade, Nanded", 4.3, 200, ["Cafe", "Snacks"]),
            ("Shree Krishna Pure Veg", "Shreenagar, Nanded", 4.2, 220, ["South Indian", "Maharashtrian"])
        ]
    },
    {
        "id_name": "amravati",
        "city": "Amravati",
        "region": "Vidarbha Heart",
        "lat": 20.9374,
        "lng": 77.7796,
        "landmarks": ["Ambadevi Temple", "Chhatri Talao Lake", "Melghat Tiger Gateway", "Rajkamal Square"],
        "dishes": ["Varhadi Chicken Rassa", "Zunka Bhakri", "Vidarbha Gupchup", "Tarri Poha", "Rabdi Kulfi"],
        "restaurants": [
            ("Varhadi Thali House", "Rajkamal Square, Amravati", 4.7, 300, ["Vidarbha", "Varhadi", "Non-Veg"]),
            ("Ambadevi Temple Food Street", "Ambadevi Temple Road, Amravati", 4.6, 120, ["Street Food", "Tarri Poha", "Gupchup"]),
            ("Gupchup Center", "Jaistambh Chowk, Amravati", 4.8, 100, ["Panipuri", "Street Food"]),
            ("Hotel Grand Mehfil", "Camp Area, Amravati", 4.4, 550, ["Multi-Cuisine", "Chinese", "Bar"]),
            ("Shri Kanhiya Sweets", "Badnera Road, Amravati", 4.5, 200, ["Sweets", "Rabdi", "Fast Food"])
        ]
    },
    {
        "id_name": "latur",
        "city": "Latur",
        "region": "Marathwada District",
        "lat": 18.4088,
        "lng": 76.5604,
        "landmarks": ["Siddheshwar Ratneshwar Temple", "Ausa Fort Base", "Ganj Golai Market", "Wadwal Nagnath"],
        "dishes": ["Latur Kandi Peda", "Marathwada Spicy Shev Bhaji", "Mutton Saoji", "Jowar Bhakri", "Pithla"],
        "restaurants": [
            ("Latur Kandi Peda House", "Ganj Golai, Latur", 4.9, 150, ["Sweets", "Kandi Peda", "Legendary"]),
            ("Hotel City Pride Dining", "Main Road, Latur", 4.4, 400, ["Multi-Cuisine", "North Indian"]),
            ("Saoji & Marathwada Kitchen", "Ausa Road, Latur", 4.6, 300, ["Saoji", "Non-Veg", "Spicy"]),
            ("Ganj Golai Chaat Market", "Ganj Golai, Latur", 4.5, 100, ["Street Food", "Chaats"]),
            ("Rajendra Pure Veg", "Ambajogai Road, Latur", 4.3, 250, ["Thali", "South Indian"])
        ]
    },
    {
        "id_name": "kota",
        "city": "Kota",
        "region": "Hadoti Region",
        "lat": 25.2138,
        "lng": 75.8648,
        "landmarks": ["Chambal Riverfront", "Seven Wonders Park", "Kota Garh Palace", "Kotah Club District"],
        "dishes": ["Famous Kota Hing Kachori", "Kota Stone Dal Baati", "Gatta Curry", "Rabdi Ghevar", "Mirchi Vada"],
        "restaurants": [
            ("Suwalal Hing Kachori Center", "Rampura Bazaar, Kota", 4.9, 80, ["Kachori", "Street Food", "Legendary"]),
            ("Chambal Riverfront Floating Cafe", "Chambal Riverfront, Kota", 4.7, 400, ["Cafe", "Continental", "Beverages"]),
            ("Amar Punjabi Dhaba", "Aerodrome Circle, Kota", 4.5, 300, ["Punjabi", "Dal Baati", "North Indian"]),
            ("Seven Wonders Food Park", "Kotri Road, Kota", 4.6, 250, ["Fast Food", "Chinese", "Pizza"]),
            ("Jain Mess & Thali", "Talwandi Coaching Area, Kota", 4.4, 150, ["Thali", "Pure Veg", "Student Favorite"])
        ]
    },
    {
        "id_name": "mountabu",
        "city": "Mount Abu",
        "region": "Aravalli Hill Station",
        "lat": 24.5926,
        "lng": 72.7156,
        "landmarks": ["Nakki Lake Promenade", "Dilwara Temples", "Sunset Point", "Guru Shikhar Base"],
        "dishes": ["Mount Abu Rabdi & Malpua", "Rajasthani Dal Baati", "Nakki Lake Woodfired Pizza", "Hot Soup"],
        "restaurants": [
            ("Nakki Lake Waterfront Cafe", "Nakki Lake Promenade, Mount Abu", 4.7, 450, ["Cafe", "Pizza", "Beverages"]),
            ("Shree Arbuda Restaurant", "Main Market, Mount Abu", 4.6, 300, ["Rajasthani Thali", "Dal Baati", "Pure Veg"]),
            ("Rabdi Malpua Corner", "Sunset Point Road, Mount Abu", 4.8, 150, ["Sweets", "Rabdi", "Desserts"]),
            ("Mulberry Tree Restaurant", "Opposite Polo Ground, Mount Abu", 4.5, 600, ["Multi-Cuisine", "Chinese", "North Indian"]),
            ("Jodhpur Bhojanalaya", "Dilwara Temple Road, Mount Abu", 4.3, 200, ["Veg Thali", "Rajasthani"])
        ]
    },
    {
        "id_name": "bhilwara",
        "city": "Bhilwara",
        "region": "Mewar Textile District",
        "lat": 25.3407,
        "lng": 74.6313,
        "landmarks": ["Harni Mahadev Temple", "Smriti Van Park", "Mandalgarh Fort Base", "Love Garden"],
        "dishes": ["Bhilwara Kachori", "Rabdi Ghevar", "Mewari Dal Baati", "Gatte Ki Sabji", "Ker Sangri"],
        "restaurants": [
            ("Bhilwara Hing Kachori", "Nagori Garden, Bhilwara", 4.8, 90, ["Kachori", "Street Food"]),
            ("Mewar Thali House", "Chitrakoot Nagar, Bhilwara", 4.6, 300, ["Rajasthani Thali", "Mewari"]),
            ("Hotel Ashoka Dining", "Bhopal Ganj, Bhilwara", 4.4, 450, ["Multi-Cuisine", "North Indian"]),
            ("Love Garden Food Corner", "Love Garden Road, Bhilwara", 4.3, 200, ["Fast Food", "Chinese"]),
            ("Shree Sanwariya Bhojanalaya", "Station Road, Bhilwara", 4.5, 180, ["Pure Veg", "Thali"])
        ]
    },
    {
        "id_name": "chittorgarh",
        "city": "Chittorgarh",
        "region": "Mewar Citadel Fort",
        "lat": 24.8887,
        "lng": 74.6269,
        "landmarks": ["Chittorgarh Fort Citadel", "Vijay Stambha", "Padmini Palace", "Gaumukh Reservoir"],
        "dishes": ["Chittori Laal Maas", "Fort Citadel Dal Baati", "Mawa Kachori", "Mewari Bajra Roti", "Gatte Ka Pulao"],
        "restaurants": [
            ("Fort View Royal Dining", "Fort Road, Chittorgarh", 4.7, 500, ["Laal Maas", "Mewari", "Heritage"]),
            ("Chittori Dal Baati Center", "Collectrate Circle, Chittorgarh", 4.8, 250, ["Dal Baati", "Rajasthani", "Pure Veg"]),
            ("Hotel Padmini Restaurant", "Near Sainik School, Chittorgarh", 4.4, 400, ["Multi-Cuisine", "North Indian"]),
            ("Mawa Kachori Sweets", "Rana Sanga Market, Chittorgarh", 4.6, 120, ["Sweets", "Kachori"]),
            ("Gaumukh Cafe", "Fort Entrance Plaza, Chittorgarh", 4.3, 200, ["Cafe", "Beverages"])
        ]
    }
]

output_dir = r"c:\Users\Ankit\Desktop\khana-e-khazana\src\data"
base_id = 300000

for city_info in WEST_CITIES:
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
            "phones": [f"0{random.randint(20,89)} {random.randint(100000,999999)}"],
            "payments": ["Cash", "Cards accepted", "UPI accepted"],
            "reviews": reviews
        }
        restaurants_list.append(item)
    
    with open(file_path, "w", encoding="utf-8") as f:
        json.dump(restaurants_list, f, indent=2, ensure_ascii=False)
        
    print(f"Generated {file_name} with {len(restaurants_list)} entries.")

print("All 16 Western Indian city datasets generated successfully!")
