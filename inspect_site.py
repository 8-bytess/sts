import urllib.request
import json
import xml.etree.ElementTree as ET
import re

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

def get_url(url):
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=15) as resp:
            return resp.status, resp.read().decode('utf-8', errors='ignore')
    except Exception as e:
        return None, str(e)

print("--- Testing wp-json API ---")
status, data = get_url('https://www.seattlestagedtosell.com/wp-json/wp/v2/pages?per_page=100')
if status == 200:
    try:
        pages = json.loads(data)
        print(f"Found {len(pages)} pages via WP API:")
        for p in pages:
            print(f" - {p.get('id')}: {p.get('slug')} -> {p.get('link')}")
    except Exception as e:
        print(f"JSON decode error: {e}")
else:
    print(f"WP Pages status: {status}")

status, data = get_url('https://www.seattlestagedtosell.com/wp-json/wp/v2/posts?per_page=100')
if status == 200:
    try:
        posts = json.loads(data)
        print(f"Found {len(posts)} posts via WP API:")
        for p in posts:
            print(f" - {p.get('id')}: {p.get('slug')} -> {p.get('link')}")
    except Exception as e:
        print(f"JSON decode error: {e}")
else:
    print(f"WP Posts status: {status}")

print("\n--- Checking robots.txt ---")
status, robots = get_url('https://www.seattlestagedtosell.com/robots.txt')
print(f"Status: {status}\n{robots[:500] if robots else ''}")

print("\n--- Checking sitemaps ---")
for sm in ['sitemap_index.xml', 'wp-sitemap.xml', 'sitemap.xml']:
    status, sm_data = get_url(f'https://www.seattlestagedtosell.com/{sm}')
    print(f"{sm} status: {status}, length: {len(sm_data) if sm_data else 0}")
    if status == 200:
        urls = re.findall(r'<loc>(https?://[^<]+)</loc>', sm_data)
        print(f"  Sample locs ({len(urls)} found):", urls[:10])
