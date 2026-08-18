import re

with open('src/components/LandingHeroModal.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

cities = re.findall(r'id:\s*[\'"](.*?)[\'"].*?name:\s*[\'"](.*?)[\'"].*?image:\s*[\'"](.*?)[\'"]', content, re.DOTALL)
print(f"Found {len(cities)} city cards in LandingHeroModal.jsx")
for cid, name, img in cities:
    print(f"{cid} ({name}) -> {img}")
