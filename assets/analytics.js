/**
 * OS-G1 共通スクリプト（シェアボタン ＆ アクセス解析ローダー）
 *
 * アクセス解析を有効化するには、以下のいずれかを設定してプッシュしてください:
 * - Cloudflare Web Analytics（無料・Cookie不要・おすすめ）:
 *   CLOUDFLARE_BEACON_TOKEN にトークンを設定
 * - Google Analytics 4 (GA4):
 *   GA4_MEASUREMENT_ID に "G-XXXXXXXXXX" を設定
 *
 * いずれも空文字の間は外部通信を一切行いません。
 */
(function () {
    'use strict';

    const ANALYTICS_CONFIG = {
        CLOUDFLARE_BEACON_TOKEN: '', // 例: 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'
        GA4_MEASUREMENT_ID: ''       // 例: 'G-XXXXXXXXXX'
    };

    // 1. Cloudflare Web Analytics
    if (ANALYTICS_CONFIG.CLOUDFLARE_BEACON_TOKEN) {
        const cfScript = document.createElement('script');
        cfScript.defer = true;
        cfScript.src = 'https://static.cloudflareinsights.com/beacon.min.js';
        cfScript.setAttribute(
            'data-cf-beacon',
            JSON.stringify({ token: ANALYTICS_CONFIG.CLOUDFLARE_BEACON_TOKEN })
        );
        document.head.appendChild(cfScript);
    }

    // 2. Google Analytics 4 (GA4)
    if (ANALYTICS_CONFIG.GA4_MEASUREMENT_ID) {
        const gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src =
            'https://www.googletagmanager.com/gtag/js?id=' +
            encodeURIComponent(ANALYTICS_CONFIG.GA4_MEASUREMENT_ID);
        document.head.appendChild(gaScript);

        window.dataLayer = window.dataLayer || [];
        function gtag() {
            window.dataLayer.push(arguments);
        }
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', ANALYTICS_CONFIG.GA4_MEASUREMENT_ID, {
            anonymize_ip: true
        });
    }

    // 3. 共通シェアボタン（𝕏 / URLコピー）
    function initShareButtons() {
        document.querySelectorAll('.js-share-x').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const text = btn.getAttribute('data-share-text') || document.title;
                const url = btn.getAttribute('data-share-url') || window.location.href;
                const intentUrl =
                    'https://x.com/intent/tweet?text=' +
                    encodeURIComponent(text) +
                    '&url=' +
                    encodeURIComponent(url);
                window.open(intentUrl, '_blank', 'noopener,noreferrer,width=600,height=480');
            });
        });

        document.querySelectorAll('.js-copy-url').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const url = btn.getAttribute('data-copy-url') || window.location.href;
                const originalText = btn.textContent;
                const showCopied = function () {
                    btn.textContent = '✅ コピーしました';
                    setTimeout(function () {
                        btn.textContent = originalText;
                    }, 1800);
                };

                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(url).then(showCopied).catch(function () {
                        window.prompt('URLをコピーしてください:', url);
                    });
                } else {
                    window.prompt('URLをコピーしてください:', url);
                }
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initShareButtons);
    } else {
        initShareButtons();
    }
})();
