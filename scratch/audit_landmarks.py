import re

with open('src/components/CityMap.jsx', 'r', encoding='utf-8') as f:
    city_map_content = f.read()

print("=== AUDITING ALL CITYMAP LANDMARKS ===")
city_blocks = re.findall(r'(\w+):\s*\{\s*center:\s*\[([\d\.\-]+),\s*([\d\.\-]+)\],\s*zoom:\s*(\d+),\s*landmarks:\s*\[(.*?)\]\s*\}', city_map_content, re.DOTALL)

for city, lat, lng, zoom, lm_str in city_blocks:
    lms = re.findall(r'name:\s*[\'"](.*?)[\'"]', lm_str)
    print(f"\nCity: {city} (Center: {lat}, {lng})")
    for lm in lms:
        print(f"  - {lm}")
