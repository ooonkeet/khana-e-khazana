import re

files_to_check = [
    'src/App.jsx',
    'src/components/LandingHeroModal.jsx',
    'src/components/FilterSidebar.jsx',
    'src/components/CityMap.jsx',
    'src/components/Navbar.jsx'
]

for filepath in files_to_check:
    content = open(filepath, encoding='utf-8').read()
    
    # Check React imports
    react_import_match = re.search(r"import React,\s*\{([^}]+)\}\s*from\s*['\"]react['\"]", content)
    react_symbols = set()
    if react_import_match:
        react_symbols = set(s.strip() for s in react_import_match.group(1).split(','))
        
    for sym in ['useState', 'useEffect', 'useMemo', 'useRef', 'useCallback']:
        if sym in content and sym not in react_symbols and 'React.' + sym not in content:
            print(f"WARNING: {sym} used in {filepath} but not imported from react!")
            
    # Check Lucide imports
    lucide_match = re.search(r"import\s*\{([^}]+)\}\s*from\s*['\"]lucide-react['\"]", content)
    lucide_symbols = set()
    if lucide_match:
        lucide_symbols = set(s.strip() for s in lucide_match.group(1).split(','))
        
    # Check common icons
    common_icons = ['Search', 'Map', 'Filter', 'Sparkles', 'SlidersHorizontal', 'Compass', 'ArrowRight', 'Building2', 'Utensils', 'Star', 'CheckCircle2', 'ChevronRight', 'Layers', 'Bookmark']
    for icon in common_icons:
        # Check if icon tag used like <Icon
        if re.search(r'<' + icon + r'[\s/>]', content) and icon not in lucide_symbols:
            print(f"WARNING: Icon <{icon}> used in {filepath} but not imported from lucide-react!")

print("Check completed!")
