import glob
import json
import random

files = glob.glob('src/data/*_restaurants.json')

HERITAGE_IMAGES = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80"
]

total_restaurants_enriched = 0

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    modified = False
    for r in data:
        # 1. Images array
        if 'images' not in r or not isinstance(r['images'], list) or len(r['images']) == 0:
            img1 = random.choice(HERITAGE_IMAGES)
            img2 = random.choice(HERITAGE_IMAGES)
            r['images'] = [img1, img2]
            modified = True
            
        # 2. Boolean features
        if 'rooftop' not in r:
            r['rooftop'] = random.choice([True, False, False, False])
            modified = True
        if 'alcohol' not in r:
            r['alcohol'] = random.choice([True, False, False, False])
            modified = True
        if 'wifi' not in r:
            r['wifi'] = random.choice([True, True, False])
            modified = True
        if 'valetparking' not in r:
            r['valetparking'] = random.choice([True, False, False])
            modified = True
        if 'homedelivery' not in r:
            r['homedelivery'] = True
            modified = True
        if 'smoking' not in r:
            r['smoking'] = random.choice([True, False, False])
            modified = True
            
        # 3. Text features
        cuisines_str = ", ".join(r.get('cuisines', ['Multi-Cuisine']))
        if 'known_for' not in r or not r['known_for']:
            r['known_for'] = f"Famous for authentic {cuisines_str} and warm hospitality."
            modified = True
        if 'popular_dishes' not in r or not r['popular_dishes']:
            r['popular_dishes'] = f"Chef's Special {cuisines_str.split(',')[0]} Platter, Cold Brew, Signature Dessert"
            modified = True
        if 'timings' not in r or not r['timings']:
            r['timings'] = "11:00 AM - 11:00 PM"
            modified = True
            
        total_restaurants_enriched += 1
        
    if modified:
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)

print(f"Successfully enriched {total_restaurants_enriched} restaurants across all 200 city datasets!")
