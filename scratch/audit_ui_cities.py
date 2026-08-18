import glob
import re
import json

# 1. Find missing city in CityMap
hero_content = open('src/components/LandingHeroModal.jsx', encoding='utf-8').read()
cities_match = re.search(r'const CITIES = \[(.*?)\];', hero_content, re.DOTALL)
hero_ids = re.findall(r"id:\s*['\"](.*?)['\"]", cities_match.group(1))

map_content = open('src/components/CityMap.jsx', encoding='utf-8').read()
map_ids = set(re.findall(r"^\s*([A-Za-z0-9]+):\s*\{", map_content, re.MULTILINE))

missing_in_map = set(hero_ids) - map_ids
print(f"Missing in CityMap: {missing_in_map}")

# 2. Check Cafe cuisine across all 200 datasets
files = glob.glob('src/data/*_restaurants.json')
cafes_per_city = {}
no_cafes = []

for f in files:
    city_name = f.split('\\')[-1].split('/')[-1].replace('_restaurants.json', '')
    data = json.load(open(f, encoding='utf-8'))
    cafes = [r for r in data if any('cafe' in c.lower() or 'coffee' in c.lower() for c in r.get('cuisines', []))]
    cafes_per_city[city_name] = len(cafes)
    if len(cafes) == 0:
        no_cafes.append(city_name)

print(f"Cities with 0 cafes: {len(no_cafes)} -> {no_cafes[:10]}")
