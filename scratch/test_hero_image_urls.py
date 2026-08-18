import re, urllib.request

with open('src/components/LandingHeroModal.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

city_cards = re.findall(r'id:\s*[\'"](.*?)[\'"].*?name:\s*[\'"](.*?)[\'"].*?image:\s*[\'"](.*?)[\'"]', content, re.DOTALL)
print(f"Testing image HTTP response for {len(city_cards)} city cards...\n")

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

broken_cities = []
for cid, cname, img_url in city_cards:
    try:
        req = urllib.request.Request(img_url, headers=headers)
        with urllib.request.urlopen(req, timeout=5) as response:
            if response.status != 200:
                print(f"[FAIL] {cid} ({cname}) -> Status {response.status}")
                broken_cities.append(cid)
            else:
                print(f"[OK] {cid}")
    except Exception as e:
        print(f"[FAIL] {cid} ({cname}) -> Error: {e}")
        broken_cities.append(cid)

print("\nBroken city cards:", broken_cities)
