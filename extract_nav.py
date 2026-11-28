import re

with open('home_original.html', 'r', encoding='utf-8') as f:
    html = f.read()

for nav in re.findall(r'<nav[^>]*>.*?</nav>', html, re.DOTALL):
    print("--- NAV FOUND ---")
    links = re.findall(r'<a[^>]+href=[\'"]([^\'"]+)[\'"][^>]*>(.*?)</a>', nav, re.DOTALL)
    for href, text in links:
        clean_text = re.sub(r'<[^>]+>', '', text).strip()
        print(f"  {clean_text} -> {href}")
