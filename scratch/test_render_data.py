import json, glob

files = glob.glob('src/data/*.json')
print(f"Testing {len(files)} files for property completeness...")

broken = []
for fpath in files:
    with open(fpath, 'r', encoding='utf-8') as f:
        data = json.load(f)

    for idx, r in enumerate(data):
        missing = []
        for key in ['id', 'name', 'latitude', 'longitude', 'area', 'city', 'region', 'cost', 'rating', 'cuisines', 'images']:
            if key not in r or r[key] is None:
                missing.append(key)
        if missing:
            broken.append((fpath, idx, r.get('name'), missing))

print(f"Total venues with missing critical keys: {len(broken)}")
if broken:
    for b in broken[:10]:
        print(b)
