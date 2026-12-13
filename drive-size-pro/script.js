// Drive Size Pro 公式サイト用スクリプト

document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    initMobileMenu();
    initCarousel();
    initFaqAccordion();
    initHeroStatCounters();
});

/**
 * 言語切替（日本語 ⇄ English）の初期化・制御
 * - 初回訪問時はブラウザ設定言語に自動追従し、ボタンクリックで即座に日英全テキスト＆画像を切り替える
 */
function initLanguageSwitcher() {
    const STORAGE_KEY = 'driveSizeSiteLang';
    let saved = '';
    try {
        saved = localStorage.getItem(STORAGE_KEY) || '';
    } catch (_) {}

    let currentLang = (saved === 'ja' || saved === 'en')
        ? saved
        : (String(navigator.language || 'ja').toLowerCase().startsWith('ja') ? 'ja' : 'en');

    const applyLanguage = (lang) => {
        currentLang = lang === 'en' ? 'en' : 'ja';
        document.documentElement.lang = currentLang;

        // プレーンテキスト置換（data-ja / data-en）
        document.querySelectorAll('[data-ja][data-en]').forEach(el => {
            const val = el.getAttribute(currentLang === 'en' ? 'data-en' : 'data-ja');
            if (val !== null) el.textContent = val;
        });

        // HTML含む要素の置換（data-html-ja / data-html-en）
        document.querySelectorAll('[data-html-ja][data-html-en]').forEach(el => {
            const val = el.getAttribute(currentLang === 'en' ? 'data-html-en' : 'data-html-ja');
            if (val !== null) el.innerHTML = val;
        });

        // 日英スクリーンショットの切り替え（data-img-ja / data-img-en）
        document.querySelectorAll('img[data-img-ja][data-img-en]').forEach(img => {
            const nextSrc = img.getAttribute(currentLang === 'en' ? 'data-img-en' : 'data-img-ja');
            if (nextSrc && img.getAttribute('src') !== nextSrc) {
                img.setAttribute('src', nextSrc);
            }
            const nextAlt = img.getAttribute(currentLang === 'en' ? 'data-alt-en' : 'data-alt-ja');
            if (nextAlt) img.setAttribute('alt', nextAlt);
        });

        // 日英リンク先の切り替え（data-href-ja / data-href-en）
        document.querySelectorAll('a[data-href-ja][data-href-en]').forEach(link => {
            const nextHref = link.getAttribute(currentLang === 'en' ? 'data-href-en' : 'data-href-ja');
            if (nextHref) link.setAttribute('href', nextHref);
        });

        // 切替ボタンの表示を更新（今の反対言語を表示）
        document.querySelectorAll('.js-lang-toggle-btn').forEach(btn => {
            btn.textContent = currentLang === 'en' ? '🌐 日本語' : '🌐 EN';
            btn.setAttribute('aria-label', currentLang === 'en' ? '日本語に切り替え' : 'Switch to English');
        });

        // 統計数字（400万+ vs 4M+ 等）のターゲット更新
        document.querySelectorAll('.stat-number[data-target-ja][data-target-en]').forEach(el => {
            const tVal = el.getAttribute(currentLang === 'en' ? 'data-target-en' : 'data-target-ja');
            if (tVal !== null) {
                el.setAttribute('data-target', tVal);
                el.textContent = tVal;
            }
        });
    };

    applyLanguage(currentLang);

    document.querySelectorAll('.js-lang-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const next = currentLang === 'ja' ? 'en' : 'ja';
            try { localStorage.setItem(STORAGE_KEY, next); } catch (_) {}
            applyLanguage(next);
        });
    });
}

/**
 * モバイル向けハンバーガーメニューの開閉制御
 */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    if (!menuBtn || !mobileNav) return;

    menuBtn.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('active');
        menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // メニュー内リンクをクリックしたら自動で閉じる
    mobileNav.querySelectorAll('a, button').forEach(item => {
        item.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            menuBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

/**
 * スクリーンショットカルーセルのスライド切り替え制御
 */
function initCarousel() {
    const track = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsWrap = document.getElementById('carousel-dots');
    if (!track) return;

    const slides = Array.from(track.querySelectorAll('.carousel-slide'));
    if (slides.length === 0) return;

    let currentIndex = slides.findIndex(slide => slide.classList.contains('active'));
    if (currentIndex < 0) currentIndex = 0;

    // ドットナビゲーションを生成
    const dots = [];
    if (dotsWrap) {
        dotsWrap.innerHTML = '';
        slides.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'carousel-dot' + (idx === currentIndex ? ' active' : '');
            dot.setAttribute('aria-label', `Slide ${idx + 1}`);
            dot.addEventListener('click', () => showSlide(idx));
            dotsWrap.appendChild(dot);
            dots.push(dot);
        });
    }

    function showSlide(nextIdx) {
        currentIndex = (nextIdx + slides.length) % slides.length;
        slides.forEach((slide, idx) => {
            slide.classList.toggle('active', idx === currentIndex);
        });
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentIndex);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));
    }

    showSlide(currentIndex);
}

/**
 * FAQ アコーディオンの開閉制御
 */
function initFaqAccordion() {
    const questions = document.querySelectorAll('.faq-question');
    questions.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            if (!item) return;

            const isActive = item.classList.toggle('active');
            btn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
        });
    });
}

/**
 * ヒーローセクション内の統計数値カウントアップアニメーション
 */
function initHeroStatCounters() {
    const numbers = document.querySelectorAll('.stat-number[data-target]');
    numbers.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        if (isNaN(target)) return;
        if (target === 0) {
            el.textContent = '0';
            return;
        }

        const durationMs = 650;
        const startTime = performance.now();

        function step(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(target * eased));
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                const liveTarget = el.getAttribute('data-target');
                el.textContent = liveTarget || String(target);
            }
        }

        requestAnimationFrame(step);
    });
}
