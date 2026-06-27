/* ====================================================
   script.js — Ziad Mohamed Portfolio
   All fixes applied:
   1. Hamburger hidden on desktop (≥901px)
   2. Panel tabs (Details/Info) hidden on desktop
   3. Hero image in responsive: between buttons & marquee
   4. Drawer logic
   5. Button navigation: View My Games → Page 3,
      Contact Me → Page 4, Let's Work Together → Page 4
   ==================================================== */

/* ── Global navigation helper ──
   Called by onclick="navigateTo(N)" in HTML.
   Triggers the tab input for page N (1-based), which the
   page-navigation IIFE already listens to via 'change'. */
function downloadCV() {
    const link = document.createElement('a');
    link.href = 'CV. Ziad Mohamed.png';
    link.download = 'CV. Ziad Mohamed.png';
    link.click();
}

function navigateTo(pageNum) {
    const tabs = document.querySelectorAll('.tab-group input');
    const input = tabs[pageNum - 1];
    if (input) {
        input.checked = true;
        input.dispatchEvent(new Event('change'));
    }
}

/* ── Typing animation ── */
(function () {
    const phrases = ["Ziad Mohamed", "Game Developer"];
    const phraseEl = document.getElementById("phrase");
    const cursor = document.querySelector(".cursor");
    let index = 0;
    const revealDuration = 1800, hideDuration = 1400, pauseAfterReveal = 1200, pauseAfterHide = 400;

    function runCycle() {
        const text = phrases[index];
        phraseEl.textContent = text;
        phraseEl.style.clipPath = "inset(0 0% 0 0)";
        const fullWidth = phraseEl.offsetWidth;
        const cursorWidth = cursor.offsetWidth;
        phraseEl.style.transition = "none";
        phraseEl.style.clipPath = "inset(0 100% 0 0)";
        cursor.style.transition = "none";
        cursor.style.marginLeft = "0px";
        requestAnimationFrame(() => requestAnimationFrame(() => {
            phraseEl.style.transition = `clip-path ${revealDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
            cursor.style.transition = `margin-left ${revealDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
            phraseEl.style.clipPath = "inset(0 0% 0 0)";
            cursor.style.marginLeft = (fullWidth - cursorWidth / 2 + 5) + "px";
            setTimeout(() => {
                phraseEl.style.transition = `clip-path ${hideDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
                cursor.style.transition = `margin-left ${hideDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
                phraseEl.style.clipPath = "inset(0 100% 0 0)";
                cursor.style.marginLeft = "0px";
                setTimeout(() => { index = (index + 1) % phrases.length; runCycle(); }, hideDuration + pauseAfterHide);
            }, revealDuration + pauseAfterReveal);
        }));
    }
    runCycle();
})();

/* ── Dark mode toggle ── */
let dark = false;
function toggleDark() {
    dark = !dark;
    const thumb = document.getElementById('thumb');
    const sw = document.getElementById('switch');
    if (dark) {
        document.body.classList.add('dark');
        thumb.textContent = '☾';
        sw.setAttribute('aria-checked', 'true');
    } else {
        document.body.classList.remove('dark');
        thumb.textContent = '☀';
        sw.setAttribute('aria-checked', 'false');
    }
}
document.getElementById('switch').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleDark(); }
});

/* ── Page navigation & tab underline ── */
(function () {
    const tabsEl = document.getElementById('tabs');
    const underline = document.getElementById('tabsUnderline');
    const groups = Array.from(tabsEl.querySelectorAll('.tab-group'));
    const labels = groups.map(g => g.querySelector('label'));
    const inputs = groups.map(g => g.querySelector('input'));
    const pages = Array.from(document.querySelectorAll('.page'));
    const heroImageWrap = document.getElementById('heroImageWrap');
    const linesSvg = document.getElementById('linesSvg');
    let activeIndex = inputs.findIndex(i => i.checked);
    if (activeIndex === -1) activeIndex = 0;

    function setUnderlineWidth(target) {
        underline.style.width = target.offsetWidth - 28 + 'px';
    }

    function positionAt(idx, instant) {
        const target = labels[idx];
        if (instant) underline.style.transition = 'none';
        setUnderlineWidth(target);
        const x = target.offsetLeft + (target.offsetWidth - underline.offsetWidth) / 2;
        underline.style.transform = `translateX(${x}px)`;
        if (instant) requestAnimationFrame(() => { underline.style.transition = ''; });
    }

    function showPage(idx) {
        pages.forEach((page, i) => { page.hidden = i !== idx; });
        const isHome = idx === 0;
        if (heroImageWrap) heroImageWrap.style.display = isHome ? '' : 'none';
        if (linesSvg) linesSvg.style.display = isHome ? '' : 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function goToPage(idx, instant) {
        if (idx < 0 || idx >= inputs.length) return;
        const safeIdx = idx < pages.length ? idx : pages.length - 1;
        activeIndex = idx;
        inputs[idx].checked = true;
        positionAt(idx, instant);
        showPage(safeIdx);
    }

    goToPage(activeIndex, true);
    window.addEventListener('resize', () => positionAt(activeIndex, true));

    inputs.forEach((input, i) => {
        input.addEventListener('change', () => { if (input.checked) goToPage(i, false); });
    });

    document.querySelectorAll('.nav-link[data-page]').forEach(link => {
        link.addEventListener('click', () => {
            const pageNum = parseInt(link.getAttribute('data-page'), 10);
            goToPage(pageNum - 1, false);
        });
    });
})();

/* ── Skills bars ── */
(function () {
    const SEGMENTS = 8;
    const skills = [
        { label: "UNITY", percent: 20 },
        { label: "UNREAL ENGINE", percent: 75 },
        { label: "GAME DESIGN", percent: 70 },
        { label: "LEVEL DESIGN", percent: 75 },
        { label: "C# PROGRAMMING", percent: 80 },
        { label: "C++ PROGRAMMING", percent: 85 },
        { label: "3D MODELING", percent: 20 },
        { label: "UI / UX DESIGN", percent: 90 },
    ];
    const list = document.getElementById('skillsList');
    if (!list) return;
    skills.forEach(skill => {
        const filledCount = Math.round((skill.percent / 100) * SEGMENTS);
        const row = document.createElement('div');
        row.className = 'skill-row';
        const label = document.createElement('span');
        label.className = 'skill-label';
        label.textContent = skill.label;
        const bar = document.createElement('div');
        bar.className = 'skill-bar';
        for (let i = 0; i < SEGMENTS; i++) {
            const seg = document.createElement('span');
            seg.className = 'seg' + (i < filledCount ? ' filled' : '');
            bar.appendChild(seg);
        }
        const pct = document.createElement('span');
        pct.className = 'skill-pct';
        pct.textContent = skill.percent + '%';
        row.appendChild(label);
        row.appendChild(bar);
        row.appendChild(pct);
        list.appendChild(row);
    });
})();

/* ── Contact option selector ── */
const contactConfig = {
    whatsapp: { label: 'Your Phone Number', placeholder: 'Enter your phone number' },
    email: { label: 'Your Email Address', placeholder: 'Enter your email address' },
    instagram: { label: 'Your Username', placeholder: 'Enter your Instagram username' },
};

function selectOption(el) {
    document.querySelectorAll('.contact-option').forEach(opt => {
        opt.classList.remove('selected');
        const radio = opt.querySelector('.option-radio');
        radio.classList.remove('checked');
        radio.innerHTML = '';
    });
    el.classList.add('selected');
    const radio = el.querySelector('.option-radio');
    radio.classList.add('checked');
    const type = el.getAttribute('data-contact');
    const cfg = contactConfig[type];
    if (cfg) {
        document.getElementById('contactLabel').textContent = cfg.label;
        document.getElementById('contactInput').placeholder = cfg.placeholder;
        document.getElementById('contactInput').value = '';
    }
}

/* ── Games page logic ── */
(function () {

    function makeCanvas(w, h, drawFn) {
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        drawFn(c.getContext('2d'), w, h);
        return c.toDataURL('image/png');
    }

    function shadowRealmImg(w, h) {
        return makeCanvas(w, h, (ctx, W, H) => {
            const bg = ctx.createRadialGradient(W / 2, H * 0.4, 10, W / 2, H * 0.4, Math.max(W, H) * 0.75);
            bg.addColorStop(0, '#3a3a3a'); bg.addColorStop(0.4, '#1a1a1a'); bg.addColorStop(1, '#080808');
            ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        });
    }

    function neonNexusImg(w, h) {
        return makeCanvas(w, h, (ctx, W, H) => {
            const bg = ctx.createLinearGradient(0, 0, 0, H);
            bg.addColorStop(0, '#111118'); bg.addColorStop(1, '#05050a');
            ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        });
    }

    function makeVideoThumb(w, h, projectType) {
        return makeCanvas(w, h, (ctx, W, H) => {
            if (projectType === 'shadow') {
                ctx.fillStyle = '#111111'; ctx.fillRect(0, 0, W, H);
            } else {
                const bg = ctx.createLinearGradient(0, 0, 0, H);
                bg.addColorStop(0, '#111118'); bg.addColorStop(1, '#05050a');
                ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
            }
            ctx.fillStyle = 'rgba(255,255,255,0.15)';
            ctx.beginPath(); ctx.arc(W / 2, H / 2, Math.min(W, H) * 0.28, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = 'rgba(255,255,255,0.85)';
            const ts = Math.min(W, H) * 0.12;
            ctx.beginPath();
            ctx.moveTo(W / 2 - ts * 0.3, H / 2 - ts * 0.5);
            ctx.lineTo(W / 2 + ts * 0.7, H / 2);
            ctx.lineTo(W / 2 - ts * 0.3, H / 2 + ts * 0.5);
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.45)';
            ctx.font = `bold ${Math.max(6, Math.round(H * 0.14))}px "Tektur",Arial,sans-serif`;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('TRAILER', W / 2, H * 0.78);
        });
    }

    const gmProjects = [
        {
            id: '01', title: 'Fast Legacy',
            tags: ['Competitive Racing', 'ADVENTURE'],
            description: 'A fast-paced racing game where players compete on dynamic tracks, master precision driving, and challenge skilled opponents to become the ultimate champion.',
            features: ['Competitive Racing', 'Realistic Driving Physics', 'Multiple Race Tracks', 'Optimized Performance'],
            year: '2024', devTime: '7 MONTHS', role: 'SOLO DEV',
            filter: ['all', 'racecar'], link: '#',
            video: 'pro1/video1.mp4',
            images: [
                { src: 'pro1/1.png', type: 'real' }, { src: 'pro1/2.png', type: 'real' },
                { src: 'pro1/3.png', type: 'real' }, { src: 'pro1/4.png', type: 'real' },
                { src: 'pro1/5.png', type: 'real' }, { src: 'pro1/6.png', type: 'real' },
                { src: 'pro1/7.png', type: 'real' }, { src: 'pro1/8.png', type: 'real' },
                { src: 'pro1/9.png', type: 'real' }, { src: 'pro1/10.png', type: 'real' },
                { src: 'pro1/11.png', type: 'real' }, { src: 'pro1/12.png', type: 'real' },
                { src: 'pro1/13.png', type: 'real' }, { src: 'pro1/14.png', type: 'real' },
                { src: 'pro1/15.png', type: 'real' }, { src: 'pro1/16.png', type: 'real' },
                { src: 'pro1/17.png', type: 'real' }, { src: 'pro1/18.png', type: 'real' },
                { src: 'pro1/19.png', type: 'real' }, { src: 'pro1/20.png', type: 'real' },
            ],
        },
        {
            id: '02', title: 'Reconnect',
            tags: ['MULTIPLAYER', 'SHOOTER'],
            description: 'A tactical multiplayer war game where players compete in team-based battles, master different weapons, and coordinate strategies to dominate the battlefield.',
            features: ['Fast-Paced Multiplayer', 'Competitive Team Battles', 'Advanced Weapon System', 'Optimized Performance'],
            year: '2025', devTime: '3 MONTHS', role: 'Solo DEV',
            filter: ['all', 'action'], link: '#',
            video: 'pro2/video2.mp4',
            images: [
                { src: 'pro2/1.png', type: 'real' }, { src: 'pro2/2.png', type: 'real' },
                { src: 'pro2/3.png', type: 'real' }, { src: 'pro2/4.png', type: 'real' },
                { src: 'pro2/5.png', type: 'real' }, { src: 'pro2/6.png', type: 'real' },
                { src: 'pro2/7.png', type: 'real' }, { src: 'pro2/8.png', type: 'real' },
                { src: 'pro2/9.png', type: 'real' }, { src: 'pro2/10.png', type: 'real' },
                { src: 'pro2/11.png', type: 'real' }, { src: 'pro2/12.png', type: 'real' },
            ],
        },
    ];

    let gmProjectIndex = 0;
    let gmMediaIndex = 0;
    let gmFiltered = [...gmProjects];
    const gmImageCache = {};

    function gmGetImage(imgObj, w, h) {
        if (imgObj.type === 'real') return imgObj.src;
        const key = `${imgObj.type}-${imgObj.variant}-${w}-${h}`;
        if (!gmImageCache[key]) {
            gmImageCache[key] = imgObj.type === 'shadow'
                ? shadowRealmImg(w, h)
                : neonNexusImg(w, h);
        }
        return gmImageCache[key];
    }

    function gmGetVideoThumb(projectType, w, h) {
        const safeType = (projectType === 'real') ? 'shadow' : projectType;
        const key = `vthumb-${safeType}-${w}-${h}`;
        if (!gmImageCache[key]) gmImageCache[key] = makeVideoThumb(w, h, safeType);
        return gmImageCache[key];
    }

    function gmTotalMedia(project) { return 1 + project.images.length; }

    function gmShowMedia(project, mediaIdx) {
        const videoEl = document.getElementById('gmFeaturedVideo');
        const featImg = document.getElementById('gmFeaturedImage');
        if (mediaIdx === 0) {
            featImg.classList.add('gm-media-hidden');
            if (videoEl.getAttribute('data-src') !== project.video) {
                videoEl.src = project.video;
                videoEl.setAttribute('data-src', project.video);
            }
            videoEl.classList.remove('gm-media-hidden');
            videoEl.play().catch(() => { });
        } else {
            const imgObj = project.images[mediaIdx - 1];
            videoEl.classList.add('gm-media-hidden');
            videoEl.pause();
            featImg.classList.add('gm-media-hidden');
            setTimeout(() => {
                featImg.src = gmGetImage(imgObj, 900, 560);
                featImg.classList.remove('gm-media-hidden');
            }, 180);
        }
    }

    function gmRender() {
        const project = gmFiltered[gmProjectIndex];
        if (!project) return;
        const total = String(gmFiltered.length).padStart(2, '0');
        const cur = String(gmProjectIndex + 1).padStart(2, '0');
        document.getElementById('gmProjectCounter').textContent = `${cur} / ${total}`;
        document.getElementById('gmBadgeNum').textContent = project.id;
        document.getElementById('gmProjectTitle').textContent = project.title;
        const tagsEl = document.getElementById('gmGenreTags');
        tagsEl.innerHTML = '';
        project.tags.forEach((tag, i) => {
            if (i > 0) { const d = document.createElement('span'); d.className = 'gm-dot'; tagsEl.appendChild(d); }
            const t = document.createElement('span'); t.className = 'gm-tag'; t.textContent = tag; tagsEl.appendChild(t);
        });
        document.getElementById('gmProjectDescription').textContent = project.description;
        const featuresEl = document.getElementById('gmFeaturesList');
        featuresEl.innerHTML = '';
        project.features.forEach(f => {
            const li = document.createElement('li');
            li.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>${f}`;
            featuresEl.appendChild(li);
        });
        document.getElementById('gmInfoYear').textContent = project.year;
        document.getElementById('gmInfoDevTime').textContent = project.devTime;
        document.getElementById('gmInfoRole').textContent = project.role;
        gmMediaIndex = 0;
        gmShowMedia(project, 0);
        gmRenderThumbnails(project);
    }

    function gmRenderThumbnails(project) {
        const list = document.getElementById('gmThumbnailsList');
        list.innerHTML = '';
        const videoDiv = document.createElement('div');
        videoDiv.className = 'gm-thumb' + (gmMediaIndex === 0 ? ' active' : '');
        videoDiv.dataset.mediaIdx = '0';
        const videoThumbImg = document.createElement('img');
        videoThumbImg.src = gmGetVideoThumb(project.images[0]?.type || 'shadow', 240, 180);
        videoThumbImg.alt = 'Trailer';
        videoDiv.appendChild(videoThumbImg);
        const iconWrap = document.createElement('div');
        iconWrap.className = 'gm-thumb-video-icon';
        iconWrap.innerHTML = `<svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;
        videoDiv.appendChild(iconWrap);
        videoDiv.addEventListener('click', () => {
            gmMediaIndex = 0;
            gmShowMedia(project, 0);
            gmUpdateThumbActive();
            gmScrollThumbIntoView(0);
        });
        list.appendChild(videoDiv);
        project.images.forEach((imgObj, i) => {
            const mediaIdx = i + 1;
            const div = document.createElement('div');
            div.className = 'gm-thumb' + (gmMediaIndex === mediaIdx ? ' active' : '');
            div.dataset.mediaIdx = String(mediaIdx);
            const img = document.createElement('img');
            img.src = gmGetImage(imgObj, 240, 180);
            img.alt = `Screenshot ${i + 1}`;
            div.appendChild(img);
            div.addEventListener('click', () => {
                gmMediaIndex = mediaIdx;
                gmShowMedia(project, mediaIdx);
                gmUpdateThumbActive();
                gmScrollThumbIntoView(mediaIdx);
            });
            list.appendChild(div);
        });
    }

    function gmUpdateThumbActive() {
        document.querySelectorAll('.gm-thumb').forEach(el => {
            el.classList.toggle('active', parseInt(el.dataset.mediaIdx) === gmMediaIndex);
        });
    }

    function gmScrollThumbIntoView(mediaIdx) {
        const list = document.getElementById('gmThumbnailsList');
        const thumbEl = list.children[mediaIdx];
        if (thumbEl) thumbEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    function gmGoToProject(idx) {
        gmProjectIndex = ((idx % gmFiltered.length) + gmFiltered.length) % gmFiltered.length;
        gmMediaIndex = 0;
        gmRender();
    }

    document.getElementById('gmPrevBtn').addEventListener('click', () => gmGoToProject(gmProjectIndex - 1));
    document.getElementById('gmNextBtn').addEventListener('click', () => gmGoToProject(gmProjectIndex + 1));

    document.getElementById('gmThumbPrevBtn').addEventListener('click', () => {
        const p = gmFiltered[gmProjectIndex];
        gmMediaIndex = ((gmMediaIndex - 1) + gmTotalMedia(p)) % gmTotalMedia(p);
        gmShowMedia(p, gmMediaIndex);
        gmUpdateThumbActive();
        gmScrollThumbIntoView(gmMediaIndex);
    });

    document.getElementById('gmThumbNextBtn').addEventListener('click', () => {
        const p = gmFiltered[gmProjectIndex];
        gmMediaIndex = (gmMediaIndex + 1) % gmTotalMedia(p);
        gmShowMedia(p, gmMediaIndex);
        gmUpdateThumbActive();
        gmScrollThumbIntoView(gmMediaIndex);
    });

    document.getElementById('gmFilterTabs').addEventListener('click', e => {
        const btn = e.target.closest('.gm-tab-btn');
        if (!btn) return;
        document.querySelectorAll('.gm-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        gmFiltered = gmProjects.filter(p => p.filter.includes(filter));
        if (!gmFiltered.length) gmFiltered = [...gmProjects];
        gmProjectIndex = 0; gmMediaIndex = 0;
        gmRender();
    });

    /* Games panel tabs logic (mobile/tablet only — CSS hides on desktop) */
    document.getElementById('gmPanelTabs').addEventListener('click', e => {
        const btn = e.target.closest('.gm-panel-tab');
        if (!btn) return;
        const panel = btn.dataset.panel;
        document.querySelectorAll('.gm-panel-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const details = document.querySelector('.gm-details');
        const infoCol = document.querySelector('.gm-info-col');
        if (details) details.classList.toggle('panel-active', panel === 'details');
        if (infoCol) infoCol.classList.toggle('panel-active', panel === 'info');
    });

    /* Fullscreen Lightbox */
    const lightbox = document.getElementById('gmLightbox');
    const lbOverlay = document.getElementById('gmLightboxOverlay');
    const lbClose = document.getElementById('gmLightboxClose');
    const lbPrev = document.getElementById('gmLightboxPrev');
    const lbNext = document.getElementById('gmLightboxNext');
    const lbImg = document.getElementById('gmLightboxImg');
    const lbVideo = document.getElementById('gmLightboxVideo');
    const lbCounter = document.getElementById('gmLightboxCounter');
    const lbTypeBadge = document.getElementById('gmLightboxTypeBadge');
    const openLightboxBtn = document.getElementById('gmOpenLightboxBtn');
    const viewProjectBtn = document.getElementById('gmViewProjectBtn');
    let lbIndex = 0;
    let lbOpen = false;

    function lbGetProject() { return gmFiltered[gmProjectIndex]; }
    function lbTotal() { return gmTotalMedia(lbGetProject()); }

    function lbShow(mediaIdx) {
        const project = lbGetProject();
        lbIndex = ((mediaIdx % lbTotal()) + lbTotal()) % lbTotal();
        lbImg.classList.remove('lb-visible');
        lbVideo.classList.remove('lb-visible');
        const isVideo = lbIndex === 0;
        lbCounter.textContent = `${lbIndex + 1} / ${lbTotal()}`;
        lbTypeBadge.textContent = isVideo ? 'VIDEO' : `SCREENSHOT ${lbIndex}`;
        setTimeout(() => {
            if (isVideo) {
                lbImg.classList.add('gm-media-hidden');
                lbVideo.classList.remove('gm-media-hidden');
                if (lbVideo.getAttribute('data-src') !== project.video) {
                    lbVideo.src = project.video;
                    lbVideo.setAttribute('data-src', project.video);
                }
                lbVideo.play().catch(() => { });
                requestAnimationFrame(() => lbVideo.classList.add('lb-visible'));
            } else {
                lbVideo.classList.add('gm-media-hidden');
                lbVideo.pause();
                lbImg.classList.remove('gm-media-hidden');
                const imgObj = project.images[lbIndex - 1];
                lbImg.src = gmGetImage(imgObj, 1600, 1000);
                lbImg.onload = () => lbImg.classList.add('lb-visible');
                if (lbImg.complete) lbImg.classList.add('lb-visible');
            }
        }, 120);
    }

    function lbOpenAt(mediaIdx) {
        lbOpen = true;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
        lbShow(mediaIdx);
    }

    function lbCloseFn() {
        lbOpen = false;
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
        lbImg.classList.remove('lb-visible');
        lbVideo.classList.remove('lb-visible');
        lbVideo.pause();
    }

    openLightboxBtn.addEventListener('click', () => lbOpenAt(gmMediaIndex));
    viewProjectBtn.addEventListener('click', () => lbOpenAt(gmMediaIndex));
    lbClose.addEventListener('click', lbCloseFn);
    lbOverlay.addEventListener('click', lbCloseFn);
    lbPrev.addEventListener('click', (e) => { e.stopPropagation(); lbShow(lbIndex - 1); });
    lbNext.addEventListener('click', (e) => { e.stopPropagation(); lbShow(lbIndex + 1); });

    document.addEventListener('keydown', e => {
        if (!lbOpen) return;
        if (e.key === 'Escape') lbCloseFn();
        if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
        if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
    });

    gmRender();
})();

/* ── Hamburger & Drawer ── */
(function setupDrawer() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const drawerPanel = document.getElementById('drawerPanel');
    const drawerClose = document.getElementById('drawerClose');
    if (!hamburgerBtn || !drawerOverlay || !drawerPanel) return;

    function openDrawer() {
        drawerOverlay.classList.add('open');
        drawerPanel.classList.add('open');
        hamburgerBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        drawerOverlay.classList.remove('open');
        drawerPanel.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    hamburgerBtn.addEventListener('click', openDrawer);
    drawerClose && drawerClose.addEventListener('click', closeDrawer);
    drawerOverlay.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

    document.querySelectorAll('.drawer-nav-link[data-page]').forEach(link => {
        link.addEventListener('click', () => {
            const pageNum = parseInt(link.getAttribute('data-page'), 10);
            const tabs = document.querySelectorAll('.tab-group input');
            if (tabs[pageNum - 1]) {
                tabs[pageNum - 1].checked = true;
                tabs[pageNum - 1].dispatchEvent(new Event('change'));
            }
            document.querySelectorAll('.drawer-nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            closeDrawer();
        });
    });

    document.querySelectorAll('.tab-group input').forEach((input, i) => {
        input.addEventListener('change', () => {
            if (input.checked) {
                document.querySelectorAll('.drawer-nav-link').forEach((l, j) => {
                    l.classList.toggle('active', j === i);
                });
            }
        });
    });

    const drawerDarkToggle = document.getElementById('drawerDarkToggle');
    const drawerDarkLabel = document.getElementById('drawerDarkLabel');
    if (drawerDarkToggle) {
        drawerDarkToggle.addEventListener('click', () => {
            toggleDark();
            const isDark = document.body.classList.contains('dark');
            if (drawerDarkLabel) drawerDarkLabel.textContent = isDark ? 'Light Mode' : 'Dark Mode';
        });
    }
})();