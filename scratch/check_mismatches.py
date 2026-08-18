import re

hero_content = open('src/components/LandingHeroModal.jsx', encoding='utf-8').read()
cities_match = re.search(r'const CITIES = \[(.*?)\];', hero_content, re.DOTALL)
hero_ids = re.findall(r"id:\s*['\"](.*?)['\"]", cities_match.group(1))

map_content = open('src/components/CityMap.jsx', encoding='utf-8').read()
map_keys = set(re.findall(r"^\s*([A-Za-z0-9]+):\s*\{", map_content, re.MULTILINE))

nav_content = open('src/components/Navbar.jsx', encoding='utf-8').read()
nav_ids = re.findall(r"id:\s*['\"](.*?)['\"]", nav_content)

print(f"Hero IDs count: {len(hero_ids)}")
print(f"Navbar IDs count: {len(nav_ids)}")
print(f"CityMap Keys count: {len(map_keys)}")

missing_in_map = [c for c in hero_ids if c not in map_keys]
print(f"Hero IDs not exact match in CityMap keys: {missing_in_map}")

missing_in_hero = [c for c in nav_ids if c not in hero_ids]
print(f"Navbar IDs not in Hero IDs: {missing_in_hero}")
