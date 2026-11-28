(function () {
    const instaPhotos = [
        { src: "/assets/images/2026/08/Web_29-1.jpg", alt: "Waterfront Luxury Living & Dining Staged by Seattle Staged To Sell" },
        { src: "/assets/images/2026/08/Web-16.jpg", alt: "Mercer Island Waterfront Staged Living Room" },
        { src: "/assets/images/2026/08/Web_1.jpg", alt: "Mercer Island Luxury Home Staging" },
        { src: "/assets/images/2025/05/Web_07.jpg", alt: "North Beach Seattle Mid-Century Modern Home" },
        { src: "/assets/images/2023/05/Web_19.jpg", alt: "Seattle Contemporary Residence Staging" },
        { src: "/assets/images/2023/08/RR-Johan-Living-BA.jpg", alt: "Before & After Transformation - Seattle Staged To Sell" }
    ];

    function renderFeed(container) {
        if (!container || container.querySelector('.ssts-instagram-feed')) return;
        // Check if Elfsight loaded its own content
        if (container.children.length > 0 && !container.hasAttribute('data-elfsight-app-lazy')) {
            return;
        }

        const feed = document.createElement('div');
        feed.className = 'ssts-instagram-feed';

        instaPhotos.forEach(photo => {
            const item = document.createElement('a');
            item.className = 'ssts-insta-item';
            item.href = 'https://www.instagram.com/seattlestagedtosell/';
            item.target = '_blank';
            item.rel = 'noopener noreferrer';
            item.setAttribute('aria-label', photo.alt);

            item.innerHTML = `
                <img src="${photo.src}" alt="${photo.alt}" loading="lazy" />
                <div class="ssts-insta-overlay">
                    <i class="ua-icon ua-icon-instagram" aria-hidden="true"></i>
                </div>
            `;
            feed.appendChild(item);
        });

        container.removeAttribute('data-elfsight-app-lazy');
        container.innerHTML = '';
        container.appendChild(feed);
    }

    function initFeeds() {
        const containers = document.querySelectorAll('[class*="elfsight-app-"]');
        containers.forEach(renderFeed);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFeeds);
    } else {
        initFeeds();
    }

    // Safety fallback in case Elfsight tries and fails asynchronously
    setTimeout(initFeeds, 1000);
})();
