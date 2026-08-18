import re

with open('src/components/FilterSidebar.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

city_blocks = re.findall(r'selectedCity === [\'"](.*?)[\'"]\)\s*\{\s*regions = \[(.*?)\];\s*popularAreas = \[(.*?)\];', content, re.DOTALL)
print(f"Auditing {len(city_blocks)} city blocks in FilterSidebar.jsx:\n")

for city, reg_str, area_str in city_blocks:
    areas = [a.strip().strip("'\"") for a in area_str.split(',')]
    print(f"{city} -> Popular Areas: {areas}")
