import glob
import json
import re

files = {f.replace('\\', '/'): f for f in glob.glob('src/data/*_restaurants.json')}

# 1. Get all city IDs from LandingHeroModal
hero_content = open('src/components/LandingHeroModal.jsx', encoding='utf-8').read()
cities_match = re.search(r'const CITIES = \[(.*?)\];', hero_content, re.DOTALL)
hero_cities = re.findall(r"id:\s*['\"](.*?)['\"]", cities_match.group(1))

# 2. Get all city IDs from Navbar
nav_content = open('src/components/Navbar.jsx', encoding='utf-8').read()
nav_cities = re.findall(r"id:\s*['\"](.*?)['\"]", nav_content)

all_city_ids = sorted(list(set(hero_cities + nav_cities)))

print(f"Total unique city IDs across UI: {len(all_city_ids)}")

failed_cities = []
empty_cities = []
region_mismatches = []

for city in all_city_ids:
    norm = re.sub(r'[^a-z0-9]', '', city.lower())
    expected_path = f'src/data/{norm}_restaurants.json'
    
    if expected_path not in files:
        failed_cities.append((city, norm, expected_path))
    else:
        # Load JSON and check content
        with open(files[expected_path], encoding='utf-8') as f:
            data = json.load(f)
            if len(data) == 0:
                empty_cities.append(city)
            else:
                # Check default region logic:
                def_region = 'All Delhi NCR' if city == 'Delhi' else f'All {city}'
                # Check if any restaurant has region
                regions = set(r.get('region') for r in data if r.get('region'))
                # Does region filter break?
                # In App.jsx: if (selectedRegion && !selectedRegion.startsWith('All '))
                # If selectedRegion is 'All ...', it bypasses filtering.
                # BUT what if selectedRegion was set to something else?

print(f"\n--- RESULTS ---")
print(f"Failed JSON load ({len(failed_cities)} cities): {failed_cities}")
print(f"Empty datasets ({len(empty_cities)} cities): {empty_cities}")

