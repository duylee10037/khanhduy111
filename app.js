(function () {
    const tabs = document.querySelectorAll('.tab');
    const sections = /** @type {Record<string, HTMLElement>} */({
        home: document.getElementById('home'),
        support: document.getElementById('support')
    });

    // Gift image configurations
    const giftImages = {
        'vu-tru': 'images/vu-tru-modal.png',
        'birthday': 'images/birthday-modal.jpg',
        'thien-ha': 'images/thien-ha-modal.png'
    };

    // Gift instruction texts
    const giftInstructions = {
        'vu-tru': '📋 Quét Qr hoặc Copy dán lên Google: https://khanhduy.vercel.app/galaxy-viewer.html',
        'birthday': 'Coming Soon',
        'thien-ha': '📋 Quét Qr hoặc Copy dán lên Google: https://giangiungoc.vercel.app/galaxy-love.html'
    };

    function showSection(name) {
        Object.keys(sections).forEach(function (key) {
            const isTarget = key === name;
            sections[key].classList.toggle('hidden', !isTarget);
            const btn = document.querySelector('.tab[data-target="' + key + '"]');
            if (btn) {
                if (isTarget) {
                    btn.classList.add('active');
                    btn.setAttribute('aria-selected', 'true');
                } else {
                    btn.classList.remove('active');
                    btn.setAttribute('aria-selected', 'false');
                }
            }
        });
    }

    function syncFromHash() {
        const hash = location.hash.replace('#', '');
        if (hash === 'support') {
            showSection('support');
        } else {
            showSection('home');
        }
    }

    tabs.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const target = btn.getAttribute('data-target');
            if (target) {
                location.hash = target;
            }
        });
    });

    window.addEventListener('hashchange', syncFromHash);
    syncFromHash();

    // Simple Image Modal Functions
    window.openImageModal = function(giftType) {
        const modal = document.getElementById('image-modal');
        const modalImage = document.getElementById('modal-image');
        const modalTitle = document.getElementById('modal-title');
        const modalInstruction = document.getElementById('modal-instruction');
        
        // Set image source
        modalImage.src = giftImages[giftType];
        
        // Set modal title based on gift type
        const titles = {
            'vu-tru': 'Vũ Trụ Yêu Thương',
            'birthday': 'Happy Birthday',
            'thien-ha': 'Thiên Hà Tình Yêu'
        };
        modalTitle.textContent = titles[giftType];
        
        // Set instruction text based on gift type
        modalInstruction.textContent = giftInstructions[giftType];
        
        // Show modal
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    };

    window.closeImageModal = function() {
        const modal = document.getElementById('image-modal');
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    };

    // Close modal when clicking outside
    document.getElementById('image-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeImageModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeImageModal();
        }
    });
})();


