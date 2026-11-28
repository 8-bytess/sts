import os
import re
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

def fetch_url(url):
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=25) as resp:
            content = resp.read()
            return content
    except Exception as e:
        print(f"Error fetching {url}: {e}")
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
        # Asset path
        return path

def extract_assets(html_text, base_page_url):
    assets = set()
    
    # 1. src attributes
    for m in re.finditer(r'''(?:src|href|data-src|data-lazy-src)=["']([^"']+)["']''', html_text, re.I):
        val = m.group(1).strip()
        if not val or val.startswith('data:') or val.startswith('javascript:') or val.startswith('#'):
            continue
        full_url = urllib.parse.urljoin(base_page_url, val)
        parsed = urllib.parse.urlparse(full_url)
        if parsed.netloc == BASE_HOST or 'wp-content' in parsed.path or 'wp-includes' in parsed.path:
            # Strip query params for file saving, but keep url
            assets.add(full_url)
            
    # 2. srcset
    for m in re.finditer(r'''(?:srcset|data-srcset)=["']([^"']+)["']''', html_text, re.I):
        srcset = m.group(1).strip()
        parts = srcset.split(',')
        for p in parts:
            url_part = p.strip().split()[0] if p.strip() else ""
            if url_part:
                full_url = urllib.parse.urljoin(base_page_url, url_part)
                parsed = urllib.parse.urlparse(full_url)
                if parsed.netloc == BASE_HOST or 'wp-content' in parsed.path or 'wp-includes' in parsed.path:
                    assets.add(full_url)

    # 3. CSS url(...)
    for m in re.finditer(r'''url\(\s*['"]?([^'")]+)['"]?\s*\)''', html_text, re.I):
        val = m.group(1).strip()
        if not val or val.startswith('data:') or val.startswith('#'):
            continue
        full_url = urllib.parse.urljoin(base_page_url, val)
        parsed = urllib.parse.urlparse(full_url)
        if parsed.netloc == BASE_HOST or 'wp-content' in parsed.path or 'wp-includes' in parsed.path:
            assets.add(full_url)
            
    return assets

def extract_css_assets(css_text, css_url):
    assets = set()
    for m in re.finditer(r'''url\(\s*['"]?([^'")]+)['"]?\s*\)''', css_text, re.I):
        val = m.group(1).strip()
        if not val or val.startswith('data:') or val.startswith('#'):
            continue
        full_url = urllib.parse.urljoin(css_url, val)
        parsed = urllib.parse.urlparse(full_url)
        if parsed.netloc == BASE_HOST or 'wp-content' in parsed.path or 'wp-includes' in parsed.path:
            assets.add(full_url)
    return assets

def save_file(rel_path, data):
    norm_path = os.path.normpath(rel_path)
    os.makedirs(os.path.dirname(norm_path), exist_ok=True)
    with open(norm_path, 'wb') as f:
        f.write(data)

def rewrite_page_html(html_text):
    # Replace absolute URLs of domain with relative paths
    # Replace https://www.seattlestagedtosell.com/ or http://...
    html = html_text
    
    # Replace canonical and links
    html = re.sub(r'https?://www\.seattlestagedtosell\.com/wp-content/', '/wp-content/', html)
    html = re.sub(r'https?://www\.seattlestagedtosell\.com/wp-includes/', '/wp-includes/', html)
    html = re.sub(r'//www\.seattlestagedtosell\.com/wp-content/', '/wp-content/', html)
    html = re.sub(r'//www\.seattlestagedtosell\.com/wp-includes/', '/wp-includes/', html)
    
    # Internal page navigation links
    for page in PAGES_TO_CLONE:
        parsed = urllib.parse.urlparse(page)
        p_path = parsed.path
        if not p_path:
            p_path = "/"
        # Replace full URL
        html = re.sub(rf'https?://www\.seattlestagedtosell\.com{p_path}', p_path, html)
        html = re.sub(rf'//www\.seattlestagedtosell\.com{p_path}', p_path, html)

    # General domain replace for remaining internal links
    html = re.sub(r'https?://www\.seattlestagedtosell\.com/', '/', html)
    html = re.sub(r'//www\.seattlestagedtosell\.com/', '/', html)

    return html

def main():
    print(f"=== Starting clone of Seattle Staged To Sell ===")
    print(f"Total pages to clone: {len(PAGES_TO_CLONE)}")
    
    all_assets = set()
    pages_html = {}
    
    print("\n--- Step 1: Downloading all HTML pages ---")
    for idx, page_url in enumerate(PAGES_TO_CLONE):
        print(f"[{idx+1}/{len(PAGES_TO_CLONE)}] Fetching {page_url}...")
        raw_data = fetch_url(page_url)
        if raw_data:
            text = raw_data.decode('utf-8', errors='ignore')
            pages_html[page_url] = text
            assets = extract_assets(text, page_url)
            all_assets.update(assets)
            print(f"  -> Got {len(text)} bytes, found {len(assets)} assets on page")
        else:
            print(f"  -> FAILED to fetch {page_url}")

    print(f"\nTotal unique assets discovered from HTML pages: {len(all_assets)}")

    # Step 2: Download CSS files first to discover fonts and images in CSS
    print("\n--- Step 2: Analyzing CSS assets for fonts and images ---")
    css_urls = [u for u in all_assets if urllib.parse.urlparse(u).path.endswith('.css')]
    print(f"Found {len(css_urls)} CSS stylesheets to inspect")
    
    for css_url in css_urls:
        css_data = fetch_url(css_url)
        if css_data:
            rel_path = url_to_local_path(css_url)
            save_file(rel_path, css_data)
            try:
                css_text = css_data.decode('utf-8', errors='ignore')
                extra_assets = extract_css_assets(css_text, css_url)
                all_assets.update(extra_assets)
            except Exception as e:
                pass

    print(f"Total unique assets after scanning CSS: {len(all_assets)}")

    # Step 3: Concurrently download all assets (images, js, fonts)
    print("\n--- Step 3: Downloading all assets concurrently ---")
    downloaded_count = 0
    failed_count = 0

    def download_asset(asset_url):
        parsed = urllib.parse.urlparse(asset_url)
        rel_path = url_to_local_path(asset_url)
        if os.path.exists(rel_path) and os.path.getsize(rel_path) > 0:
            return True, asset_url
        data = fetch_url(asset_url)
        if data:
            save_file(rel_path, data)
            return True, asset_url
        return False, asset_url

    with ThreadPoolExecutor(max_workers=8) as executor:
        futures = {executor.submit(download_asset, u): u for u in all_assets}
        for future in as_completed(futures):
            success, u = future.result()
            if success:
                downloaded_count += 1
            else:
                failed_count += 1
            if (downloaded_count + failed_count) % 25 == 0 or (downloaded_count + failed_count) == len(all_assets):
                print(f"  Progress: {downloaded_count + failed_count}/{len(all_assets)} (Success: {downloaded_count}, Failed: {failed_count})")

    # Step 4: Rewrite HTML pages and save locally
    print("\n--- Step 4: Saving rewritten HTML pages ---")
    for page_url, html_text in pages_html.items():
        rel_path = url_to_local_path(page_url, is_page=True)
        rewritten_html = rewrite_page_html(html_text)
        save_file(rel_path, rewritten_html.encode('utf-8'))
        print(f"  Saved page -> {rel_path}")

    print("\n=== Clone Complete! ===")

if __name__ == '__main__':
    main()
