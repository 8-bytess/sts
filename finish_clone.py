import os
import re
import time
import urllib.request
import urllib.parse
from concurrent.futures import ThreadPoolExecutor, as_completed

BASE_HOST = "www.seattlestagedtosell.com"
BASE_URL = f"https://{BASE_HOST}"

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

PAGES_TO_CLONE = [
    # Main pages
    "https://www.seattlestagedtosell.com/",
    "https://www.seattlestagedtosell.com/our-story/",
    "https://www.seattlestagedtosell.com/why-choose-us/",
    "https://www.seattlestagedtosell.com/home-staging/",
    "https://www.seattlestagedtosell.com/staging-portfolio/",
    "https://www.seattlestagedtosell.com/interior-design-services/",
    "https://www.seattlestagedtosell.com/seattle-interior-design/",
    "https://www.seattlestagedtosell.com/before-after/",
    "https://www.seattlestagedtosell.com/testimonials/",
    "https://www.seattlestagedtosell.com/awards/",
    "https://www.seattlestagedtosell.com/press/",
    "https://www.seattlestagedtosell.com/videos/",
    "https://www.seattlestagedtosell.com/design-blog/",
    "https://www.seattlestagedtosell.com/blog/",
    "https://www.seattlestagedtosell.com/working-with-builders/",
    "https://www.seattlestagedtosell.com/schedule-a-consult/",
    "https://www.seattlestagedtosell.com/freeconsultation/",
    "https://www.seattlestagedtosell.com/contact/",
    "https://www.seattlestagedtosell.com/senior-designer/",
    "https://www.seattlestagedtosell.com/designer-employment-position/",
    "https://www.seattlestagedtosell.com/privacy-policy/",
    "https://www.seattlestagedtosell.com/disclaimer/",
    "https://www.seattlestagedtosell.com/thanks/",
    "https://www.seattlestagedtosell.com/home-new-2/",
    # Recent / Featured posts
    "https://www.seattlestagedtosell.com/shirin-sarikhani-fixr-top-50-expert-home-staging/",
    "https://www.seattlestagedtosell.com/prepare-your-home-open-house/",
    "https://www.seattlestagedtosell.com/mixing-old-and-new-pieces/",
    "https://www.seattlestagedtosell.com/home-warranties/",
    "https://www.seattlestagedtosell.com/tips-moving-blind-another-state/",
    "https://www.seattlestagedtosell.com/design-basement-bar/",
    "https://www.seattlestagedtosell.com/questions-hiring-interior-designer/",
    "https://www.seattlestagedtosell.com/smart-technology-upgrades/",
    "https://www.seattlestagedtosell.com/selling-buyers-market/",
    "https://www.seattlestagedtosell.com/investing-home-staging-2/",
    "https://www.seattlestagedtosell.com/attic-space-ideas/",
    "https://www.seattlestagedtosell.com/selling-success/",
    "https://www.seattlestagedtosell.com/why-hire-professional-home-stager/",
    "https://www.seattlestagedtosell.com/staging-house-helps-sell/",
    "https://www.seattlestagedtosell.com/sustainable-design-2023/",
    # Key categories
    "https://www.seattlestagedtosell.com/category/before-and-after/",
    "https://www.seattlestagedtosell.com/category/benefits-of-staging-a-home/",
    "https://www.seattlestagedtosell.com/category/home-staging/",
    "https://www.seattlestagedtosell.com/category/interior-design/",
    "https://www.seattlestagedtosell.com/category/real-estate/"
]

VALID_EXTENSIONS = (
    '.css', '.js', '.png', '.jpg', '.jpeg', '.gif', '.webp',
    '.svg', '.woff', '.woff2', '.ttf', '.eot', '.ico', '.mp4'
)

def fetch_url(url, retries=3):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=20) as resp:
                return resp.read()
        except urllib.error.HTTPError as e:
            if e.code == 429:
                sleep_time = 3 + attempt * 2
                print(f"  [429 Rate Limit] Sleeping {sleep_time}s on {url}")
                time.sleep(sleep_time)
            elif e.code == 404:
                return None
            else:
                time.sleep(1)
        except Exception as e:
            time.sleep(1)
    return None

def url_to_local_path(url, is_page=False):
    parsed = urllib.parse.urlparse(url)
    path = parsed.path
    if not path or path == '/':
        return "index.html"
    path = path.lstrip('/')
    if is_page:
        if path.endswith('.html') or path.endswith('.htm'):
            return path
        if path.endswith('/'):
            path = path[:-1]
        return os.path.join(path, "index.html")
    else:
        # Strip query param if any
        return path

def save_file(rel_path, data):
    norm_path = os.path.normpath(rel_path)
    d = os.path.dirname(norm_path)
    if d:
        parts = d.split(os.sep)
        curr = ""
        for p in parts:
            curr = os.path.join(curr, p) if curr else p
            if os.path.isfile(curr):
                try:
                    os.remove(curr)
                except Exception:
                    pass
        os.makedirs(d, exist_ok=True)
    with open(norm_path, 'wb') as f:
        f.write(data)

def is_valid_asset_url(u):
    if not u or not isinstance(u, str):
        return False
    if any(c in u for c in ['<', '>', '"', "'", ' ', '{', '}', '[', ']', ';', '`']):
        return False
    parsed = urllib.parse.urlparse(u)
    if parsed.scheme not in ('http', 'https'):
        return False
    if parsed.netloc != BASE_HOST:
        return False
    path = parsed.path.lower()
    if path.endswith(VALID_EXTENSIONS):
        return True
    if '/wp-content/' in path or '/wp-includes/' in path:
        return True
    return False

def extract_assets(html_text, base_page_url):
    assets = set()
    # 1. src / href / data-src
    for m in re.finditer(r'''(?:src|href|data-src|data-lazy-src)=["']([^"']+)["']''', html_text, re.I):
        val = m.group(1).strip()
        if not val or val.startswith('data:') or val.startswith('javascript:') or val.startswith('#'):
            continue
        full_url = urllib.parse.urljoin(base_page_url, val)
        if is_valid_asset_url(full_url):
            assets.add(full_url)
            
    # 2. srcset
    for m in re.finditer(r'''(?:srcset|data-srcset)=["']([^"']+)["']''', html_text, re.I):
        srcset = m.group(1).strip()
        parts = srcset.split(',')
        for p in parts:
            url_part = p.strip().split()[0] if p.strip() else ""
            if url_part:
                full_url = urllib.parse.urljoin(base_page_url, url_part)
                if is_valid_asset_url(full_url):
                    assets.add(full_url)

    # 3. CSS url(...)
    for m in re.finditer(r'''url\(\s*['"]?([^'")]+)['"]?\s*\)''', html_text, re.I):
        val = m.group(1).strip()
        if not val or val.startswith('data:') or val.startswith('#'):
            continue
        full_url = urllib.parse.urljoin(base_page_url, val)
        if is_valid_asset_url(full_url):
            assets.add(full_url)
            
    return assets

def rewrite_page_html(html_text):
    html = html_text
    
    # 1. Replace domain wp-content & wp-includes with root relative
    html = re.sub(r'https?://www\.seattlestagedtosell\.com/wp-content/', '/wp-content/', html)
    html = re.sub(r'https?://www\.seattlestagedtosell\.com/wp-includes/', '/wp-includes/', html)
    html = re.sub(r'//www\.seattlestagedtosell\.com/wp-content/', '/wp-content/', html)
    html = re.sub(r'//www\.seattlestagedtosell\.com/wp-includes/', '/wp-includes/', html)
    
    # 2. Replace internal page links to local paths
    for page in PAGES_TO_CLONE:
        parsed = urllib.parse.urlparse(page)
        p_path = parsed.path or "/"
        html = re.sub(rf'https?://www\.seattlestagedtosell\.com{p_path}', p_path, html)
        html = re.sub(rf'//www\.seattlestagedtosell\.com{p_path}', p_path, html)

    # 3. Clean remaining domain links
    html = re.sub(r'https?://www\.seattlestagedtosell\.com/', '/', html)
    html = re.sub(r'//www\.seattlestagedtosell\.com/', '/', html)

    return html

def main():
    print("=== FINISHING SEATTLE STAGED TO SELL CLONE ===")
    all_assets = set()
    pages_html = {}
    
    print("\n--- 1. Fetching, Rewriting and Saving all Pages ---")
    for idx, page_url in enumerate(PAGES_TO_CLONE):
        rel_page_path = url_to_local_path(page_url, is_page=True)
        # Check if already saved and valid
        if os.path.exists(rel_page_path) and os.path.getsize(rel_page_path) > 1000:
            with open(rel_page_path, 'r', encoding='utf-8', errors='ignore') as f:
                raw_text = f.read()
            print(f"[{idx+1}/{len(PAGES_TO_CLONE)}] (From local) {page_url} -> {rel_page_path}")
            pages_html[page_url] = raw_text
            all_assets.update(extract_assets(raw_text, page_url))
            continue

        print(f"[{idx+1}/{len(PAGES_TO_CLONE)}] Fetching {page_url}...")
        data = fetch_url(page_url)
        if data:
            raw_text = data.decode('utf-8', errors='ignore')
            pages_html[page_url] = raw_text
            all_assets.update(extract_assets(raw_text, page_url))
            
            # Immediately rewrite and save to disk
            rewritten = rewrite_page_html(raw_text)
            save_file(rel_page_path, rewritten.encode('utf-8'))
            print(f"  -> Saved {rel_page_path} ({len(rewritten)} chars)")
        else:
            print(f"  -> FAILED to fetch {page_url}")
        time.sleep(0.3)

    print(f"\nTotal unique clean assets to verify: {len(all_assets)}")

    # Check which assets are missing
    missing_assets = []
    for u in all_assets:
        lp = url_to_local_path(u)
        if not os.path.exists(lp) or os.path.getsize(lp) == 0:
            missing_assets.append(u)

    print(f"Assets already on disk: {len(all_assets) - len(missing_assets)}")
    print(f"Missing assets to download: {len(missing_assets)}")

    # Download missing assets with gentle concurrency
    def download_one(asset_url):
        data = fetch_url(asset_url)
        if data:
            lp = url_to_local_path(asset_url)
            save_file(lp, data)
            return True
        return False

    downloaded = 0
    failed = 0
    if missing_assets:
        with ThreadPoolExecutor(max_workers=3) as executor:
            futures = {executor.submit(download_one, u): u for u in missing_assets}
            for fut in as_completed(futures):
                res = fut.result()
                if res:
                    downloaded += 1
                else:
                    failed += 1
                if (downloaded + failed) % 25 == 0 or (downloaded + failed) == len(missing_assets):
                    print(f"  Asset progress: {downloaded + failed}/{len(missing_assets)} (Success: {downloaded}, Failed: {failed})")
                time.sleep(0.05)

    print(f"\nAsset download complete: {downloaded} downloaded, {failed} failed.")
    print("=== All HTML pages and assets saved successfully! ===")

if __name__ == '__main__':
    main()
