import json
import os
import random

CITIES_25 = [
    {
        "id_name": "haridwar",
        "city": "Haridwar",
        "region": "Uttarakhand Sacred Ghats",
        "lat": 29.9457,
        "lng": 78.1642,
        "landmarks": ["Har Ki Pauri Ghat", "Chandi Devi Temple", "Mansa Devi Temple", "Bara Bazaar"],
        "dishes": ["Haridwar Aloo Puri", "Mathura Sweets Chole Bhature", "Kachori Rabdi", "Lassi", "Jalebi"],
        "restaurants": [
            ("Mathura Sweets & Chole Bhature", "Bara Bazaar, Haridwar", 4.9, 120, ["Chole Bhature", "Sweets", "Legendary"]),
            ("Har Ki Pauri Aloo Puri House", "Har Ki Pauri, Haridwar", 4.8, 80, ["Aloo Puri", "Street Food"]),
            ("Mohan Puri Wala", "Upper Road, Haridwar", 4.7, 100, ["Puri Sabji", "Pure Veg"]),
            ("Hoti Lal Rastogi Sweets", "Bara Bazaar, Haridwar", 4.6, 150, ["Sweets", "Rabdi", "Jalebi"]),
            ("Chotiwala Pure Veg", "Swargashram Base, Haridwar", 4.4, 300, ["North Indian", "South Indian"])
        ]
    },
    {
        "id_name": "kullu",
        "city": "Kullu",
        "region": "Himachal Valley of Gods",
        "lat": 31.9579,
        "lng": 77.1095,
        "landmarks": ["Raghunath Temple", "Bijli Mahadev Hill", "Kullu Shawl Factory", "Beas Riverfront"],
        "dishes": ["Kullu Trout Fish Fry", "Himachali Siddu", "Mittha Rice", "Chana Madra", "Thukpa"],
        "restaurants": [
            ("Kullu Trout House & Cafe", "Beas Riverfront, Kullu", 4.8, 400, ["Seafood", "Trout", "Local"]),
            ("Himachali Siddu Corner", "Mall Road, Kullu", 4.7, 150, ["Himachali", "Siddu", "Snacks"]),
            ("Raghunath Pure Veg Dhaba", "Temple Road, Kullu", 4.5, 250, ["Himachali Dham", "Pure Veg"]),
            ("Valley View Family Restaurant", "Bypass Road, Kullu", 4.4, 500, ["Multi-Cuisine", "Chinese"]),
            ("Riverland River Rafting Cafe", "Akhara Bazaar, Kullu", 4.3, 200, ["Cafe", "Fast Food"])
        ]
    },
    {
        "id_name": "palampur",
        "city": "Palampur",
        "region": "Himachal Tea Capital",
        "lat": 32.1109,
        "lng": 76.5363,
        "landmarks": ["Palampur Tea Gardens", "Neugal Khad Stream", "Tashi Jong Monastery", "Bundla Chasm"],
        "dishes": ["Kangra Dham Thali", "Palampur Tea & Scones", "Himachali Siddu", "Chana Madra", "Trout"],
        "restaurants": [
            ("Palampur Tea Estate Cafe", "Tea Estate Promenade, Palampur", 4.8, 300, ["Tea Cafe", "Snacks", "Bakery"]),
            ("Neugal Khad River Restaurant", "Neugal Bridge, Palampur", 4.6, 450, ["Himachali", "North Indian"]),
            ("Kangra Dham Heritage Dining", "Main Bazaar, Palampur", 4.7, 200, ["Kangra Dham", "Local"]),
            ("Cliff View Retreat Cafe", "Bundla Chasm, Palampur", 4.5, 500, ["Continental", "Chinese"]),
            ("Shiva Tea Stall & Snacks", "Chowk, Palampur", 4.4, 100, ["Tea", "Bun Samosa"])
        ]
    },
    {
        "id_name": "kasauli",
        "city": "Kasauli",
        "region": "Himachal Colonial Ridge",
        "lat": 30.9013,
        "lng": 76.9649,
        "landmarks": ["Monkey Point", "Kasauli Mall Road", "Christ Church", "Gilbert Trail"],
        "dishes": ["Kasauli Bun Samosa", "Plum Wine Cake", "Himachali Siddu", "Hot Chocolate", "Tandoori Platters"],
        "restaurants": [
            ("Kasauli Bun Samosa House", "Mall Road, Kasauli", 4.9, 100, ["Bun Samosa", "Snacks", "Legendary"]),
            ("The Heritage Kasauli Cafe", "Upper Mall Road, Kasauli", 4.7, 500, ["Cafe", "Continental", "Bakery"]),
            ("Old Kasauli Bakery", "Heritage Market, Kasauli", 4.8, 150, ["Bakery", "Plum Cake"]),
            ("Pine View Dhaba", "Garkhal Crossing, Kasauli", 4.4, 300, ["Punjabi", "North Indian"]),
            ("Gilbert Trail Sunset Cafe", "Gilbert Trail Base, Kasauli", 4.6, 350, ["Cafe", "Beverages"])
        ]
    },
    {
        "id_name": "kargil",
        "city": "Kargil",
        "region": "Ladakh High Frontier",
        "lat": 34.5539,
        "lng": 76.1312,
        "landmarks": ["Kargil War Memorial", "Suru River Bank", "Drass Valley Base", "Main Bazaar Kargil"],
        "dishes": ["Ladakhi Thukpa", "Apricot Soup", "Skyu Pasta", "Butter Tea (Gur Gur)", "Mok Mok Momos"],
        "restaurants": [
            ("Suru Valley Heritage Kitchen", "Main Bazaar, Kargil", 4.8, 250, ["Ladakhi", "Tibetan", "Local"]),
            ("Kargil War Memorial Cafe", "Drass Highway, Kargil", 4.7, 150, ["Snacks", "Tea", "Momos"]),
            ("Karakoram Heights Restaurant", "Baroo, Kargil", 4.5, 400, ["Multi-Cuisine", "Chinese"]),
            ("Apricot Blossom Bakery", "Main Bazaar, Kargil", 4.6, 120, ["Bakery", "Apricot Sweets"]),
            ("Border View Family Dining", "Bypass Road, Kargil", 4.3, 300, ["North Indian", "Tibetan"])
        ]
    },
    {
        "id_name": "rudrapur",
        "city": "Rudrapur",
        "region": "Kumaon Tarai Gateway",
        "lat": 28.9800,
        "lng": 79.4000,
        "landmarks": ["Atariya Temple", "Metropolis City Mall", "Pantnagar University Base", "Kumaon Gate"],
        "dishes": ["Kumaoni Singodi", "Bal Mithai", "Tarai Butter Chicken", "Aloo Ke Gutke", "Bhatt Ki Churkani"],
        "restaurants": [
            ("Kumaon Heritage Kitchen", "Nainital Highway, Rudrapur", 4.7, 300, ["Kumaoni", "North Indian"]),
            ("Atariya Sweets & Bal Mithai", "Station Road, Rudrapur", 4.8, 150, ["Sweets", "Bal Mithai"]),
            ("Metropolis Food Mall", "Kashipur Road, Rudrapur", 4.4, 500, ["Multi-Cuisine", "Chinese"]),
            ("Tarai Dhaba & Kebabs", "NH74 Bypass, Rudrapur", 4.5, 350, ["Punjabi", "Non-Veg"]),
            ("Pantnagar Dairy Corner", "Pantnagar Border, Rudrapur", 4.6, 100, ["Dairy", "Desserts"])
        ]
    },
    {
        "id_name": "dwarka",
        "city": "Dwarka",
        "region": "Gujarat Sacred Coastal Realm",
        "lat": 22.2442,
        "lng": 68.9685,
        "landmarks": ["Dwarkadhish Temple", "Bhet Dwarka Island", "Rukmini Devi Temple", "Gomti Ghat"],
        "dishes": ["Dwarkadhish Chappan Bhog Prasadam", "Kathiyawadi Thali", "Kutchi Dabeli", "Fafda Jalebi", "Lassi"],
        "restaurants": [
            ("Dwarkadhish Prasadam Hall", "Temple Complex, Dwarka", 4.9, 100, ["Prasadam", "Pure Veg", "Sacred"]),
            ("Shree Sharda Peeth Bhojanalaya", "Gomti Ghat, Dwarka", 4.8, 150, ["Kathiyawadi Thali", "Pure Veg"]),
            ("Govinda Multi-Cuisine Veg", "Station Road, Dwarka", 4.6, 300, ["North Indian", "South Indian"]),
            ("Gomti Ghat Lassi & Chaat", "Gomti Ghat, Dwarka", 4.5, 80, ["Lassi", "Snacks"]),
            ("Bhet Dwarka Island Cafe", "Bhet Dwarka Jetty, Dwarka", 4.4, 200, ["Local Snacks", "Tea"])
        ]
    },
    {
        "id_name": "somnath",
        "city": "Somnath",
        "region": "Gujarat Jyotirlinga Coast",
        "lat": 20.8880,
        "lng": 70.4012,
        "landmarks": ["Somnath Temple", "Triveni Sangam Somnath", "Veraval Fishing Port", "Chorwad Beach"],
        "dishes": ["Somnath Pure Veg Thali", "Veraval Coastal Seafood Platter", "Kathiyawadi Dhokla", "Surmai Fry"],
        "restaurants": [
            ("Somnath Trust Bhojanalaya", "Temple Road, Somnath", 4.9, 120, ["Pure Veg", "Gujarati Thali"]),
            ("Veraval Seafood Shack", "Veraval Port Road, Somnath", 4.7, 400, ["Seafood", "Fish Curry", "Non-Veg"]),
            ("Triveni Sangam Veg Dining", "Sangam Road, Somnath", 4.5, 200, ["North Indian", "South Indian"]),
            ("Saurashtra Sweets & Fafda", "Bypass Road, Somnath", 4.6, 100, ["Fafda", "Jalebi", "Sweets"]),
            ("Lords Inn Coastal Dining", "Veraval Highway, Somnath", 4.4, 600, ["Multi-Cuisine", "Chinese"])
        ]
    },
    {
        "id_name": "junagadh",
        "city": "Junagadh",
        "region": "Girnar Foothills & Heritage",
        "lat": 21.5222,
        "lng": 70.4579,
        "landmarks": ["Girnar Mountain Ropeway", "Uparkot Fort", "Mahabat Maqbara", "Damodar Kund"],
        "dishes": ["Junagadh Gir Kesar Amras", "Kathiyawadi Ringan Oro", "Bataka Vada", "Fafda Jalebi", "Sev Tamatar"],
        "restaurants": [
            ("Girnar Foothills Bhojanalaya", "Girnar Gate, Junagadh", 4.8, 180, ["Kathiyawadi Thali", "Pure Veg"]),
            ("Gir Kesar Mango Amras House", "Kalwa Chowk, Junagadh", 4.9, 150, ["Amras", "Desserts", "Seasonal"]),
            ("Uparkot Heritage Kitchen", "Uparkot Road, Junagadh", 4.6, 300, ["Gujarati", "North Indian"]),
            ("Geeta Sweets & Fafda", "Station Road, Junagadh", 4.5, 100, ["Fafda", "Jalebi"]),
            ("Hotel Platinum Dining", "Zanzarda Road, Junagadh", 4.4, 450, ["Multi-Cuisine", "Chinese"])
        ]
    },
    {
        "id_name": "porbandar",
        "city": "Porbandar",
        "region": "Coastal Heritage Port",
        "lat": 21.6417,
        "lng": 69.6293,
        "landmarks": ["Kirti Mandir Gandhi Birthplace", "Porbandar Beach Promenade", "Harsiddhi Mata Temple", "Chowpatty"],
        "dishes": ["Porbandar Fish Fry", "Kathiyawadi Thali", "Porbandari Khajur Sweets", "Gathiya", "Surmai Curry"],
        "restaurants": [
            ("Kirti Mandir Pure Veg Dining", "Near Kirti Mandir, Porbandar", 4.8, 150, ["Gujarati Thali", "Pure Veg"]),
            ("Porbandar Beach Seafood Shack", "Chowpatty Promenade, Porbandar", 4.7, 350, ["Seafood", "Fish Fry"]),
            ("Chowpatty Gathiya House", "Beach Road, Porbandar", 4.6, 90, ["Gathiya", "Street Food"]),
            ("Hotel Indraprastha Dining", "MG Road, Porbandar", 4.4, 450, ["Multi-Cuisine", "Chinese"]),
            ("Porbandar Khajur Sweets Mart", "Main Market, Porbandar", 4.5, 120, ["Sweets", "Desserts"])
        ]
    },
    {
        "id_name": "pushkar",
        "city": "Pushkar",
        "region": "Rajasthan Sacred Lake Realm",
        "lat": 26.4897,
        "lng": 74.5511,
        "landmarks": ["Brahma Temple", "Pushkar Lake Ghats", "Savitri Mata Ropeway", "Desert Camel Fair Ground"],
        "dishes": ["Famous Pushkar Malpua", "Pushkar Falafel Roll", "Rabdi Ghevar", "Rajasthani Dal Baati", "Lassi"],
        "restaurants": [
            ("Halwai Gali Famous Malpua", "Halwai Gali, Pushkar", 4.9, 100, ["Malpua", "Rabdi", "Legendary"]),
            ("La Capitana Falafel & Cafe", "Main Bazaar, Pushkar", 4.8, 250, ["Middle Eastern", "Falafel", "Cafe"]),
            ("Brahma Ghat Dal Baati Kitchen", "Brahma Ghat, Pushkar", 4.7, 180, ["Rajasthani Thali", "Dal Baati"]),
            ("Pushkar Lake Sunset Cafe", "Varaha Ghat, Pushkar", 4.6, 300, ["Continental", "Beverages"]),
            ("Pink Floyd Cafe Pushkar", "Bazaar Road, Pushkar", 4.5, 350, ["Global", "Vegan", "Italian"])
        ]
    },
    {
        "id_name": "sawaimadhopur",
        "city": "Sawaimadhopur",
        "region": "Ranthambore Tiger Sanctuary",
        "lat": 26.0006,
        "lng": 76.3506,
        "landmarks": ["Ranthambore National Park Gate", "Ranthambore Fort", "Trinetra Ganesha Temple", "Surwal Lake"],
        "dishes": ["Ranthambore Laal Maas", "Rajasthani Ker Sangri", "Junglee Mutton", "Dal Baati Churma", "Gatte Ki Sabji"],
        "restaurants": [
            ("Ranthambore Tiger Safari Lodge Dining", "Ranthambore Road, Sawaimadhopur", 4.8, 800, ["Laal Maas", "Rajasthani", "Fine Dining"]),
            ("Shree Ganesha Pure Veg Dhaba", "Station Road, Sawaimadhopur", 4.7, 200, ["Rajasthani Thali", "Pure Veg"]),
            ("The Oberoi Vanyavilas Dining", "Ranthambore Road, Sawaimadhopur", 4.9, 250, ["Royal Rajasthani", "Global"]),
            ("Ranthambore Heritage Kitchen", "Ranthambore Fort Base, Sawaimadhopur", 4.5, 400, ["North Indian", "Non-Veg"]),
            ("Chowki Dhani Style Rajasthani Thali", "Bypass Road, Sawaimadhopur", 4.6, 350, ["Rajasthani Thali"])
        ]
    },
    {
        "id_name": "kottayam",
        "city": "Kottayam",
        "region": "Kerala Spice & Rubber Heartland",
        "lat": 9.5915,
        "lng": 76.5222,
        "landmarks": ["Vembanad Lake Kumarakom Base", "Thirunakkara Mahadeva Temple", "Illikkal Kallu", "Meenachil River"],
        "dishes": ["Kottayam Duck Roast (Tharavu)", "Meenachil Karimeen Pollichathu", "Kerala Beef Roast & Parotta", "Appam Stew"],
        "restaurants": [
            ("Kottayam Duck Roast House", "KK Road, Kottayam", 4.9, 350, ["Duck Roast", "Non-Veg", "Legendary"]),
            ("Meenachil Riverfront Karimeen", "Kumarakom Road, Kottayam", 4.8, 500, ["Seafood", "Kerala Local"]),
            ("Thirunakkara Pure Veg Cafe", "Temple Square, Kottayam", 4.6, 150, ["South Indian", "Pure Veg"]),
            ("Hotel Anand International", "TB Road, Kottayam", 4.4, 400, ["Multi-Cuisine", "Chinese"]),
            ("Kottayam Parotta & Beef Corner", "Central Junction, Kottayam", 4.7, 180, ["Street Food", "Beef Roast"])
        ]
    },
    {
        "id_name": "kasaragod",
        "city": "Kasaragod",
        "region": "North Malabar Fort Coast",
        "lat": 12.5102,
        "lng": 74.9852,
        "landmarks": ["Bekal Fort Citadel", "Ananthapura Lake Temple", "Ranipuram Hills Base", "Chandragiri Fort"],
        "dishes": ["Kasaragod Malabar Biryani", "Bekal Coastal Fish Curry", "Kallummakkaya Fry", "Pathiri with Chicken Curry"],
        "restaurants": [
            ("Kasaragod Biryani House", "MG Road, Kasaragod", 4.8, 250, ["Malabar Biryani", "Legendary"]),
            ("Bekal Fort Beach Shack", "Bekal Fort Promenade, Kasaragod", 4.7, 400, ["Seafood", "Fish Curry"]),
            ("Ananthapura Temple Veg Canteen", "Lake Temple Road, Kasaragod", 4.5, 100, ["Kerala Sadhya", "Pure Veg"]),
            ("Hotel City Tower Dining", "Press Club Junction, Kasaragod", 4.4, 350, ["Multi-Cuisine", "Chinese"]),
            ("Pathiri & Chicken Corner", "Old Bus Stand, Kasaragod", 4.6, 150, ["Malabar Snacks", "Pathiri"])
        ]
    },
    {
        "id_name": "kurnool",
        "city": "Kurnool",
        "region": "Rayalaseema Gateway Seat",
        "lat": 15.8281,
        "lng": 78.0373,
        "landmarks": ["Konda Reddy Buroju Fort", "Orvakal Rock Garden", "Rollapadu Sanctuary Base", "Tungabhadra River"],
        "dishes": ["Kurnool Uggani Bajji", "Spicy Natukodi Pulusu", "Rayalaseema Ragi Mudda", "Gongura Mutton", "Sweets"],
        "restaurants": [
            ("Kurnool Uggani Bajji Center", "Konda Reddy Buroju, Kurnool", 4.9, 80, ["Uggani Bajji", "Street Food", "Legendary"]),
            ("Rayalaseema Ruchulu", "Park Road, Kurnool", 4.8, 300, ["Rayalaseema Thali", "Spicy Non-Veg"]),
            ("Hotel Rajavihar Dining", "Bellary Road, Kurnool", 4.5, 400, ["Multi-Cuisine", "South Indian"]),
            ("Orvakal Rock Garden Cafe", "Orvakal Highway, Kurnool", 4.4, 200, ["Snacks", "Beverages"]),
            ("Kurnool Sweets & Mixture", "Chowk Bazaar, Kurnool", 4.6, 120, ["Sweets", "Mixture"])
        ]
    },
    {
        "id_name": "anantapur",
        "city": "Anantapur",
        "region": "Rayalaseema Heartland",
        "lat": 14.6819,
        "lng": 77.6006,
        "landmarks": ["ISKCON Temple Anantapur", "Clock Tower Crossing", "Lepakshi Temple Base", "Penukonda Fort Base"],
        "dishes": ["Rayalaseema Ragi Sankati", "Natukodi Chicken Fry", "Anantapur Obbattu", "Pappu Charu", "Mirchi Bajji"],
        "restaurants": [
            ("Rayalaseema Ragi Sankati Mess", "Clock Tower Road, Anantapur", 4.8, 150, ["Rayalaseema", "Ragi Sankati"]),
            ("ISKCON Pure Veg Bhojanalaya", "ISKCON Temple Road, Anantapur", 4.7, 120, ["Pure Veg", "South Indian"]),
            ("Anantapur Spice Junction", "Subhash Road, Anantapur", 4.5, 300, ["Non-Veg", "Biryani"]),
            ("Hotel Sapthagiri Dining", "RTC Bus Stand Road, Anantapur", 4.3, 350, ["Multi-Cuisine", "Chinese"]),
            ("Lepakshi Highway Food Court", "National Highway, Anantapur", 4.4, 250, ["Snacks", "Tiffins"])
        ]
    },
    {
        "id_name": "belgaum",
        "city": "Belgaum",
        "region": "North Karnataka & Maharashtra Border",
        "lat": 15.8497,
        "lng": 74.4977,
        "landmarks": ["Belgaum Fort & Kamala Basti", "Rajhansgad Yellur Fort", "Gokak Falls Base", "College Road"],
        "dishes": ["World Famous Belgaum Kunda", "Manda Sweet", "North Karnataka Jolada Roti Thali", "Belgaum Mutton Biryani"],
        "restaurants": [
            ("Purohit Sweets Belgaum Kunda", "College Road, Belgaum", 4.9, 150, ["Belgaum Kunda", "Sweets", "Legendary"]),
            ("North Karnataka Jolada Roti Mess", "Camp Area, Belgaum", 4.8, 180, ["Jolada Roti", "Pure Veg Thali"]),
            ("Belgaum Biryani House", "Khadak Galli, Belgaum", 4.7, 300, ["Biryani", "Non-Veg"]),
            ("Hotel Sankam Residency", "Airport Road, Belgaum", 4.5, 500, ["Fine Dining", "Multi-Cuisine"]),
            ("Gokak Falls View Restaurant", "Gokak Highway, Belgaum", 4.4, 250, ["Snacks", "Fast Food"])
        ]
    },
    {
        "id_name": "nalgonda",
        "city": "Nalgonda",
        "region": "Telangana Deccan Heartland",
        "lat": 17.0577,
        "lng": 79.2684,
        "landmarks": ["Nalgonda Fort Hill", "Nagarjuna Sagar Dam Base", "Pangali Temple", "Clock Tower Nalgonda"],
        "dishes": ["Spicy Telangana Naatu Kodi", "Gongura Mutton Curry", "Nalgonda Biryani", "Jowar Ghatka", "Mirchi Bajji"],
        "restaurants": [
            ("Telangana Naatu Kodi House", "Clock Tower Road, Nalgonda", 4.8, 250, ["Telangana", "Non-Veg", "Spicy"]),
            ("Nagarjuna Sagar Dam View Cafe", "Dam Road, Nalgonda", 4.6, 200, ["Cafe", "Fish Fry", "Snacks"]),
            ("Nalgonda Biryani Hub", "Hyderabad Road, Nalgonda", 4.5, 300, ["Biryani", "Non-Veg"]),
            ("Hotel Mayuri Dining", "Station Road, Nalgonda", 4.3, 350, ["Multi-Cuisine", "South Indian"]),
            ("Pangali Temple Pure Veg Mess", "Temple Road, Nalgonda", 4.4, 120, ["Pure Veg", "Thali"])
        ]
    },
    {
        "id_name": "puri",
        "city": "Puri",
        "region": "Odisha Holy Coastal Dham",
        "lat": 19.8135,
        "lng": 85.8312,
        "landmarks": ["Shree Jagannath Temple", "Puri Golden Beach", "Swargadwar Market", "Konark Sun Temple Base"],
        "dishes": ["Abhada Ananda Bazar Mahaprasad", "Famous Puri Khaja", "Puri Beach Crab & Prawn Fry", "Chhena Poda"],
        "restaurants": [
            ("Jagannath Temple Ananda Bazar", "Temple Complex, Puri", 4.9, 100, ["Mahaprasad", "Pure Veg", "Sacred"]),
            ("Ganguram Sweets & Puri Khaja", "Swargadwar, Puri", 4.8, 120, ["Puri Khaja", "Chhena Poda", "Legendary"]),
            ("Puri Beach Seafood Shack", "Golden Beach Promenade, Puri", 4.7, 400, ["Seafood", "Prawn Fry"]),
            ("Wild Grass Restaurant", "VIP Road, Puri", 4.6, 600, ["Odia Cuisine", "Multi-Cuisine"]),
            ("Hotel Holiday Resort Dining", "Chakratirth Road, Puri", 4.5, 550, ["Fine Dining", "Chinese"])
        ]
    },
    {
        "id_name": "sambalpur",
        "city": "Sambalpur",
        "region": "Western Odisha Heartland",
        "lat": 21.4669,
        "lng": 83.9812,
        "landmarks": ["Samaleswari Temple", "Hirakud Dam Promenade", "Lean Tower of Huma", "VSSUT Burla Base"],
        "dishes": ["Famous Sambalpuri Sarsatia Sweet", "Pakala Bhata with Fish Fry", "Chhena Gaja", "Bara Ghuguni"],
        "restaurants": [
            ("Sarsatia Sweets House", "Main Market, Sambalpur", 4.9, 100, ["Sarsatia", "Sweets", "Legendary"]),
            ("Samaleswari Pure Veg Thali", "Temple Road, Sambalpur", 4.7, 150, ["Odia Thali", "Pure Veg"]),
            ("Hirakud Dam View Cafe", "Hirakud Promenade, Sambalpur", 4.6, 250, ["Cafe", "Snacks"]),
            ("Hotel Sheela Towers Dining", "VSS Marg, Sambalpur", 4.4, 500, ["Multi-Cuisine", "Chinese"]),
            ("Burla College Street Food", "University Road, Sambalpur", 4.5, 120, ["Bara Ghuguni", "Chaats"])
        ]
    },
    {
        "id_name": "motihari",
        "city": "Motihari",
        "region": "Champaran Mutton Heartland",
        "lat": 26.6469,
        "lng": 84.9089,
        "landmarks": ["George Orwell Birthplace Memorial", "Kesaria Stupa Base", "Moti Jheel Lake", "Main Market Motihari"],
        "dishes": ["Original Champaran Ahuna Handi Mutton", "Ahuna Chicken", "Litti Chokha", "Motihari Sweets", "Khaja"],
        "restaurants": [
            ("Original Champaran Ahuna Handi Mutton", "Main Market, Motihari", 4.9, 300, ["Champaran Mutton", "Legendary"]),
            ("Moti Jheel Lake Cafe", "Moti Jheel Promenade, Motihari", 4.6, 180, ["Cafe", "Fast Food"]),
            ("George Orwell Memorial Snacks", "Memorial Road, Motihari", 4.4, 100, ["Litti Chokha", "Street Food"]),
            ("Hotel Rajdhani Dining", "Station Road, Motihari", 4.3, 350, ["North Indian", "Chinese"]),
            ("Champaran Sweet Mart", "Bara Bazaar, Motihari", 4.5, 120, ["Sweets", "Khaja"])
        ]
    },
    {
        "id_name": "silchar",
        "city": "Silchar",
        "region": "Assam Barak Valley Capital",
        "lat": 24.8333,
        "lng": 92.7789,
        "landmarks": ["Barak Riverfront Promenade", "Khaspur Kachari Ruins", "Silchar NIT Base", "Goldighi Shopping Mall"],
        "dishes": ["Sylheti Fish Curry (Ilish & Ruhi)", "Assamese Pitha & Laru", "Barak Valley Pork Chukka", "Rasgulla"],
        "restaurants": [
            ("Sylheti Kitchen & Fish Curry", "Central Road, Silchar", 4.8, 300, ["Sylheti", "Assamese", "Fish Curry"]),
            ("Barak Riverfront Cafe", "Barak Promenade, Silchar", 4.6, 200, ["Cafe", "Snacks", "Tea"]),
            ("Hotel Plaza Dining", "Circuit House Road, Silchar", 4.4, 450, ["Multi-Cuisine", "Chinese"]),
            ("Silchar Sweet Mart", "Goldighi Mall Area, Silchar", 4.7, 120, ["Sweets", "Rasgulla"]),
            ("NIT Campus Food Corner", "NIT Road, Silchar", 4.5, 150, ["Student Snacks", "Momos"])
        ]
    },
    {
        "id_name": "jorhat",
        "city": "Jorhat",
        "region": "Assam Tea Capital",
        "lat": 26.7509,
        "lng": 94.2037,
        "landmarks": ["Tocklai Tea Research Institute", "Majuli River Island Ferry Gate", "Gymkhana Club Jorhat", "Garh Ali"],
        "dishes": ["Authentic Assamese Thali", "Assamese Duck Roast with Ash Gourd", "Bamboo Shoot Pork", "Pitha & Assam Tea"],
        "restaurants": [
            ("Assam Tea Estate Heritage Dining", "Tocklai Road, Jorhat", 4.8, 400, ["Assamese Thali", "Assam Tea"]),
            ("Majuli Ferry Gate River Kitchen", "Nimati Ghat Road, Jorhat", 4.7, 250, ["Fish Curry", "Duck Roast"]),
            ("Jorhat Gymkhana Heritage Club", "Club Road, Jorhat", 4.6, 600, ["Colonial", "Continental"]),
            ("Garh Ali Street Food Market", "Garh Ali, Jorhat", 4.5, 120, ["Momos", "Rolls", "Pitha"]),
            ("Hotel Grand Palace Dining", "AT Road, Jorhat", 4.4, 450, ["Multi-Cuisine", "Chinese"])
        ]
    },
    {
        "id_name": "dimapur",
        "city": "Dimapur",
        "region": "Nagaland Commercial Gateway",
        "lat": 25.9060,
        "lng": 93.7271,
        "landmarks": ["Kachari Ruins Monoliths", "Dimapur Night Market", "Triple Falls Base", "Hong Kong Market"],
        "dishes": ["Naga Smoked Pork with Axone & Bamboo Shoot", "Raja Mircha Chicken Curry", "Boiled Naga Veg", "Steamed Momos"],
        "restaurants": [
            ("Naga Kitchen Dimapur", "Hong Kong Market, Dimapur", 4.9, 350, ["Naga Traditional", "Smoked Pork", "Axone"]),
            ("Dimapur Night Market Food Street", "Night Market Zone, Dimapur", 4.8, 200, ["Street Food", "Momos", "Barbecue"]),
            ("Bamboo Shoot Family Dining", "Circular Road, Dimapur", 4.6, 400, ["Naga", "Chinese"]),
            ("Hotel Saramati Dining", "Supermarket Area, Dimapur", 4.4, 500, ["Multi-Cuisine", "Continental"]),
            ("Kachari Ruins Garden Cafe", "Kachari Ruins Road, Dimapur", 4.5, 180, ["Cafe", "Beverages"])
        ]
    },
    {
        "id_name": "diu",
        "city": "Diu",
        "region": "Diu Island Fort & Beaches",
        "lat": 20.7144,
        "lng": 70.9874,
        "landmarks": ["Diu Fort Citadel", "Nagoa Beach Promenade", "St Paul Church", "Gangeshwar Mahadev Rocks"],
        "dishes": ["Diu Portuguese Seafood Platter", "Lobster Thermidor", "Goan-Gujarati Fish Curry", "Chilled Beer Shacks"],
        "restaurants": [
            ("Nagoa Beach Shack & Bar", "Nagoa Beach, Diu", 4.8, 600, ["Seafood", "Lobster", "Beach Shack"]),
            ("Diu Fort View Portuguese Bistro", "Fort Road, Diu", 4.7, 550, ["Portuguese", "Seafood", "Cocktails"]),
            ("O Coqueiro Heritage Dining", "Main Bazaar, Diu", 4.6, 400, ["Goan-Gujarati", "Seafood"]),
            ("Gangeshwar Rock Side Cafe", "Fudam, Diu", 4.5, 250, ["Snacks", "Beverages"]),
            ("Radhika Beach Resort Canteen", "Nagoa Promenade, Diu", 4.4, 700, ["Fine Dining", "Multi-Cuisine"])
        ]
    }
]

output_dir = r"c:\Users\Ankit\Desktop\khana-e-khazana\src\data"
base_id = 500000

for city_info in CITIES_25:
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

print("All 25 missing city datasets generated successfully!")
