import React, { useLayoutEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { useLanguage } from '../i18n/LanguageContext';
import { ArrowLeft, ArrowRight, Home } from 'lucide-react';

// Adjust this path if your pages folder is somewhere else
// import OGLogo from '../assets/logo/SVG/Blue/OGLogo.svg';

const NAVY = '#093b77';

const BUBBLES = [
    { left: '8%', top: '22%', size: 10, depth: 40 },
    { left: '18%', top: '68%', size: 16, depth: 70 },
    { left: '30%', top: '12%', size: 7, depth: 25 },
    { left: '42%', top: '82%', size: 12, depth: 55 },
    { left: '63%', top: '16%', size: 14, depth: 60 },
    { left: '74%', top: '72%', size: 8, depth: 30 },
    { left: '86%', top: '30%', size: 18, depth: 80 },
    { left: '92%', top: '78%', size: 9, depth: 35 }
];

const WATER_IDS = ['water-d1', 'water-logo', 'water-d2'];

const WavePath = () => (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-1/2 h-full shrink-0" aria-hidden="true">
        <path d="M0 60 C 120 100, 240 100, 360 60 S 600 20, 720 60 S 960 100, 1080 60 S 1320 20, 1440 60 V120 H0 Z" />
    </svg>
);

/* Glass-like gradient text; --mx/--my move the specular highlight with the cursor */
const glassDigit = {
    backgroundImage:
        'radial-gradient(circle at var(--mx,30%) var(--my,22%), rgba(255,255,255,.95) 0%, rgba(255,255,255,0) 34%),' +
        'linear-gradient(160deg, #0b3d7a 0%, #2E8BFF 52%, #8fcaff 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    WebkitTextStroke: '1.5px rgba(9,59,119,.22)'
};

export const NotFoundPage = () => {
    const { lang, dir } = useLanguage();
    const navigate = useNavigate();
    const isArabic = lang === 'ar';
    const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;

    const rootRef = useRef(null);
    const spotlightRef = useRef(null);
    const ripplesRef = useRef(null);
    const logoWrapRef = useRef(null);
    const logoTiltRef = useRef(null);
    const logoSizeRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();

            mm.add('(prefers-reduced-motion: no-preference)', () => {
                /* ---------- Entrance ---------- */
                const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
                tl.from('[data-digit]', {
                    y: -140,
                    opacity: 0,
                    rotation: i => (i === 0 ? -14 : 14),
                    duration: 1.2,
                    ease: 'bounce.out',
                    stagger: { each: 0.15, from: 'edges' }
                })
                    .from('[data-logo-size]', { scale: 0, rotation: -200, opacity: 0, duration: 1.3, ease: 'elastic.out(1, 0.6)' }, 0.1)
                    .from('[data-intro]', { y: 26, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.55)
                    .from('[data-bubble]', { scale: 0, opacity: 0, duration: 0.8, stagger: 0.06, ease: 'back.out(2)' }, 0.4);

                /* ---------- Idle motion ---------- */
                const float = gsap.to('[data-logo-float]', { y: -14, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });

                gsap.utils.toArray('[data-bubble]').forEach((el, i) => {
                    gsap.to(el, {
                        y: -(40 + (i % 4) * 22),
                        x: i % 2 ? 12 : -12,
                        duration: 3 + (i % 5) * 0.7,
                        ease: 'sine.inOut',
                        yoyo: true,
                        repeat: -1,
                        delay: i * 0.2
                    });
                });

                gsap.to('[data-wave="a"]', { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });
                gsap.fromTo('[data-wave="b"]', { xPercent: -50 }, { xPercent: 0, duration: 36, ease: 'none', repeat: -1 });

                /* Flowing water noise (only visible while a filter is active) */
                gsap.utils.toArray('feTurbulence').forEach((t, i) => {
                    gsap.to(t, {
                        attr: { baseFrequency: '0.016 0.026' },
                        duration: 3.2 + i * 0.6,
                        ease: 'sine.inOut',
                        yoyo: true,
                        repeat: -1
                    });
                });

                /* ---------- Parallax layers ---------- */
                const layers = gsap.utils.toArray('[data-depth]').map(el => ({
                    d: parseFloat(el.dataset.depth),
                    x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3.out' }),
                    y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3.out' })
                }));

                /* ---------- Logo tilt + magnet ---------- */
                const tilt = logoTiltRef.current;
                gsap.set(tilt, { transformPerspective: 800, transformOrigin: '50% 50%' });
                const rotY = gsap.quickTo(tilt, 'rotationY', { duration: 0.7, ease: 'power3.out' });
                const rotX = gsap.quickTo(tilt, 'rotationX', { duration: 0.7, ease: 'power3.out' });
                const magX = gsap.quickTo(tilt, 'x', { duration: 0.6, ease: 'power3.out' });
                const magY = gsap.quickTo(tilt, 'y', { duration: 0.6, ease: 'power3.out' });

                /* ---------- Spotlight ---------- */
                const spot = spotlightRef.current;
                gsap.set(spot, { xPercent: -50, yPercent: -50, x: window.innerWidth / 2, y: window.innerHeight / 2 });
                const spotX = gsap.quickTo(spot, 'x', { duration: 0.6, ease: 'power3.out' });
                const spotY = gsap.quickTo(spot, 'y', { duration: 0.6, ease: 'power3.out' });

                /* ---------- Liquid-glass targets (digits + logo) ---------- */
                const waters = gsap.utils.toArray('[data-water]').map(el => {
                    const id = el.dataset.water;
                    const disp = rootRef.current.querySelector(`#${id} feDisplacementMap`);
                    const shadow = el.dataset.shadow || '';
                    const max = parseFloat(el.dataset.max || '30');
                    const state = { v: 0 };
                    const apply = () => {
                        disp.setAttribute('scale', state.v.toFixed(1));
                        el.style.filter = state.v > 0.4 ? `url(#${id}) ${shadow}` : shadow;
                    };
                    el.style.filter = shadow;
                    const to = gsap.quickTo(state, 'v', { duration: 0.9, ease: 'power3.out', onUpdate: apply });
                    return { el, to, max, last: 0 };
                });

                const spawnRipple = (x, y, size) => {
                    const box = ripplesRef.current;
                    if (!box) return;
                    const r = document.createElement('div');
                    r.style.cssText =
                        `position:fixed;left:${x}px;top:${y}px;width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;` +
                        'border-radius:9999px;pointer-events:none;border:1.5px solid rgba(46,139,255,.55);' +
                        'background:radial-gradient(circle, rgba(255,255,255,.55) 0%, rgba(143,202,255,.18) 55%, rgba(143,202,255,0) 72%);' +
                        'box-shadow:inset 0 0 14px rgba(255,255,255,.7), 0 0 18px rgba(46,139,255,.18);';
                    box.appendChild(r);
                    gsap.fromTo(
                        r,
                        { scale: 0.15, opacity: 0.9 },
                        { scale: 1, opacity: 0, duration: 1.5, ease: 'power2.out', onComplete: () => r.remove() }
                    );
                };

                const onMove = e => {
                    if (e.pointerType && e.pointerType !== 'mouse') return;
                    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
                    const ny = (e.clientY / window.innerHeight - 0.5) * 2;

                    layers.forEach(l => {
                        l.x(-nx * l.d);
                        l.y(-ny * l.d);
                    });

                    rotY(nx * 16);
                    rotX(-ny * 16);

                    const r = logoWrapRef.current.getBoundingClientRect();
                    const dx = e.clientX - (r.left + r.width / 2);
                    const dy = e.clientY - (r.top + r.height / 2);
                    const dist = Math.hypot(dx, dy);
                    const reach = 240;
                    const pull = dist < reach ? 1 - dist / reach : 0;
                    magX(dx * 0.28 * pull);
                    magY(dy * 0.28 * pull);

                    spotX(e.clientX);
                    spotY(e.clientY);

                    /* Liquid glass: distortion + highlight + ripples near each target */
                    const now = performance.now();
                    waters.forEach(w => {
                        const b = w.el.getBoundingClientRect();
                        const cx = b.left + b.width / 2;
                        const cy = b.top + b.height / 2;
                        const d = Math.hypot(e.clientX - cx, e.clientY - cy);
                        const range = Math.max(b.width, b.height) * 0.85 + 60;
                        const p = Math.max(0, 1 - d / range);
                        w.to(p * w.max);

                        if (w.el.hasAttribute('data-digit')) {
                            const px = Math.min(120, Math.max(-20, ((e.clientX - b.left) / b.width) * 100));
                            const py = Math.min(120, Math.max(-20, ((e.clientY - b.top) / b.height) * 100));
                            w.el.style.setProperty('--mx', `${px}%`);
                            w.el.style.setProperty('--my', `${py}%`);
                        }

                        const inside =
                            e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.bottom;
                        if (inside && now - w.last > 150) {
                            w.last = now;
                            spawnRipple(e.clientX, e.clientY, 90 + Math.random() * 70);
                        }
                    });
                };

                const onLeave = () => {
                    layers.forEach(l => {
                        l.x(0);
                        l.y(0);
                    });
                    rotY(0);
                    rotX(0);
                    magX(0);
                    magY(0);
                    waters.forEach(w => w.to(0));
                };

                window.addEventListener('pointermove', onMove);
                document.addEventListener('mouseleave', onLeave);

                return () => {
                    window.removeEventListener('pointermove', onMove);
                    document.removeEventListener('mouseleave', onLeave);
                    float.kill();
                    if (ripplesRef.current) ripplesRef.current.innerHTML = '';
                };
            });

            /* Touch: gentle sway instead of mouse */
            mm.add('(prefers-reduced-motion: no-preference) and (hover: none)', () => {
                gsap.set(logoTiltRef.current, { transformPerspective: 800 });
                gsap.to(logoTiltRef.current, {
                    rotationY: 14,
                    rotationX: -8,
                    duration: 2.8,
                    ease: 'sine.inOut',
                    yoyo: true,
                    repeat: -1
                });
            });
        }, rootRef);

        return () => ctx.revert();
    }, []);

    const handleLogoEnter = () =>
        gsap.to(logoSizeRef.current, { scale: 1.1, duration: 0.5, ease: 'back.out(2)', overwrite: 'auto' });
    const handleLogoLeave = () =>
        gsap.to(logoSizeRef.current, { scale: 1, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
    const handleLogoClick = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        gsap.timeline()
            .to(logoSizeRef.current, { rotation: '+=360', duration: 1, ease: 'back.inOut(1.6)' })
            .fromTo('[data-ring]', { scale: 0.6, opacity: 0.6 }, { scale: 2.4, opacity: 0, duration: 1, ease: 'power2.out' }, 0);
    };

    const label = isArabic ? '' : 'tracking-[0.2em] uppercase';

    return (
        <main
            ref={rootRef}
            dir={dir}
            className="relative min-h-screen overflow-hidden flex items-center justify-center px-5 py-24 bg-[var(--bg-page)] text-[var(--text-primary)]"
        >
            {/* SVG filters for the liquid-glass distortion */}
            <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
                {WATER_IDS.map((id, i) => (
                    <filter key={id} id={id} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
                        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.014" numOctaves="2" seed={3 + i * 5} result="noise" />
                        <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                ))}
            </svg>

            {/* ===== Background layers ===== */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <div data-depth="30" className="absolute -top-48 -left-40">
                    <div className="w-[520px] h-[520px] rounded-full bg-[#2E8BFF]/15 blur-[120px]" />
                </div>
                <div data-depth="45" className="absolute -bottom-48 -right-40">
                    <div className="w-[480px] h-[480px] rounded-full bg-[#8fcaff]/30 blur-[120px]" />
                </div>

                <div
                    data-depth="12"
                    className="absolute -inset-10 opacity-[0.07]"
                    style={{ backgroundImage: `radial-gradient(${NAVY} 1px, transparent 1px)`, backgroundSize: '28px 28px' }}
                />

                {BUBBLES.map((b, i) => (
                    <div key={i} data-depth={b.depth} className="absolute" style={{ left: b.left, top: b.top }}>
                        <div
                            data-bubble
                            className="rounded-full border border-[#2E8BFF]/35"
                            style={{
                                width: b.size,
                                height: b.size,
                                background:
                                    'radial-gradient(circle at 30% 28%, rgba(255,255,255,.95), rgba(143,202,255,.25) 60%, rgba(46,139,255,.12))',
                                boxShadow: 'inset 0 0 6px rgba(255,255,255,.8)'
                            }}
                        />
                    </div>
                ))}

                <div className="absolute bottom-0 inset-x-0 h-24 sm:h-32 overflow-hidden">
                    <div data-wave="a" className="absolute bottom-0 start-0 w-[200%] h-full flex opacity-[0.14]" style={{ fill: '#2E8BFF' }}>
                        <WavePath />
                        <WavePath />
                    </div>
                    <div data-wave="b" className="absolute bottom-0 start-0 w-[200%] h-[70%] flex opacity-[0.12]" style={{ fill: '#005A9C' }}>
                        <WavePath />
                        <WavePath />
                    </div>
                </div>
            </div>

            {/* Cursor spotlight */}
            <div
                ref={spotlightRef}
                className="fixed top-0 left-0 w-[460px] h-[460px] rounded-full pointer-events-none z-0"
                style={{ background: 'radial-gradient(circle, rgba(46,139,255,.16) 0%, rgba(46,139,255,0) 65%)' }}
                aria-hidden="true"
            />

            {/* Water ripples container */}
            <div ref={ripplesRef} className="fixed inset-0 pointer-events-none z-20" aria-hidden="true" />

            {/* ===== Content ===== */}
            <div className="relative z-10 w-full max-w-2xl mx-auto text-center">
                {/* 4 • LOGO • 4 */}
                <div dir="ltr" className="flex items-center justify-center gap-2 sm:gap-6 mb-9" aria-label="404">
                    <div data-depth="-22">
                        <span
                            data-digit
                            data-water="water-d1"
                            data-max="42"
                            data-shadow="drop-shadow(0 14px 22px rgba(9,59,119,.22))"
                            className="block text-[100px] sm:text-[160px] leading-none font-black tracking-tighter select-none"
                            style={glassDigit}
                        >
                            4
                        </span>
                    </div>

                    {/* Logo — no background, floats directly on the page */}
                    <div ref={logoWrapRef} data-depth="34" className="relative">
                        <div ref={logoTiltRef} style={{ transformStyle: 'preserve-3d' }}>
                            <div data-logo-float className="relative">
                                <span
                                    data-ring
                                    className="absolute inset-0 rounded-full border-2 border-[#2E8BFF] opacity-0 pointer-events-none"
                                />
                                <button
                                    type="button"
                                    onMouseEnter={handleLogoEnter}
                                    onMouseLeave={handleLogoLeave}
                                    onFocus={handleLogoEnter}
                                    onBlur={handleLogoLeave}
                                    onClick={handleLogoClick}
                                    aria-label="DAFFA"
                                    className="block rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#093b77]"
                                >
                                    <div
                                        ref={logoSizeRef}
                                        data-logo-size
                                        className="w-28 h-28 sm:w-44 sm:h-44 flex items-center justify-center"
                                    >
                                        <img
                                            src="https://res.cloudinary.com/opnul5cj/image/upload/v1795892422/zzyilmxazqn7jrjzp2m2.svg"
                                            alt=""
                                            draggable="false"
                                            data-water="water-logo"
                                            data-max="34"
                                            data-shadow="drop-shadow(0 18px 26px rgba(0,90,156,.30))"
                                            className="w-full h-full object-contain select-none"
                                        />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div data-depth="-22">
                        <span
                            data-digit
                            data-water="water-d2"
                            data-max="42"
                            data-shadow="drop-shadow(0 14px 22px rgba(9,59,119,.22))"
                            className="block text-[100px] sm:text-[160px] leading-none font-black tracking-tighter select-none"
                            style={glassDigit}
                        >
                            4
                        </span>
                    </div>
                </div>

                {/* Error label */}
                <div data-intro className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/80 backdrop-blur-md shadow-sm mb-5">
                    <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                    <span className={`text-xs font-extrabold text-[#005A9C] dark:text-[#F1FF39] ${label}`}>
                        {isArabic ? 'خطأ في المسار' : 'OFF COURSE'}
                    </span>
                </div>

                {/* Heading */}
                <h1 data-intro className="text-3xl sm:text-5xl font-black tracking-tight mb-5 leading-tight text-[var(--text-primary)]">
                    {isArabic ? 'لقد أبحرت بعيدًا عن وجهتك!' : "You've sailed off course!"}
                </h1>

                {/* Description */}
                <p data-intro className="max-w-lg mx-auto text-sm sm:text-base leading-8 text-[var(--text-secondary)] font-medium mb-9">
                    {isArabic
                        ? 'يبدو أنك وصلت إلى مياه غير مستكشفة. الصفحة التي تبحث عنها غير موجودة، لكن رحلتك مع دَفّة لم تنتهِ بعد.'
                        : "It looks like you've drifted into unexplored waters. The page you're looking for doesn't exist, but your journey with DAFFA isn't over yet."}
                </p>

                {/* Actions */}
                <div data-intro className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="group w-full sm:w-auto min-w-[180px] px-7 py-4 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] backdrop-blur-md text-[var(--text-primary)] font-bold text-sm flex items-center justify-center gap-3 shadow-sm hover:bg-[var(--bg-elevated)] transition-all duration-300 cursor-pointer"
                    >
                        <BackArrow className="w-4 h-4 transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1" />
                        {isArabic ? 'العودة للخلف' : 'Go Back'}
                    </button>

                    <Link
                        to="/"
                        className="group w-full sm:w-auto min-w-[180px] px-7 py-4 rounded-2xl bg-[#005A9C] dark:bg-[#F1FF39] text-white dark:text-[#0B192C] font-black text-sm flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(0,90,156,0.28)] hover:opacity-95 hover:-translate-y-1 transition-all duration-300"
                    >
                        <Home className="w-4 h-4" />
                        {isArabic ? 'العودة للرئيسية' : 'Back to Home'}
                    </Link>
                </div>

                {/* Footer note */}
                <p data-intro className={`mt-12 text-[10px] sm:text-xs text-[var(--text-muted)] font-bold ${label}`}>
                    {isArabic ? 'دَفّة — رحلتك القادمة تبدأ من هنا' : 'DAFFA — YOUR NEXT VOYAGE STARTS HERE'}
                </p>
            </div>
        </main>
    );
};