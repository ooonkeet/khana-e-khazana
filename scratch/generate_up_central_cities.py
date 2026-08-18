import json
import os
import random

UP_CENTRAL_CITIES = [
    {
        "id_name": "prayagraj",
        "city": "Prayagraj",
        "region": "Triveni Sangam Realm",
        "lat": 25.4358,
        "lng": 81.8463,
        "landmarks": ["Triveni Sangam", "Anand Bhavan", "Allahabad Fort", "Civil Lines Plaza"],
        "dishes": ["Netram Bedmi Kachori", "Allahabad Guava Sundae", "Dehati Rasgulla", "Mughlai Biryani", "Chaat"],
        "restaurants": [
            ("Netram Sweets & Kachori", "Katra Bazaar, Prayagraj", 4.9, 120, ["Kachori", "Sweets", "Legendary"]),
            ("Dehati Rasgulla House", "Civil Lines, Prayagraj", 4.8, 150, ["Sweets", "Desserts"]),
            ("EAT On Mughlai", "Civil Lines, Prayagraj", 4.6, 400, ["Mughlai", "Biryani", "Non-Veg"]),
            ("El Chico Restaurant", "MG Marg, Civil Lines, Prayagraj", 4.5, 600, ["Multi-Cuisine", "Chinese", "Continental"]),
            ("Triveni Sangam Floating Cafe", "Sangam Ghat, Prayagraj", 4.4, 250, ["Cafe", "Snacks", "Tea"])
        ]
    },
    {
        "id_name": "ayodhya",
        "city": "Ayodhya",
        "region": "Ram Janmabhoomi Sacred Zone",
        "lat": 26.7922,
        "lng": 82.1998,
        "landmarks": ["Ram Mandir Complex", "Hanuman Garhi", "Ram Ki Paudi", "Kanak Bhawan"],
        "dishes": ["Awadhi Pure Veg Thali", "Ram Ki Paudi Rabdi Jalebi", "Mathura Peda", "Desi Ghee Kachori", "Lassi"],
        "restaurants": [
            ("Shree Ram Bhojanalaya", "Near Hanuman Garhi, Ayodhya", 4.9, 150, ["Pure Veg", "Awadhi Thali", "Sacred"]),
            ("Ram Ki Paudi Sweets & Rabdi", "Ram Ki Paudi Ghat, Ayodhya", 4.8, 100, ["Rabdi", "Jalebi", "Street Food"]),
            ("Kanak Bhawan Prasadam", "Kanak Bhawan Road, Ayodhya", 4.7, 120, ["Prasadam", "Sweets"]),
            ("Makarwah Pure Veg", "Station Road, Ayodhya", 4.4, 250, ["North Indian", "South Indian"]),
            ("Surya Hotel Restaurant", "Civil Lines, Ayodhya", 4.3, 400, ["Multi-Cuisine", "Chinese"])
        ]
    },
    {
        "id_name": "gorakhpur",
        "city": "Gorakhpur",
        "region": "Terai Gateway",
        "lat": 26.7606,
        "lng": 83.3732,
        "landmarks": ["Gorakhnath Temple", "Ramgarh Taal Lake", "Gita Press", "Golghar Market"],
        "dishes": ["Gorakhpur Mutton Chukka", "Ramgarh Taal Street Food", "Aloo Tikki", "Awadhi Biryani", "Galouti Kebab"],
        "restaurants": [
            ("Gorakhpur Mutton House", "Golghar, Gorakhpur", 4.7, 350, ["Non-Veg", "Awadhi", "Mutton"]),
            ("Ramgarh Taal Lake Front Cafe", "Ramgarh Taal Promenade, Gorakhpur", 4.6, 300, ["Cafe", "Fast Food", "Chinese"]),
            ("Choudhary Sweet House", "Town Hall Road, Gorakhpur", 4.5, 180, ["Sweets", "Aloo Tikki", "Chaats"]),
            ("Hotel Bobina Dining", "Station Road, Gorakhpur", 4.4, 500, ["Multi-Cuisine", "Punjabi"]),
            ("Gita Press Heritage Cafe", "Gita Press Road, Gorakhpur", 4.3, 150, ["Pure Veg", "Snacks"])
        ]
    },
    {
        "id_name": "mathura",
        "city": "Mathura",
        "region": "Braj Heritage Zone",
        "lat": 27.4924,
        "lng": 77.6737,
        "landmarks": ["Shri Krishna Janmabhoomi", "Vishram Ghat", "Dwarkadhish Temple", "Bankey Bihari Vrindavan"],
        "dishes": ["Famous Mathura Peda", "Makhan Mishri", "Bedai Poori with Aloo Sabji", "Hing Kachori", "Thandai"],
        "restaurants": [
            ("Brijwasi Mithai Wala", "Holi Gate, Mathura", 4.9, 150, ["Mathura Peda", "Sweets", "Legendary"]),
            ("Oma Sweets & Bedai", "Vishram Ghat, Mathura", 4.8, 100, ["Bedai Poori", "Street Food"]),
            ("Shankar Mithai Bhandar", "Near Janmabhoomi, Mathura", 4.6, 120, ["Sweets", "Thandai"]),
            ("Nidhi Van Pure Veg", "Vrindavan Road, Mathura", 4.5, 250, ["Braj Thali", "Pure Veg"]),
            ("Radhe Radhe Lassi Corner", "Chatta Bazaar, Mathura", 4.7, 80, ["Beverages", "Lassi", "Desserts"])
        ]
    },
    {
        "id_name": "bareilly",
        "city": "Bareilly",
        "region": "Rohilkhand Heart",
        "lat": 28.3670,
        "lng": 79.4304,
        "landmarks": ["Alakhnath Temple", "Trivatinath Temple", "Phoenix United Mall", "Civil Lines Bareilly"],
        "dishes": ["Bareilly Seekh Kebab", "Bareilly Rabdi", "Rohilkhand Biryani", "Bedmi Poori", "Aloo Tikki"],
        "restaurants": [
            ("Bareilly Seekh Kebab Corner", "Civil Lines, Bareilly", 4.8, 250, ["Kebabs", "Biryani", "Non-Veg"]),
            ("Deena Nath Sweets", "Bara Bazaar, Bareilly", 4.7, 150, ["Sweets", "Rabdi", "Chaats"]),
            ("Kwality Restaurant", "Civil Lines, Bareilly", 4.4, 450, ["Multi-Cuisine", "North Indian"]),
            ("Bareilly Food Street", "Chourah Bazaar, Bareilly", 4.3, 120, ["Street Food", "Aloo Tikki"]),
            ("Hotel Milestone Dining", "Rampur Garden, Bareilly", 4.5, 500, ["Punjabi", "Chinese"])
        ]
    },
    {
        "id_name": "aligarh",
        "city": "Aligarh",
        "region": "Western UP Educational Seat",
        "lat": 27.8974,
        "lng": 78.0880,
        "landmarks": ["Aligarh Muslim University", "Aligarh Fort Ruins", "Center Point", "Naqvi Park"],
        "dishes": ["Aligarh Naan Khatai", "AMU Campus Kebabs", "Aligarh Biryani", "Bedmi Poori", "Mughlai Korma"],
        "restaurants": [
            ("AMU Dhaba & Kebabs", "University Road, Aligarh", 4.8, 200, ["Kebabs", "Biryani", "Student Favorite"]),
            ("Aligarh Naan Khatai Bakery", "Center Point, Aligarh", 4.7, 100, ["Bakery", "Sweets", "Legendary"]),
            ("Kwality Snack Bar", "Center Point, Aligarh", 4.5, 300, ["Fast Food", "Chinese"]),
            ("Mughal Zaika", "Medical Road, Aligarh", 4.6, 350, ["Mughlai", "Biryani"]),
            ("Shree Ram Bhojanalaya", "Railway Road, Aligarh", 4.3, 180, ["Pure Veg", "Thali"])
        ]
    },
    {
        "id_name": "jhansi",
        "city": "Jhansi",
        "region": "Bundelkhand Citadel",
        "lat": 25.4484,
        "lng": 78.5685,
        "landmarks": ["Jhansi Fort", "Rani Mahal", "Barua Sagar Lake", "Sadar Bazaar"],
        "dishes": ["Bundelkhandi Thali", "Jhansi Desi Ghee Samosa", "Jalebi Rabdi", "Bedai Poori", "Mutton Chukka"],
        "restaurants": [
            ("Jhansi Fort View Dhaba", "Fort Road, Jhansi", 4.7, 300, ["Bundelkhandi", "North Indian"]),
            ("Janak Sweets & Samosa", "Sadar Bazaar, Jhansi", 4.8, 90, ["Samosa", "Sweets", "Street Food"]),
            ("Hotel Prakash Dining", "Civil Lines, Jhansi", 4.4, 400, ["Multi-Cuisine", "Chinese"]),
            ("Bundelkhand Bhojanalaya", "Elite Crossing, Jhansi", 4.5, 200, ["Pure Veg", "Thali"]),
            ("Sadar Bazaar Chaat Corner", "Sadar Bazaar, Jhansi", 4.3, 100, ["Chaats", "Fast Food"])
        ]
    },
    {
        "id_name": "meerut",
        "city": "Meerut",
        "region": "Western UP Sports & Sugar Hub",
        "lat": 28.9845,
        "lng": 77.7064,
        "landmarks": ["Augarnath Temple", "Gandhi Bagh", "Abu Lane Market", "Suraj Kund Park"],
        "dishes": ["Meerut Revdi & Gajak", "Meerut Seekh Kebab", "Nan Khatai", "Bedmi Poori", "Butter Chicken"],
        "restaurants": [
            ("Ramchander Revdi & Gajak", "Abu Lane, Meerut", 4.9, 150, ["Revdi", "Sweets", "Legendary"]),
            ("Meerut Kebab Junction", "Cantt Board Road, Meerut", 4.7, 300, ["Kebabs", "Biryani", "Non-Veg"]),
            ("Pink Town Restaurant", "Abu Lane, Meerut", 4.5, 450, ["Multi-Cuisine", "Chinese"]),
            ("Chhappan Bhog Pure Veg", "Garh Road, Meerut", 4.6, 250, ["Pure Veg", "Thali", "Sweets"]),
            ("Suraj Kund Food Court", "Suraj Kund, Meerut", 4.3, 150, ["Street Food", "Chaats"])
        ]
    },
    {
        "id_name": "moradabad",
        "city": "Moradabad",
        "region": "Brassware Capital",
        "lat": 28.8386,
        "lng": 78.7733,
        "landmarks": ["Brass Market", "Prem Water Kingdom", "Pilibhit House Base", "Civil Lines Moradabad"],
        "dishes": ["Famous Moradabadi Moong Dal", "Moradabadi White Biryani", "Mughlai Korma", "Shahi Tukda"],
        "restaurants": [
            ("Moradabadi Dal House", "Brass Market, Moradabad", 4.9, 100, ["Dal", "Street Food", "Legendary"]),
            ("Moradabadi Biryani Junction", "Civil Lines, Moradabad", 4.8, 250, ["Biryani", "Mughlai", "Non-Veg"]),
            ("Hotel Mansarovar Dining", "Delhi Road, Moradabad", 4.4, 450, ["Multi-Cuisine", "Chinese"]),
            ("Gulshan Sweets", "Station Road, Moradabad", 4.5, 150, ["Sweets", "Desserts"]),
            ("Brass City Family Dhaba", "NH24 Bypass, Moradabad", 4.3, 300, ["Punjabi", "North Indian"])
        ]
    },
    {
        "id_name": "noida",
        "city": "Noida",
        "region": "NCR Commercial Hub",
        "lat": 28.5355,
        "lng": 77.3910,
        "landmarks": ["Mall of India", "DLF Cyber Park Noida", "Botanical Garden", "Sector 18 Market"],
        "dishes": ["Modern Indian Fusion", "Gourmet Burgers", "Sushi & Asian Bowls", "Tandoori Platters", "Craft Cocktails"],
        "restaurants": [
            ("Sector 18 Food Hub", "Sector 18, Noida", 4.7, 500, ["Multi-Cuisine", "Street Food", "Cafe"]),
            ("Desi Vibes Noida", "Sector 18, Noida", 4.6, 800, ["North Indian", "Mughlai", "Fine Dining"]),
            ("Brahmaputra Market Street Food", "Sector 29, Noida", 4.8, 200, ["Street Food", "Momos", "Kebabs"]),
            ("DLF Mall Food Court", "Sector 18, Noida", 4.5, 600, ["International", "Fast Food"]),
            ("The Yellow Chilli Noida", "Sector 62, Noida", 4.4, 700, ["North Indian", "Fine Dining"])
        ]
    },
    {
        "id_name": "ratlam",
        "city": "Ratlam",
        "region": "Malwa Sev Capital",
        "lat": 23.3315,
        "lng": 75.0367,
        "landmarks": ["Kalka Mata Temple", "Cactus Garden", "Station Road Ratlam", "Manek Chowk Ratlam"],
        "dishes": ["World Famous Ratlami Sev", "Ratlami Sev Parmal", "Malwari Pohay", "Garadu Fry", "Gulab Jamun"],
        "restaurants": [
            ("Ratlami Sev House", "Station Road, Ratlam", 4.9, 100, ["Ratlami Sev", "Snacks", "Legendary"]),
            ("Ratlam Pohay & Garadu", "Manek Chowk, Ratlam", 4.8, 80, ["Poha", "Street Food"]),
            ("Jain Bhojanalaya Ratlam", "Near Kalka Temple, Ratlam", 4.6, 200, ["Malwa Thali", "Pure Veg"]),
            ("Hotel Samrat Dining", "Station Road, Ratlam", 4.4, 350, ["Multi-Cuisine", "Chinese"]),
            ("Shree Ram Sweets", "Chandni Chowk, Ratlam", 4.5, 120, ["Sweets", "Gulab Jamun"])
        ]
    },
    {
        "id_name": "rewa",
        "city": "Rewa",
        "region": "Baghelkhand White Tiger Realm",
        "lat": 24.5362,
        "lng": 81.3037,
        "landmarks": ["Rewa Fort", "Govindgarh Palace", "Mukundpur Tiger Safari", "Purohit Talab"],
        "dishes": ["Bagheli Thali", "Indrani Sweets", "Baghelkhandi Samosa", "Dal Baati", "Khoya Barfi"],
        "restaurants": [
            ("Baghelkhand Kitchen", "Fort Road, Rewa", 4.7, 250, ["Bagheli", "Local", "Pure Veg"]),
            ("Rewa Palace Dhaba", "Govindgarh Road, Rewa", 4.5, 300, ["North Indian", "Punjabi"]),
            ("Indrani Sweet House", "College Road, Rewa", 4.6, 120, ["Sweets", "Desserts"]),
            ("Hotel Vishnu Plaza", "Station Road, Rewa", 4.3, 400, ["Multi-Cuisine", "Chinese"]),
            ("Purohit Talab Street Food", "Purohit Talab, Rewa", 4.4, 100, ["Street Food", "Chaats"])
        ]
    },
    {
        "id_name": "sagar",
        "city": "Sagar",
        "region": "Bundelkhand Central Seat",
        "lat": 23.8388,
        "lng": 78.7378,
        "landmarks": ["Lakha Banjara Lake", "Dr Hari Singh Gour University", "Rahatgarh Waterfall", "Gopal Ganj"],
        "dishes": ["Sagar Chirouji Barfi", "Bundelkhandi Thali", "Sagar Samosa", "Malwa Pohay", "Jalebi"],
        "restaurants": [
            ("Chirouji Sweets House", "Gopal Ganj, Sagar", 4.9, 120, ["Sweets", "Chirouji Barfi", "Legendary"]),
            ("Lakha Banjara Lake Cafe", "Lake Promenade, Sagar", 4.6, 200, ["Cafe", "Snacks", "Beverages"]),
            ("Bundelkhand Veg Thali", "University Road, Sagar", 4.5, 180, ["Pure Veg", "Thali"]),
            ("Hotel Deepali Dining", "Katra Bazaar, Sagar", 4.3, 350, ["Multi-Cuisine", "North Indian"]),
            ("Sagar Chaat Corner", "Katra Bazaar, Sagar", 4.4, 90, ["Street Food", "Samosa"])
        ]
    },
    {
        "id_name": "chhindwara",
        "city": "Chhindwara",
        "region": "Corn City Tribal Realm",
        "lat": 22.0574,
        "lng": 78.9382,
        "landmarks": ["Patalkot Valley Base", "Deogarh Fort Ruins", "Chhindwara Corn Museum", "Collectorate"],
        "dishes": ["Chhindwara Corn Delicacies", "Tribal Malwa Thali", "Bhutta Kees", "Corn Patties", "Jowar Roti"],
        "restaurants": [
            ("Corn City Family Restaurant", "Collectorate Road, Chhindwara", 4.7, 250, ["Corn Dishes", "Malwa", "Pure Veg"]),
            ("Patalkot Valley Kitchen", "Parasia Road, Chhindwara", 4.6, 300, ["Tribal", "Thali", "Local"]),
            ("Hotel Dev International", "Nagpur Road, Chhindwara", 4.4, 450, ["Multi-Cuisine", "Chinese"]),
            ("Chhindwara Sweet Mart", "Main Bazaar, Chhindwara", 4.3, 120, ["Sweets", "Chaats"]),
            ("Bhutta Kees Corner", "Gandhi Ganj, Chhindwara", 4.5, 90, ["Street Food", "Corn Snacks"])
        ]
    },
    {
        "id_name": "bilaspur",
        "city": "Bilaspur",
        "region": "Chhattisgarh Rice Basin",
        "lat": 22.0797,
        "lng": 82.1391,
        "landmarks": ["Kanan Pendari Zoo Park", "Ratanpur Fort Base", "Arpa Riverfront", "Vyapar Vihar"],
        "dishes": ["Bilaspur Samosa", "Chhattisgarhi Fara", "Chela Dosa", "Dubki Kadhi", "Muthiya"],
        "restaurants": [
            ("Chhattisgarhi Fara House", "Vyapar Vihar, Bilaspur", 4.8, 150, ["Chhattisgarhi", "Fara", "Local"]),
            ("Arpa Riverfront Cafe", "Arpa Promenade, Bilaspur", 4.6, 250, ["Cafe", "Fast Food", "Chinese"]),
            ("Hotel East Park Dining", "Telipara, Bilaspur", 4.4, 500, ["Multi-Cuisine", "North Indian"]),
            ("Bilaspur Samosa Junction", "Link Road, Bilaspur", 4.7, 80, ["Samosa", "Street Food"]),
            ("Surabhi Pure Veg", "Rama Magneto Mall Area, Bilaspur", 4.3, 200, ["Pure Veg", "South Indian"])
        ]
    },
    {
        "id_name": "bhilai",
        "city": "Bhilai",
        "region": "Steel City Chhattisgarh",
        "lat": 21.2167,
        "lng": 81.4333,
        "landmarks": ["Civic Center Bhilai", "Maitri Bagh Zoo", "Bhilai Steel Plant Gate", "Surya Treasure Island"],
        "dishes": ["Civic Center Street Food", "Chhattisgarhi Thali", "Steel City Dosa", "Bhilai Biryani", "Fara"],
        "restaurants": [
            ("Civic Center Food Street", "Civic Center, Bhilai", 4.8, 180, ["Street Food", "Dosa", "Momos"]),
            ("Hotel Grand Dhillon", "Nehru Nagar, Bhilai", 4.5, 600, ["Fine Dining", "Multi-Cuisine"]),
            ("Chhattisgarhi Kitchen", "Sector 6, Bhilai", 4.6, 250, ["Chhattisgarhi", "Thali", "Local"]),
            ("Surya Mall Food Court", "Junwani Road, Bhilai", 4.4, 350, ["Fast Food", "Chinese"]),
            ("Bhilai Biryani House", "Durg Road, Bhilai", 4.3, 300, ["Biryani", "Non-Veg"])
        ]
    }
]

output_dir = r"c:\Users\Ankit\Desktop\khana-e-khazana\src\data"
base_id = 400000

for city_info in UP_CENTRAL_CITIES:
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

print("All 16 UP & Central India city datasets generated successfully!")
