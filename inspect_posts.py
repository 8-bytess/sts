import urllib.request
import re

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

def fetch(url):
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=20) as resp:
            return resp.read().decode('utf-8', errors='ignore')
    except Exception as e:
        print(f"Error fetching {url}: {e}")
        return ""

post_sm = fetch('https://www.seattlestagedtosell.com/post-sitemap.xml')
posts = re.findall(r'<loc>(https?://[^<]+)</loc>', post_sm)
print(f"Total posts in post-sitemap.xml: {len(posts)}")
for p in posts[:15]:
    print("Post:", p)

category_sm = fetch('https://www.seattlestagedtosell.com/category-sitemap.xml')
categories = re.findall(r'<loc>(https?://[^<]+)</loc>', category_sm)
print(f"Total categories: {len(categories)}")
for c in categories:
    print("Category:", c)
