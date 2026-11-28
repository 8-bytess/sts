import urllib.request
import re
import json

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

def fetch(url):
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read().decode('utf-8', errors='ignore')

# 1. Fetch page-sitemap.xml
page_sm = fetch('https://www.seattlestagedtosell.com/page-sitemap.xml')
pages = re.findall(r'<loc>(https?://[^<]+)</loc>', page_sm)
print(f"Total pages in page-sitemap.xml: {len(pages)}")
for p in pages:
    print("Page:", p)

# 2. Fetch Homepage HTML
home_html = fetch('https://www.seattlestagedtosell.com/')
with open('home_original.html', 'w', encoding='utf-8') as f:
    f.write(home_html)
print(f"Homepage HTML length: {len(home_html)}")

# Check theme & stylesheets
css_links = re.findall(r'<link[^>]+rel=[\'"]stylesheet[\'"][^>]+href=[\'"]([^\'"]+)[\'"]', home_html, re.I)
print(f"\nStylesheets ({len(css_links)}):")
for c in css_links:
    print("CSS:", c)

# Check theme name
themes = re.findall(r'/wp-content/themes/([^/]+)/', home_html)
print("\nThemes referenced:", set(themes))

# Check plugins referenced
plugins = re.findall(r'/wp-content/plugins/([^/]+)/', home_html)
print("Plugins referenced:", set(plugins))

# Check menus / navigation
nav_matches = re.findall(r'(<nav[^>]*>.*?</nav>)', home_html, re.DOTALL | re.I)
print(f"\nNav tags count: {len(nav_matches)}")

# Check header
header_match = re.search(r'(<header[^>]*>.*?</header>)', home_html, re.DOTALL | re.I)
if header_match:
    print(f"Header length: {len(header_match.group(1))}")

# Check footer
footer_match = re.search(r'(<footer[^>]*>.*?</footer>)', home_html, re.DOTALL | re.I)
if footer_match:
    print(f"Footer length: {len(footer_match.group(1))}")
