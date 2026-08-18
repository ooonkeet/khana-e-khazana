import re

with open('src/components/LandingHeroModal.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

city_cards = re.findall(r'id:\s*[\'"](.*?)[\'"].*?name:\s*[\'"](.*?)[\'"].*?landmarks:\s*\[(.*?)\]', content, re.DOTALL)
print(f"Auditing {len(city_cards)} city card landmark lists in LandingHeroModal.jsx:\n")

for cid, name, lms_str in city_cards:
    lms = [l.strip().strip("'\"") for l in lms_str.split(',')]
    print(f"{cid} ({name}) -> {lms}")
