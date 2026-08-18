import glob
import re

files = set(f.replace('\\', '/') for f in glob.glob('src/data/*_restaurants.json'))

content = open('src/components/LandingHeroModal.jsx', encoding='utf-8').read()
cities_match = re.search(r'const CITIES = \[(.*?)\];', content, re.DOTALL)
if cities_match:
    cities_str = cities_match.group(1)
    ids = re.findall(r"id:\s*['\"](.*?)['\"]", cities_str)
    
    missing = []
    for cid in ids:
        norm = re.sub(r'[^a-z0-9]', '', cid.lower())
        expected = f'src/data/{norm}_restaurants.json'
        if expected not in files:
            missing.append((cid, norm, expected))
            
    print(f"Total CITIES in LandingHeroModal: {len(ids)}")
    print(f"Missing JSON files ({len(missing)}): {missing}")

# Check CityMap
map_content = open('src/components/CityMap.jsx', encoding='utf-8').read()
map_cfg_match = re.search(r'const CITY_CONFIG = \{(.*?)\};', map_content, re.DOTALL)
if map_cfg_match:
    map_str = map_cfg_match.group(1)
    map_cities = re.findall(r"^\s*([A-Za-z0-9]+):\s*\{", map_str, re.MULTILINE)
    print(f"Total cities in CityMap CITY_CONFIG: {len(map_cities)}")
    missing_map = [c for c in map_cities if f"src/data/{c.lower()}_restaurants.json" not in files]
    print(f"CityMap cities missing dataset ({len(missing_map)}): {missing_map}")

# Check Navbar
nav_content = open('src/components/Navbar.jsx', encoding='utf-8').read()
nav_ids = re.findall(r"id:\s*['\"](.*?)['\"]", nav_content)
print(f"Total cities in Navbar pills: {len(nav_ids)}")
missing_nav = []
for cid in nav_ids:
    norm = re.sub(r'[^a-z0-9]', '', cid.lower())
    if f"src/data/{norm}_restaurants.json" not in files:
        missing_nav.append(cid)
print(f"Navbar cities missing dataset ({len(missing_nav)}): {missing_nav}")
