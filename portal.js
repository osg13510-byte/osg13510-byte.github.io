/* =====================================================
   OS-G1 総合ポータル 描画スクリプト
   data/projects.json を読み込み、一覧・進捗バー・更新履歴を描画
   ===================================================== */

(() => {
    const STATUS_LABELS = {
        live: { ja: '公開中', en: 'Live', icon: '🟢' },
        beta: { ja: 'ベータ版', en: 'Beta', icon: '🔵' },
        wip: { ja: '開発中', en: 'In Progress', icon: '🟡' },
        lab: { ja: '研究開発', en: 'R&D Lab', icon: '🟣' }
    };

    const UI_TEXT = {
        ja: {
            heroBadge: 'OS-G1 公式ポータル & 進捗ボード',
            heroTitleA: '作って、動かして、',
            heroTitleB: '進捗を見える化する。',
            heroDesc: 'Drive Size Pro シリーズ（拡張機能・Windows・Android）をはじめ、全国公開中の「3Dキューブバトル＆攻略」や Ninja-Viewer など、OS-G1 が制作しているアプリの公式ハブです。',
            ctaApps: 'プロジェクト一覧を見る',
            ctaDsp: 'Drive Size Pro へ',
            ctaBoard: '総合掲示板',
            statTotal: '登録プロジェクト',
            statLive: '公開中',
            statActive: 'ベータ / 開発中',
            statLab: '研究開発',
            secProjects: 'プロジェクト一覧 & 進捗',
            secProjectsSub: 'data/projects.json から自動生成しています。アプリが増えてもここへ1件足すだけで反映されます。',
            filterAll: 'すべて',
            filterLive: '公開中',
            filterActive: 'ベータ / 開発中',
            filterLab: '研究開発',
            progressLabel: '進捗',
            updatedLabel: '最終更新',
            localOnly: '※ローカルで開発・検証中のプロジェクトです',
            secUpdates: '最近の進捗ログ',
            secUpdatesSub: '各プロジェクトの最新リリース・開発トピック',
            navApps: 'プロジェクト',
            navUpdates: '更新ログ',
            navBoard: '掲示板',
            loadError: 'プロジェクトデータの読み込みに失敗しました。HTTP サーバー経由（または GitHub Pages 上）で開いてください。'
        },
        en: {
            heroBadge: 'OS-G1 Official Portal & Progress Board',
            heroTitleA: 'Build, ship, and',
            heroTitleB: 'track every milestone.',
            heroDesc: 'The central hub for OS-G1 apps including the Drive Size Pro Suite (Chrome Extension, Windows, Android), Ninja-Viewer, and Rubik\'s Cube Solver.',
            ctaApps: 'Browse Projects',
            ctaDsp: 'Go to Drive Size Pro',
            ctaBoard: 'Community Board',
            statTotal: 'Projects',
            statLive: 'Live',
            statActive: 'Beta / In Progress',
            statLab: 'R&D Lab',
            secProjects: 'Projects & Progress',
            secProjectsSub: 'Rendered dynamically from data/projects.json so new apps can be added with a single entry.',
            filterAll: 'All',
            filterLive: 'Live',
            filterActive: 'Beta / WIP',
            filterLab: 'R&D Lab',
            progressLabel: 'Progress',
            updatedLabel: 'Updated',
            localOnly: 'Local prototype / research project',
            secUpdates: 'Recent Updates',
            secUpdatesSub: 'Latest releases and development highlights across projects',
            navApps: 'Projects',
            navUpdates: 'Updates',
            navBoard: 'Community',
            loadError: 'Failed to load project data. Please open this page via an HTTP server or GitHub Pages.'
        }
    };

    let currentLang = navigator.language && navigator.language.startsWith('ja') ? 'ja' : 'en';
    let currentFilter = 'all';
    let portalData = null;

    // 簡易 HTML エスケープ（XSS対策）
    function esc(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function pick(localized) {
        if (typeof localized === 'string') return localized;
        return localized?.[currentLang] ?? localized?.ja ?? localized?.en ?? '';
    }

    function applyStaticText() {
        const t = UI_TEXT[currentLang];
        document.documentElement.lang = currentLang;
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) el.textContent = t[key];
        });
        const langBtn = document.getElementById('lang-toggle');
        if (langBtn) {
            langBtn.textContent = currentLang === 'ja' ? '🌐 EN' : '🌐 JA';
        }
    }

    function renderStats() {
        if (!portalData) return;
        const projects = portalData.projects || [];
        const liveCount = projects.filter((p) => p.status === 'live').length;
        const activeCount = projects.filter((p) => p.status === 'beta' || p.status === 'wip').length;

        document.getElementById('stat-total').textContent = projects.length;
        document.getElementById('stat-live').textContent = liveCount;
        document.getElementById('stat-active').textContent = activeCount;
        const labEl = document.getElementById('stat-lab');
        if (labEl) labEl.textContent = projects.filter((p) => p.status === 'lab').length;
    }

    function matchesFilter(project) {
        if (currentFilter === 'all') return true;
        if (currentFilter === 'live') return project.status === 'live';
        if (currentFilter === 'active') return project.status === 'beta' || project.status === 'wip';
        if (currentFilter === 'lab') return project.status === 'lab';
        return true;
    }

    function renderProjects() {
        const grid = document.getElementById('project-grid');
        if (!grid || !portalData) return;
        const t = UI_TEXT[currentLang];

        const filtered = (portalData.projects || []).filter(matchesFilter);
        grid.innerHTML = filtered.map((p) => {
            const st = STATUS_LABELS[p.status] || STATUS_LABELS.lab;
            const statusText = `${st.icon} ${st[currentLang]}`;
            const progress = Math.max(0, Math.min(100, Number(p.progress) || 0));
            const iconHtml = p.iconImage
                ? `<img src="${esc(p.iconImage)}" alt="${esc(pick(p.name))} icon" loading="lazy">`
                : esc(p.icon || '📦');

            const linksHtml = (p.links && p.links.length > 0)
                ? p.links.map((link) => {
                    const cls = link.primary ? 'card-link primary' : 'card-link';
                    const isExternal = /^https?:\/\//.test(link.url || '');
                    const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
                    const arrow = isExternal ? ' ↗' : ' →';
                    return `<a class="${cls}" href="${esc(link.url)}"${attrs}>${esc(pick(link.label))}${arrow}</a>`;
                }).join('')
                : `<span class="card-local-note">${esc(t.localOnly)}</span>`;

            const tagsHtml = (p.tags || [])
                .map((tag) => `<span class="tag">${esc(tag)}</span>`)
                .join('');

            return `
                <article class="project-card">
                    <div class="card-top">
                        <div class="card-icon">${iconHtml}</div>
                        <span class="status-badge status-${esc(p.status)}">${esc(statusText)}</span>
                    </div>
                    <div>
                        <h3 class="card-title">${esc(pick(p.name))}</h3>
                        <div class="card-meta">
                            <span>${esc(p.platform)}</span>
                            <span><strong>${esc(p.version)}</strong></span>
                            <span>${esc(t.updatedLabel)}: ${esc(p.updatedAt)}</span>
                        </div>
                    </div>
                    <p class="card-summary">${esc(pick(p.summary))}</p>
                    <div class="progress-wrap">
                        <div class="progress-label">
                            <span>${esc(t.progressLabel)}</span>
                            <span>${progress}%</span>
                        </div>
                        <div class="progress-track">
                            <div class="progress-fill ${esc(p.status)}" style="width: ${progress}%"></div>
                        </div>
                    </div>
                    <div class="tag-list">${tagsHtml}</div>
                    <div class="card-links">${linksHtml}</div>
                </article>
            `;
        }).join('');
    }

    function renderUpdates() {
        const list = document.getElementById('update-list');
        if (!list || !portalData) return;

        const updates = portalData.updates || [];
        list.innerHTML = updates.map((u) => `
            <div class="timeline-item">
                <div class="timeline-date">${esc(u.date)}</div>
                <div>
                    <div class="timeline-project">${esc(u.project)}</div>
                    <div class="timeline-text">${esc(pick(u.text))}</div>
                </div>
            </div>
        `).join('');
    }

    function renderAll() {
        applyStaticText();
        renderStats();
        renderProjects();
        renderUpdates();
    }

    async function init() {
        applyStaticText();

        document.getElementById('lang-toggle')?.addEventListener('click', () => {
            currentLang = currentLang === 'ja' ? 'en' : 'ja';
            renderAll();
        });

        document.querySelectorAll('.filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.getAttribute('data-filter') || 'all';
                renderProjects();
            });
        });

        try {
            const res = await fetch('/data/projects.json', { cache: 'no-store' });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            portalData = await res.json();
            const updatedEl = document.getElementById('last-updated');
            if (updatedEl && portalData.lastUpdated) {
                updatedEl.textContent = portalData.lastUpdated;
            }
            renderAll();
        } catch (err) {
            const grid = document.getElementById('project-grid');
            if (grid) {
                grid.innerHTML = `<p class="card-summary">${esc(UI_TEXT[currentLang].loadError)}</p>`;
            }
            console.error(err);
        }
    }

    init();
})();
