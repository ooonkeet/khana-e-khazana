import json, glob, os, math

files = glob.glob('src/data/*.json')
print(f"Found {len(files)} city dataset files.")

all_valid = True
for fpath in sorted(files):
    city_filename = os.path.basename(fpath).replace('_restaurants.json', '')
    with open(fpath, 'r', encoding='utf-8') as f:
        data = json.load(f)

    # Check for invalid images, mismatched city names
    broken_imgs = 0
    mismatched_cities = 0
    out_of_bounds = 0

    for r in data:
        # Check image relevance/validity
        for img in r.get('images', []):
            if not img or not img.startswith('http'):
                broken_imgs += 1
        
        # Check city field
        r_city = r.get('city', '').lower()
        if city_filename not in r_city and r_city not in city_filename:
            mismatched_cities += 1

    print(f"[{city_filename.upper()}] Count: {len(data)} | Broken Imgs: {broken_imgs} | City Mismatches: {mismatched_cities}")
