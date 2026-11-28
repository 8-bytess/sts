import os
import re

print("=== VERIFYING CLONED WEBSITE ===")

pages = [
    "index.html",
    "our-story/index.html",
    "why-choose-us/index.html",
    "home-staging/index.html",
    "staging-portfolio/index.html",
    "interior-design-services/index.html",
    "seattle-interior-design/index.html",
    "before-after/index.html",
    "testimonials/index.html",
    "awards/index.html",
    "press/index.html",
    "videos/index.html",
    "design-blog/index.html",
    "blog/index.html",
    "working-with-builders/index.html",
    "schedule-a-consult/index.html",
    "freeconsultation/index.html",
    "contact/index.html",
    "senior-designer/index.html",
    "designer-employment-position/index.html",
    "privacy-policy/index.html",
    "disclaimer/index.html",
    "thanks/index.html",
    "home-new-2/index.html",
    "category/before-and-after/index.html",
    "category/benefits-of-staging-a-home/index.html",
    "category/home-staging/index.html",
    "category/interior-design/index.html",
    "category/real-estate/index.html"
]

all_pages_exist = True
for p in pages:
    norm = os.path.normpath(p)
    if os.path.exists(norm) and os.path.getsize(norm) > 1000:
        print(f" [PASS] {p} ({os.path.getsize(norm):,} bytes)")
    else:
        print(f" [FAIL] {p} missing or empty!")
        all_pages_exist = False

print("\n--- Checking Asset References in index.html ---")
with open("index.html", "r", encoding="utf-8") as f:
    home_html = f.read()

# Check stylesheets
css_links = re.findall(r'<link[^>]+rel=[\'"]stylesheet[\'"][^>]+href=[\'"]([^\'"]+)[\'"]', home_html, re.I)
missing_css = 0
for c in css_links:
    clean_c = c.split('?')[0].lstrip('/')
    if clean_c.startswith('http'):
        continue
    if not os.path.exists(clean_c):
        print(f"  Missing CSS: {clean_c}")
        missing_css += 1
if missing_css == 0:
    print(f"  All {len(css_links)} local stylesheets in index.html verified present!")

# Check scripts
js_links = re.findall(r'<script[^>]+src=[\'"]([^\'"]+)[\'"]', home_html, re.I)
missing_js = 0
for s in js_links:
    clean_s = s.split('?')[0].lstrip('/')
    if clean_s.startswith('http'):
        continue
    if not os.path.exists(clean_s):
        print(f"  Missing JS: {clean_s}")
        missing_js += 1
if missing_js == 0:
    print(f"  All {len(js_links)} local scripts in index.html verified present!")

# Check images
img_srcs = re.findall(r'<img[^>]+src=[\'"]([^\'"]+)[\'"]', home_html, re.I)
missing_img = 0
for img in img_srcs:
    clean_img = img.split('?')[0].lstrip('/')
    if clean_img.startswith('http') or clean_img.startswith('data:'):
        continue
    if not os.path.exists(clean_img):
        print(f"  Missing IMG: {clean_img}")
        missing_img += 1
if missing_img == 0:
    print(f"  All {len(img_srcs)} images in index.html verified present!")
else:
    print(f"  {missing_img} images missing out of {len(img_srcs)}")

print("\n--- Summary ---")
print(f"All core pages exist: {all_pages_exist}")
