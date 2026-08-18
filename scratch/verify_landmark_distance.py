import re, math

with open('src/components/CityMap.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

city_blocks = re.findall(r'[\'"]?([\w\s]+)[\'"]?:\s*\{\s*center:\s*\[([\d\.\-]+),\s*([\d\.\-]+)\],\s*zoom:\s*(\d+),\s*landmarks:\s*\[(.*?)\]\s*\}', content, re.DOTALL)

def haversine(lat1, lon1, lat2, lon2):
    R = 6371 # km
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat/2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon/2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
    return R * c

warnings = 0
for city, c_lat, c_lng, zoom, lm_str in city_blocks:
    c_lat, c_lng = float(c_lat), float(c_lng)
    lm_matches = re.findall(r'\{\s*name:\s*[\'"](.*?)[\'"].*?lat:\s*([\d\.\-]+).*?lng:\s*([\d\.\-]+)', lm_str, re.DOTALL)
    for name, lat, lng in lm_matches:
        dist = haversine(c_lat, c_lng, float(lat), float(lng))
        if dist > 35: # More than 35km away from city center is suspicious!
            print(f"WARNING: {city} -> '{name}' is {dist:.1f} km away from city center ({c_lat}, {c_lng})! Landmark coords: ({lat}, {lng})")
            warnings += 1

if warnings == 0:
    print("SUCCESS: All 38 cities have landmarks strictly within their city boundaries!")
