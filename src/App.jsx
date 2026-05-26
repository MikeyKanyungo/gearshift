import { useState, useEffect, useRef, useCallback } from "react";
import iconLogo from "./assets/icon-logo.png";
import fullLogo from "./assets/full-logo.png";

/* ─── GLOBAL STYLES ──────────────────────────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,300&family=DM+Mono:wght@400;500&display=swap');

  :root {
    --navy: #1F3864; --navy-deep: #0e1f3a; --navy-mid: #162d55;
    --gold: #C9A84C; --gold-light: #e8c96a; --gold-pale: #f5e9c4;
    --white: #f8f6f0; --off: #e8e3d8; --gray: #8a8278;
    --dark: #0a0e18;
    --font-display: 'Bebas Neue', sans-serif;
    --font-body: 'DM Sans', sans-serif;
    --font-mono: 'DM Mono', monospace;
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: var(--font-body); background: var(--dark); color: var(--white); overflow-x: hidden; cursor: none; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--dark); }
  ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

  /* CURSOR */
  .cursor { position: fixed; top: 0; left: 0; z-index: 9999; pointer-events: none; mix-blend-mode: difference; }
  .cursor-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); transform: translate(-50%,-50%); transition: transform 0.1s ease; position: absolute; }
  .cursor-ring { width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid var(--gold); transform: translate(-50%,-50%); transition: all 0.15s ease; opacity: 0.6; position: absolute; }
  body:has(a:hover) .cursor-ring, body:has(button:hover) .cursor-ring { transform: translate(-50%,-50%) scale(1.8); opacity: 1; }

  /* NAV */
  nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; justify-content: space-between; padding: 1.4rem 4rem; transition: all 0.4s ease; }
  nav.scrolled { background: rgba(10,14,24,0.92); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(201,168,76,0.15); padding: 1rem 4rem; }
  .nav-logo { font-family: var(--font-display); font-size: 1.8rem; letter-spacing: 0.06em; color: var(--white); text-decoration: none; display: flex; align-items: center; gap: 0.6rem; }
  .nav-logo img { width: auto; height: 100px; }
  .mobile-logo { display: none; }
  .nav-links { display: flex; gap: 2.5rem; list-style: none; }
  .nav-links a { color: var(--off); text-decoration: none; font-size: 0.82rem; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 500; transition: color 0.3s; position: relative; cursor: none; }
  .nav-links a::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 1px; background: var(--gold); transition: width 0.3s ease; }
  .nav-links a:hover { color: var(--gold); }
  .nav-links a:hover::after { width: 100%; }
  .nav-cta { background: var(--gold); color: var(--navy-deep) !important; padding: 0.55rem 1.4rem; border-radius: 2px; font-weight: 700 !important; }
  .nav-cta::after { display: none !important; }
  .nav-cta:hover { background: var(--gold-light) !important; }

  /* HERO */
  .hero { min-height: 100vh; position: relative; overflow: hidden; display: flex; align-items: center; background: var(--navy-deep); }
  .hero-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(201,168,76,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.06) 1px, transparent 1px); background-size: 60px 60px; mask-image: radial-gradient(ellipse at center, black 30%, transparent 80%); }
  .hero-glow { position: absolute; top: -20%; right: -10%; width: 70vw; height: 70vw; border-radius: 50%; background: radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 60%); pointer-events: none; }
  .hero-glow-2 { position: absolute; bottom: -30%; left: -10%; width: 50vw; height: 50vw; border-radius: 50%; background: radial-gradient(circle, rgba(31,56,100,0.6) 0%, transparent 60%); pointer-events: none; }
  .hero-content { position: relative; z-index: 2; max-width: 1300px; margin: 0 auto; padding: 8rem 4rem 4rem; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
  .hero-tag { display: inline-flex; align-items: center; gap: 0.6rem; font-family: var(--font-mono); font-size: 0.72rem; color: var(--gold); letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 1.5rem; opacity: 0; animation: fadeUp 0.8s 0.2s forwards; }
  .hero-tag-line { width: 32px; height: 1px; background: var(--gold); }
  .hero-title { font-family: var(--font-display); font-size: clamp(4rem,7vw,7rem); line-height: 0.95; letter-spacing: 0.02em; color: var(--white); margin-bottom: 1.5rem; opacity: 0; animation: fadeUp 0.8s 0.4s forwards; }
  .hero-title em { font-style: normal; color: var(--gold); display: block; }
  .hero-desc { font-size: 1.05rem; line-height: 1.75; color: var(--off); max-width: 480px; margin-bottom: 2.5rem; font-weight: 300; opacity: 0; animation: fadeUp 0.8s 0.6s forwards; }
  .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; opacity: 0; animation: fadeUp 0.8s 0.8s forwards; }
  .btn-primary { display: inline-flex; align-items: center; gap: 0.6rem; background: var(--gold); color: var(--navy-deep); padding: 0.9rem 2rem; border-radius: 2px; font-weight: 700; font-size: 0.88rem; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none; border: none; cursor: none; transition: all 0.3s ease; position: relative; overflow: hidden; }
  .btn-primary::before { content: ''; position: absolute; inset: 0; background: var(--gold-light); transform: translateX(-100%); transition: transform 0.3s ease; }
  .btn-primary:hover::before { transform: translateX(0); }
  .btn-primary span { position: relative; z-index: 1; }
  .btn-outline { display: inline-flex; align-items: center; gap: 0.6rem; background: transparent; color: var(--white); padding: 0.9rem 2rem; border-radius: 2px; border: 1px solid rgba(248,246,240,0.25); font-weight: 500; font-size: 0.88rem; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none; cursor: none; transition: all 0.3s ease; }
  .btn-outline:hover { border-color: var(--gold); color: var(--gold); }
  .hero-visual { position: relative; opacity: 0; animation: fadeIn 1.2s 0.5s forwards; }
  .hero-card { background: rgba(31,56,100,0.4); border: 1px solid rgba(201,168,76,0.2); border-radius: 4px; padding: 2rem; backdrop-filter: blur(10px); position: relative; overflow: hidden; }
  .hero-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--gold), transparent); }
  .hero-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: rgba(201,168,76,0.1); }
  .hero-stat { background: rgba(10,14,24,0.6); padding: 1.5rem 1.2rem; text-align: center; }
  .hero-stat-num { font-family: var(--font-display); font-size: 2.8rem; color: var(--gold); line-height: 1; margin-bottom: 0.4rem; display: block; }
  .hero-stat-label { font-size: 0.72rem; color: var(--gray); text-transform: uppercase; letter-spacing: 0.12em; font-family: var(--font-mono); }
  .hero-ticker { margin-top: 1px; background: rgba(10,14,24,0.6); padding: 1rem 1.2rem; display: flex; align-items: center; gap: 1rem; font-family: var(--font-mono); font-size: 0.75rem; }
  .ticker-dot { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; animation: pulse 2s infinite; }
  .ticker-text { color: var(--gold); }
  .ticker-sub { color: var(--gray); }
  .hero-badge { position: absolute; top: -1rem; right: -1rem; width: 80px; height: 80px; background: var(--gold); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-direction: column; text-align: center; font-family: var(--font-display); color: var(--navy-deep); font-size: 1.3rem; line-height: 1; box-shadow: 0 0 40px rgba(201,168,76,0.4); animation: rotateBadge 20s linear infinite; }

  /* MARQUEE */
  .marquee-section { border-top: 1px solid rgba(201,168,76,0.12); border-bottom: 1px solid rgba(201,168,76,0.12); background: rgba(31,56,100,0.15); padding: 1rem 0; overflow: hidden; }
  .marquee-track { display: flex; gap: 0; animation: marquee 20s linear infinite; white-space: nowrap; }
  .marquee-item { display: inline-flex; align-items: center; gap: 1.5rem; padding: 0 2rem; font-family: var(--font-display); font-size: 1.1rem; letter-spacing: 0.08em; color: rgba(248,246,240,0.3); }
  .marquee-item b { color: var(--gold); font-family: var(--font-display); }
  .marquee-sep { color: var(--gold); opacity: 0.5; }

  /* SECTIONS SHARED */
  section { padding: 6rem 0; }
  .container { max-width: 1300px; margin: 0 auto; padding: 0 4rem; }
  .section-tag { font-family: var(--font-mono); font-size: 0.72rem; color: var(--gold); letter-spacing: 0.18em; text-transform: uppercase; display: flex; align-items: center; gap: 0.6rem; margin-bottom: 1rem; }
  .section-tag::before { content: ''; width: 24px; height: 1px; background: var(--gold); }
  .section-title { font-family: var(--font-display); font-size: clamp(2.5rem,4vw,4rem); line-height: 1; letter-spacing: 0.02em; margin-bottom: 1.2rem; }
  .section-title span { color: var(--gold); }
  .section-desc { font-size: 1rem; line-height: 1.75; color: var(--off); max-width: 560px; font-weight: 300; }

  /* SERVICES */
  .services { background: var(--dark); }
  .services-header { margin-bottom: 4rem; }
  .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: rgba(201,168,76,0.08); }
  .service-card { background: var(--dark); padding: 2.5rem 2rem; position: relative; overflow: hidden; transition: background 0.4s ease; }
  .service-card::after { content: ''; position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background: var(--gold); transition: width 0.4s ease; }
  .service-card:hover { background: rgba(31,56,100,0.3); }
  .service-card:hover::after { width: 100%; }
  .service-icon { width: 48px; height: 48px; margin-bottom: 1.5rem; background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.2); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; transition: all 0.3s; }
  .service-card:hover .service-icon { background: rgba(201,168,76,0.2); border-color: var(--gold); box-shadow: 0 0 20px rgba(201,168,76,0.2); }
  .service-num { position: absolute; top: 1.5rem; right: 1.5rem; font-family: var(--font-display); font-size: 3rem; color: rgba(201,168,76,0.06); line-height: 1; pointer-events: none; }
  .service-title { font-family: var(--font-display); font-size: 1.5rem; letter-spacing: 0.04em; margin-bottom: 0.8rem; color: var(--white); }
  .service-desc { font-size: 0.9rem; line-height: 1.7; color: var(--gray); font-weight: 300; }

  /* HOW IT WORKS */
  .how { background: rgba(31,56,100,0.08); position: relative; }
  .how::before { content: ''; position: absolute; inset: 0; background-image: radial-gradient(rgba(201,168,76,0.03) 1px, transparent 1px); background-size: 30px 30px; }
  .how-layout { display: grid; grid-template-columns: 1fr 1.5fr; gap: 6rem; align-items: start; position: relative; }
  .how-steps { display: flex; flex-direction: column; gap: 0; }
  .how-step { display: flex; gap: 1.5rem; padding: 2rem 0; border-bottom: 1px solid rgba(201,168,76,0.08); position: relative; transition: all 0.3s; cursor: default; }
  .how-step:last-child { border-bottom: none; }
  .how-step:hover .step-num { background: var(--gold); color: var(--navy-deep); }
  .step-num { width: 44px; height: 44px; min-width: 44px; border: 1px solid rgba(201,168,76,0.3); border-radius: 2px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: 1.2rem; color: var(--gold); transition: all 0.3s; margin-top: 2px; }
  .step-title { font-size: 1rem; font-weight: 700; color: var(--white); margin-bottom: 0.4rem; letter-spacing: 0.02em; }
  .step-desc { font-size: 0.88rem; line-height: 1.65; color: var(--gray); font-weight: 300; }
  .how-visual { position: sticky; top: 8rem; }
  .how-card { background: rgba(31,56,100,0.35); border: 1px solid rgba(201,168,76,0.15); border-radius: 6px; overflow: hidden; }
  .how-card-header { background: rgba(201,168,76,0.08); border-bottom: 1px solid rgba(201,168,76,0.1); padding: 1.2rem 1.5rem; display: flex; align-items: center; gap: 0.8rem; font-family: var(--font-mono); font-size: 0.75rem; color: var(--gold); }
  .card-dots { display: flex; gap: 0.4rem; }
  .card-dot { width: 10px; height: 10px; border-radius: 50%; }
  .how-card-body { padding: 2rem 1.5rem; }
  .income-display { text-align: center; padding: 2rem 0; border-bottom: 1px solid rgba(201,168,76,0.1); margin-bottom: 1.5rem; }
  .income-label { font-family: var(--font-mono); font-size: 0.7rem; color: var(--gray); text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 0.5rem; }
  .income-amount { font-family: var(--font-display); font-size: 3.5rem; color: var(--gold); letter-spacing: 0.02em; }
  .income-period { font-size: 0.8rem; color: var(--gray); margin-top: 0.2rem; }
  .income-breakdown { display: flex; flex-direction: column; gap: 0.8rem; }
  .income-row { display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; }
  .income-row-label { color: var(--gray); display: flex; align-items: center; gap: 0.5rem; }
  .income-row-label::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--gold); opacity: 0.4; }
  .income-row-val { color: var(--white); font-family: var(--font-mono); font-size: 0.8rem; }
  .income-row-val.green { color: #4ade80; }

  /* AUDIENCES */
  .audiences { background: var(--dark); }
  .audience-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-top: 3rem; }
  .audience-card { background: rgba(31,56,100,0.15); border: 1px solid rgba(201,168,76,0.1); border-radius: 4px; padding: 2rem; position: relative; overflow: hidden; transition: all 0.4s ease; }
  .audience-card:hover { background: rgba(31,56,100,0.35); border-color: rgba(201,168,76,0.3); transform: translateY(-4px); }
  .audience-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, var(--gold), var(--gold-light)); transform: scaleX(0); transform-origin: left; transition: transform 0.4s ease; }
  .audience-card:hover::before { transform: scaleX(1); }
  .audience-emoji { font-size: 2.2rem; margin-bottom: 1.2rem; }
  .audience-title { font-family: var(--font-display); font-size: 1.4rem; margin-bottom: 0.8rem; color: var(--white); }
  .audience-desc { font-size: 0.88rem; line-height: 1.7; color: var(--gray); font-weight: 300; margin-bottom: 1.2rem; }
  .audience-hook { font-size: 0.82rem; color: var(--gold); font-style: italic; border-top: 1px solid rgba(201,168,76,0.1); padding-top: 1rem; line-height: 1.55; }

  /* TRUST */
  .trust { background: rgba(31,56,100,0.1); }
  .trust-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(201,168,76,0.08); margin-top: 3rem; }
  .trust-item { background: var(--dark); padding: 2rem 1.5rem; text-align: center; transition: background 0.3s; }
  .trust-item:hover { background: rgba(31,56,100,0.3); }
  .trust-icon { font-size: 2rem; margin-bottom: 1rem; }
  .trust-title { font-size: 0.88rem; font-weight: 700; color: var(--white); margin-bottom: 0.5rem; letter-spacing: 0.04em; }
  .trust-text { font-size: 0.8rem; line-height: 1.6; color: var(--gray); font-weight: 300; }

  /* TECH */
  .tech { background: var(--dark); }
  .tech-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center; }
  .tech-features { display: flex; flex-direction: column; gap: 1.5rem; }
  .tech-feature { display: flex; gap: 1.2rem; padding: 1.2rem; border: 1px solid rgba(201,168,76,0.08); border-radius: 4px; transition: all 0.3s; }
  .tech-feature:hover { background: rgba(201,168,76,0.05); border-color: rgba(201,168,76,0.2); }
  .tech-feature-icon { width: 44px; height: 44px; min-width: 44px; background: rgba(201,168,76,0.1); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; }
  .tech-feature-title { font-size: 0.95rem; font-weight: 600; color: var(--white); margin-bottom: 0.3rem; }
  .tech-feature-desc { font-size: 0.83rem; line-height: 1.6; color: var(--gray); font-weight: 300; }
  .tech-visual { position: relative; }
  .tech-phone { background: rgba(31,56,100,0.4); border: 1px solid rgba(201,168,76,0.2); border-radius: 20px; padding: 1.5rem; max-width: 280px; margin: 0 auto; position: relative; overflow: hidden; }
  .tech-phone::before { content: ''; position: absolute; top: 0; left: 30%; right: 30%; height: 3px; background: var(--gold); border-radius: 0 0 4px 4px; }
  .phone-screen { display: flex; flex-direction: column; gap: 1rem; }
  .phone-header { display: flex; justify-content: space-between; align-items: center; }
  .phone-header-title { font-family: var(--font-mono); font-size: 0.65rem; color: var(--gold); }
  .phone-header-status { font-family: var(--font-mono); font-size: 0.6rem; color: #4ade80; display: flex; align-items: center; gap: 0.3rem; }
  .phone-header-status::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: #4ade80; animation: pulse 2s infinite; }
  .phone-map { background: rgba(10,14,24,0.8); border-radius: 8px; height: 120px; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; }
  .map-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(201,168,76,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.08) 1px, transparent 1px); background-size: 20px 20px; }
  .map-pin { position: relative; z-index: 1; width: 16px; height: 16px; border-radius: 50%; background: var(--gold); box-shadow: 0 0 20px rgba(201,168,76,0.6); animation: mapPulse 2s ease-in-out infinite; }
  .map-route { position: absolute; inset: 0; z-index: 0; opacity: 0.3; }
  .phone-data { display: flex; flex-direction: column; gap: 0.5rem; }
  .phone-data-row { display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0.8rem; background: rgba(10,14,24,0.5); border-radius: 4px; font-family: var(--font-mono); font-size: 0.65rem; }
  .phone-data-label { color: var(--gray); }
  .phone-data-val { color: var(--gold); font-weight: 500; }
  .tech-float-1 { position: absolute; top: -1rem; right: -2rem; background: rgba(74,222,128,0.1); border: 1px solid rgba(74,222,128,0.3); border-radius: 4px; padding: 0.6rem 1rem; font-family: var(--font-mono); font-size: 0.65rem; color: #4ade80; animation: float1 4s ease-in-out infinite; }
  .tech-float-2 { position: absolute; bottom: 0; left: -3rem; background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.3); border-radius: 4px; padding: 0.6rem 1rem; font-family: var(--font-mono); font-size: 0.65rem; color: var(--gold); animation: float2 5s ease-in-out infinite; }

  /* CONTACT */
  .contact { background: rgba(31,56,100,0.15); }
  .contact-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: start; }
  .contact-info { display: flex; flex-direction: column; gap: 1.5rem; }
  .contact-item { display: flex; gap: 1rem; align-items: flex-start; }
  .contact-icon { width: 40px; height: 40px; min-width: 40px; background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.2); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; }
  .contact-item-title { font-size: 0.78rem; font-family: var(--font-mono); color: var(--gray); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.3rem; }
  .contact-item-val { font-size: 0.95rem; color: var(--white); font-weight: 500; }
  .contact-form { background: rgba(31,56,100,0.2); border: 1px solid rgba(201,168,76,0.12); border-radius: 4px; padding: 2.5rem; }
  .form-title { font-family: var(--font-display); font-size: 1.6rem; margin-bottom: 1.5rem; color: var(--white); }
  .form-group { margin-bottom: 1.2rem; }
  .form-group label { display: block; font-size: 0.75rem; font-family: var(--font-mono); color: var(--gold); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
  .form-group input, .form-group select, .form-group textarea { width: 100%; background: rgba(10,14,24,0.6); border: 1px solid rgba(201,168,76,0.15); border-radius: 2px; padding: 0.75rem 1rem; color: var(--white); font-family: var(--font-body); font-size: 0.9rem; outline: none; transition: border-color 0.3s; cursor: none; }
  .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: var(--gold); }
  .form-group textarea { resize: vertical; min-height: 100px; }
  .form-group select { appearance: none; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .form-group input::placeholder, .form-group textarea::placeholder { color: rgba(138,130,120,0.5); }

  /* FOOTER */
  footer { background: var(--navy-deep); border-top: 1px solid rgba(201,168,76,0.12); padding: 4rem 0 2rem; }
  .footer-top { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: 3rem; margin-bottom: 3rem; }
  .footer-logo { font-family: var(--font-display); font-size: 1.6rem; color: var(--white); margin-bottom: 1rem; letter-spacing: 0.04em; display: block; }
  .footer-logo span { color: var(--gold); }
  .footer-desc { font-size: 0.85rem; line-height: 1.7; color: var(--gray); font-weight: 300; max-width: 280px; }
  .footer-col-title { font-size: 0.75rem; font-family: var(--font-mono); color: var(--gold); text-transform: uppercase; letter-spacing: 0.15em; margin-bottom: 1.2rem; }
  .footer-links { list-style: none; display: flex; flex-direction: column; gap: 0.7rem; }
  .footer-links a { color: var(--gray); text-decoration: none; font-size: 0.85rem; transition: color 0.3s; cursor: none; }
  .footer-links a:hover { color: var(--white); }
  .footer-bottom { border-top: 1px solid rgba(201,168,76,0.08); padding-top: 1.5rem; display: flex; justify-content: space-between; align-items: center; }
  .footer-copy { font-size: 0.78rem; color: var(--gray); font-family: var(--font-mono); }
  .footer-reg { font-size: 0.75rem; color: rgba(138,130,120,0.5); font-family: var(--font-mono); }

  /* REVEAL */
  .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .reveal-delay-1 { transition-delay: 0.1s; }
  .reveal-delay-2 { transition-delay: 0.2s; }
  .reveal-delay-3 { transition-delay: 0.3s; }
  .reveal-delay-4 { transition-delay: 0.4s; }
  .reveal-delay-5 { transition-delay: 0.5s; }

  /* KEYFRAMES */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
  @keyframes mapPulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(201,168,76,0.6); } 50% { box-shadow: 0 0 0 12px rgba(201,168,76,0); } }
  @keyframes float1 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
  @keyframes float2 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(6px); } }
  @keyframes rotateBadge { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

  /* MOBILE */
  @media (max-width: 900px) {
    nav { padding: 1.2rem 1.5rem; }
    nav.scrolled { padding: 0.8rem 1.5rem; }
    .nav-links { display: none; }
    .hero-content { grid-template-columns: 1fr; padding: 7rem 1.5rem 3rem; gap: 3rem; }
    .hero-visual { display: none; }
    .container { padding: 0 1.5rem; }
    .services-grid { grid-template-columns: 1fr; }
    .how-layout { grid-template-columns: 1fr; gap: 3rem; }
    .how-visual { display: none; }
    .audience-grid { grid-template-columns: 1fr; }
    .trust-grid { grid-template-columns: 1fr 1fr; }
    .tech-layout { grid-template-columns: 1fr; gap: 3rem; }
    .tech-visual { display: none; }
    .contact-layout { grid-template-columns: 1fr; gap: 3rem; }
    .footer-top { grid-template-columns: 1fr 1fr; gap: 2rem; }
    .footer-bottom { flex-direction: column; gap: 0.5rem; text-align: center; }
    body { cursor: auto; }
    .cursor { display: none; }
    .desktop-logo { display: none; }
    .mobile-logo { display: block; height: 40px; }
  }
  @media (min-width: 901px) {
    .mobile-logo { display: none; }
    .desktop-logo { display: block; }
  }
`;

/* ─── SMOOTH SCROLL HELPER ───────────────────────────────────────── */
function scrollTo(id) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ─── CUSTOM CURSOR ──────────────────────────────────────────────── */
function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top = e.clientY + "px";
      }
    };
    document.addEventListener("mousemove", onMove);
    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + "px";
        ringRef.current.style.top = ring.current.y + "px";
      }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);
    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="cursor">
      <div className="cursor-ring" ref={ringRef} />
      <div className="cursor-dot" ref={dotRef} />
    </div>
  );
}

/* ─── SCROLL REVEAL HOOK ─────────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ─── NAV ────────────────────────────────────────────────────────── */
function Nav({ scrolled }) {
  return (
    <nav className={scrolled ? "scrolled" : ""}>
      <a href="#hero" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollTo("#hero"); }}>
        <img src={fullLogo} alt="Gearshift Logistics" className="desktop-logo" />
        <img src={iconLogo} alt="Gearshift Logistics" className="mobile-logo" />
      </a>
      <ul className="nav-links">
        {[["#services", "Services"], ["#how", "How It Works"], ["#owners", "For Owners"], ["#tech", "Technology"]].map(([href, label]) => (
          <li key={href}>
            <a href={href} onClick={(e) => { e.preventDefault(); scrollTo(href); }}>{label}</a>
          </li>
        ))}
        <li>
          <a href="#contact" className="nav-cta" onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}>Get Started</a>
        </li>
      </ul>
    </nav>
  );
}

/* ─── HERO ───────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hero-glow-2" />
      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-tag">
            <span className="hero-tag-line" />
            Lusaka &amp; Copperbelt Operations
          </div>
          <h1 className="hero-title">
            Your Vehicle.<br />
            <em>Earning.</em><br />
            Always.
          </h1>
          <p className="hero-desc">
            Gearshift Logistics Limited manages your vehicle professionally — GPS tracked, comprehensively insured, and generating consistent monthly income. You keep ownership. We handle everything else.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary" onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}>
              <span>Partner With Us</span> <span>→</span>
            </a>
            <a href="#how" className="btn-outline" onClick={(e) => { e.preventDefault(); scrollTo("#how"); }}>How It Works</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-badge">ZMW</div>
            <div className="hero-stat-grid">
              {[["100%", "Insured Fleet"], ["GPS", "Every Vehicle"], ["30d", "Exit Notice"], ["0", "Hidden Fees"]].map(([num, label]) => (
                <div className="hero-stat" key={label}>
                  <span className="hero-stat-num">{num}</span>
                  <span className="hero-stat-label">{label}</span>
                </div>
              ))}
            </div>
            <div className="hero-ticker">
              <div className="ticker-dot" />
              <span className="ticker-text">Fleet Status: Active</span>
              <span className="ticker-sub">— Lusaka + Copperbelt</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── MARQUEE ────────────────────────────────────────────────────── */
const MARQUEE_ITEMS = [
  { bold: true, text: "GPS Tracked" }, { text: "Comprehensive Insurance" },
  { bold: true, text: "Monthly Income" }, { text: "Formal Written Agreement" },
  { bold: true, text: "Dash Cam Equipped" }, { text: "Professional Branding" },
  { bold: true, text: "Full Servicing" }, { text: "Registered Zambian Company" },
];
function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee-section">
      <div className="marquee-track">
        {items.map((item, i) => (
          <div className="marquee-item" key={i}>
            {item.bold ? <b>{item.text}</b> : item.text}
            <span className="marquee-sep">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── SERVICES ───────────────────────────────────────────────────── */
const SERVICES = [
  { num: "01", icon: "🔧", title: "Mechanical Servicing", desc: "Scheduled maintenance, oil changes, filter replacements, and full mechanical inspections — all logged and documented. Your vehicle stays in peak condition at Gearshift's cost." },
  { num: "02", icon: "🛡️", title: "Insurance & Compliance", desc: "We arrange and maintain comprehensive motor vehicle insurance on every managed vehicle. Road tax, fitness certificates, and statutory compliance handled in full." },
  { num: "03", icon: "📍", title: "GPS Tracking", desc: "Real-time location monitoring, route history, and speed data — installed on every vehicle. Know exactly where your asset is, any time of day." },
  { num: "04", icon: "🎥", title: "Dash Camera System", desc: "Continuous video recording for every journey. Incident footage is retained for investigation, insurance claims, and dispute resolution." },
  { num: "05", icon: "🎨", title: "Professional Branding", desc: "Full Gearshift livery and corporate branding applied to every managed vehicle. Removed upon termination without damage to paintwork." },
  { num: "06", icon: "💰", title: "Monthly Income", desc: "Agreed upfront. Documented in a formal written agreement. Paid on schedule via mobile money or bank transfer — consistently and transparently." },
];
const DELAYS = ["reveal-delay-1", "reveal-delay-2", "reveal-delay-3", "reveal-delay-1", "reveal-delay-2", "reveal-delay-3"];
function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-header reveal">
          <div className="section-tag">What We Do</div>
          <h2 className="section-title">Everything Your Vehicle <span>Needs</span></h2>
          <p className="section-desc">When you partner with Gearshift, your vehicle receives the full professional treatment — from day one to every day after.</p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div className={`service-card reveal ${DELAYS[i]}`} key={s.num}>
              <div className="service-num">{s.num}</div>
              <div className="service-icon">{s.icon}</div>
              <div className="service-title">{s.title}</div>
              <p className="service-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── HOW IT WORKS ───────────────────────────────────────────────── */
const STEPS = [
  { num: "01", title: "You Reach Out", desc: "Contact us via DM, WhatsApp, or phone. Tell us about your vehicle and what you're looking for. The first conversation is always informal — no obligations.", delay: "reveal-delay-1" },
  { num: "02", title: "Vehicle Inspection", desc: "We conduct a joint pre-deployment inspection — fully documented and signed by both parties. The condition, mileage, and any pre-existing details are all recorded.", delay: "reveal-delay-2" },
  { num: "03", title: "Sign the Agreement", desc: "You read and sign a formal Vehicle Management Agreement. Income, services, duration, and exit terms — all in writing. Nothing left to a verbal promise.", delay: "reveal-delay-3" },
  { num: "04", title: "We Equip & Deploy", desc: "We service the vehicle, fit the GPS tracker and dash cam, apply professional Gearshift branding, confirm insurance, and deploy it into operations.", delay: "reveal-delay-4" },
  { num: "05", title: "Monthly Reporting", desc: "You receive a monthly report: revenue, mileage, maintenance activities, and any incidents. Full transparency — whether you're in Lusaka or abroad.", delay: "reveal-delay-5" },
  { num: "06", title: "You Get Paid", desc: "Your agreed income is transferred on schedule via mobile money or bank transfer. Confirmed in writing every time. Consistent. Reliable. Professional.", delay: "" },
];
function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="container">
        <div className="how-layout">
          <div>
            <div className="section-tag reveal">The Process</div>
            <h2 className="section-title reveal">From Handshake <span>to Earning</span></h2>
            <p className="section-desc reveal" style={{ marginBottom: "3rem" }}>Six clear steps from first contact to first payment. No guesswork. No surprises. Everything documented.</p>
            <div className="how-steps">
              {STEPS.map((s) => (
                <div className={`how-step reveal ${s.delay}`} key={s.num}>
                  <div className="step-num">{s.num}</div>
                  <div className="step-content">
                    <div className="step-title">{s.title}</div>
                    <p className="step-desc">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="how-visual reveal">
            <div className="how-card">
              <div className="how-card-header">
                <div className="card-dots">
                  <div className="card-dot" style={{ background: "#ff5f57" }} />
                  <div className="card-dot" style={{ background: "#febc2e" }} />
                  <div className="card-dot" style={{ background: "#28c840" }} />
                </div>
                owner-dashboard.gll
              </div>
              <div className="how-card-body">
                <div className="income-display">
                  <div className="income-label">Your Monthly Return</div>
                  <div className="income-amount">ZMW 6,000 - 10,000</div>
                  <div className="income-period">Paid on the 5th of every month</div>
                </div>
                <div className="income-breakdown">
                  {[
                    ["Insurance Status", "● Active", "green"],
                    ["GPS Tracking", "● Live", "green"],
                    ["Last Service", "12 days ago", ""],
                    ["This Month's KM", "1,847 km", ""],
                    ["Incidents", "None", "green"],
                  ].map(([label, val, cls]) => (
                    <div className="income-row" key={label}>
                      <span className="income-row-label">{label}</span>
                      <span className={`income-row-val${cls ? " " + cls : ""}`}>{val}</span>
                    </div>
                  ))}
                  <div className="income-row" style={{ borderTop: "1px solid rgba(201,168,76,0.1)", paddingTop: "0.8rem", marginTop: "0.4rem" }}>
                    <span className="income-row-label" style={{ color: "var(--gold)", fontWeight: 600 }}>Next Payment</span>
                    <span className="income-row-val" style={{ color: "var(--gold)", fontWeight: 600 }}>ZMW 2,500 →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── AUDIENCES ──────────────────────────────────────────────────── */
const AUDIENCES = [
  { emoji: "👔", title: "Salaried Professionals", desc: "You own a second vehicle that spends most of its time parked. Meanwhile, insurance, road tax, and depreciation keep costing you money. Gearshift turns that idle asset into a consistent income stream — managed entirely by us.", hook: '"Your car is losing value every day it sits idle. Let Gearshift put it to work."' },
  { emoji: "🏖️", title: "Retirees", desc: "You've built something over a lifetime. Your vehicle is part of that. Gearshift provides a reliable, professionally managed income stream from an asset you already own — without any of the day-to-day hassle.", hook: '"Retire the stress, not the income. Your vehicle keeps working — so you don\'t have to."' },
  { emoji: "✈️", title: "Diaspora & Absentee Owners", desc: "You own a vehicle in Lusaka or the Copperbelt but you're not there to manage it. Informal arrangements with relatives are unreliable. Gearshift provides GPS tracking, monthly reporting, and consistent income — from anywhere in the world.", hook: '"Your car in Zambia. Professionally managed. You stay informed — wherever you are."' },
];
function Audiences() {
  return (
    <section className="audiences" id="owners">
      <div className="container">
        <div className="section-tag reveal">Who We Serve</div>
        <h2 className="section-title reveal">Built for <span>Every Owner</span></h2>
        <p className="section-desc reveal">Whether you're a busy professional, a retiree, or living thousands of kilometres away — if you own a vehicle in Zambia, Gearshift has a solution designed for you.</p>
        <div className="audience-grid">
          {AUDIENCES.map((a, i) => (
            <div className={`audience-card reveal reveal-delay-${i + 1}`} key={a.title}>
              <div className="audience-emoji">{a.emoji}</div>
              <div className="audience-title">{a.title}</div>
              <p className="audience-desc">{a.desc}</p>
              <div className="audience-hook">{a.hook}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── TRUST ──────────────────────────────────────────────────────── */
const TRUST = [
  { icon: "📋", title: "Formal Agreement", text: "Everything governed by a written Vehicle Management Agreement. Income, services, rights, and exit terms — all in writing. No verbal arrangements." },
  { icon: "🔐", title: "You Stay the Owner", text: "The vehicle remains registered in your name at all times. Gearshift manages and operates it — but your ownership is never transferred or compromised." },
  { icon: "🏢", title: "Registered Company", text: "Gearshift Logistics Limited is a registered Zambian company. You are dealing with a legal entity — not an individual with a WhatsApp number." },
  { icon: "🚪", title: "Flexible Exit", text: "Either party can exit the agreement with 30 days' written notice. No long lock-in periods. No traps. Professional partnership — on your terms." },
];
function Trust() {
  return (
    <section className="trust">
      <div className="container">
        <div className="section-tag reveal">Why Gearshift</div>
        <h2 className="section-title reveal">Professional.<br /><span>Not Promises.</span></h2>
        <div className="trust-grid">
          {TRUST.map((t, i) => (
            <div className={`trust-item reveal reveal-delay-${i + 1}`} key={t.title}>
              <div className="trust-icon">{t.icon}</div>
              <div className="trust-title">{t.title}</div>
              <p className="trust-text">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── TECHNOLOGY ─────────────────────────────────────────────────── */
const TECH_FEATURES = [
  { icon: "📍", title: "Real-Time GPS Tracking", desc: "Live location, route history, speed monitoring, and geofence alerts. Know exactly where your vehicle is and where it has been — 24/7.", delay: "reveal-delay-1" },
  { icon: "🎥", title: "Continuous Dash Camera", desc: "Forward-facing camera recording every journey. Footage retained for incident investigation, insurance claims, and driver accountability.", delay: "reveal-delay-2" },
  { icon: "📊", title: "Monthly Owner Reports", desc: "Comprehensive monthly reports covering mileage, revenue, maintenance, and incident records. Delivered digitally — readable anywhere in the world.", delay: "reveal-delay-3" },
  { icon: "🔔", title: "Incident Notifications", desc: "Gearshift monitors operational data and notifies owners immediately of any incident, unusual activity, or maintenance requirement.", delay: "reveal-delay-4" },
];
function Technology() {
  return (
    <section className="tech" id="tech">
      <div className="container">
        <div className="tech-layout">
          <div>
            <div className="section-tag reveal">Technology</div>
            <h2 className="section-title reveal">Your Asset.<br /><span>Always Visible.</span></h2>
            <p className="section-desc reveal" style={{ marginBottom: "2.5rem" }}>Every Gearshift vehicle is equipped with real-time GPS tracking and a continuous dash camera system. Your vehicle is never out of sight.</p>
            <div className="tech-features">
              {TECH_FEATURES.map((f) => (
                <div className={`tech-feature reveal ${f.delay}`} key={f.title}>
                  <div className="tech-feature-icon">{f.icon}</div>
                  <div className="tech-feature-text">
                    <div className="tech-feature-title">{f.title}</div>
                    <p className="tech-feature-desc">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="tech-visual reveal">
            <div className="tech-float-1">● LIVE TRACKING</div>
            <div className="tech-phone">
              <div className="phone-screen">
                <div className="phone-header">
                  <span className="phone-header-title">GEARSHIFT MONITOR</span>
                  <span className="phone-header-status">LIVE</span>
                </div>
                <div className="phone-map">
                  <div className="map-grid" />
                  <svg className="map-route" viewBox="0 0 200 120">
                    <path d="M 20 90 Q 60 20 100 60 Q 140 100 180 40" stroke="rgba(201,168,76,0.4)" strokeWidth="2" fill="none" strokeDasharray="4 4" />
                  </svg>
                  <div className="map-pin" />
                </div>
                <div className="phone-data">
                  {[["SPEED", "62 km/h"], ["LOCATION", "Cairo Rd, LSK"], ["STATUS", "IN TRANSIT"], ["TODAY KM", "143 km"]].map(([label, val]) => (
                    <div className="phone-data-row" key={label}>
                      <span className="phone-data-label">{label}</span>
                      <span className="phone-data-val" style={label === "STATUS" ? { color: "#4ade80" } : {}}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="tech-float-2">📅 NEXT PAYMENT IN 8 DAYS</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ────────────────────────────────────────────────────── */
const CONTACT_ITEMS = [
  { icon: "📍", title: "Office", val: "Lusaka, Zambia", delay: "reveal-delay-1" },
  { icon: "📱", title: "WhatsApp / Phone", val: "[+260 XXX XXX XXX]", delay: "reveal-delay-2" },
  { icon: "✉️", title: "Email", val: "info@gearshiftlogistics.co.zm", delay: "reveal-delay-3" },
  { icon: "🕐", title: "Operating Hours", val: "Mon–Fri: 08:00–17:00\nSat: 08:00–12:00", delay: "reveal-delay-4" },
  { icon: "🌍", title: "Operating Area", val: "Lusaka & Copperbelt", delay: "reveal-delay-5" },
];
function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", vehicle: "", location: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-tag reveal">Get Started</div>
        <h2 className="section-title reveal">Let's Talk About <span>Your Vehicle</span></h2>
        <p className="section-desc reveal" style={{ marginBottom: "3.5rem" }}>No obligation. No pressure. Just an honest conversation about what Gearshift can do for your vehicle and your income.</p>
        <div className="contact-layout">
          <div>
            <div className="contact-info">
              {CONTACT_ITEMS.map((c) => (
                <div className={`contact-item reveal ${c.delay}`} key={c.title}>
                  <div className="contact-icon">{c.icon}</div>
                  <div>
                    <div className="contact-item-title">{c.title}</div>
                    <div className="contact-item-val" style={{ whiteSpace: "pre-line" }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal reveal-delay-2">
            <div className="contact-form">
              <div className="form-title">Start the Conversation</div>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Phone / WhatsApp</label>
                  <input type="tel" placeholder="+260 777 600 184" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Vehicle Type</label>
                <select value={form.vehicle} onChange={(e) => setForm({ ...form, vehicle: e.target.value })}>
                  <option value="" disabled>Select your vehicle type</option>
                  {["Saloon / Sedan", "SUV / 4x4", "Pickup Truck", "Minibus / Combi", "Light Commercial", "Other"].map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Your Location</label>
                <select value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>
                  <option value="" disabled>Where are you based?</option>
                  {["Lusaka", "Kitwe", "Ndola", "Outside Zambia (Diaspora)", "Other"].map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Message (Optional)</label>
                <textarea placeholder="Tell us a bit about your vehicle or any questions you have..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
              <button
                className="btn-primary"
                style={{ width: "100%", justifyContent: "center", fontFamily: "var(--font-body)", fontSize: "0.9rem", background: submitted ? "#4ade80" : "", color: submitted ? "var(--navy-deep)" : "" }}
                onClick={handleSubmit}
              >
                {submitted ? <span>✓ Enquiry Received</span> : <><span>Send Enquiry</span> <span>→</span></>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo">GEAR<span>SHIFT</span></span>
            <p className="footer-desc">Professional vehicle management for owners who want their assets working — GPS tracked, insured, branded, and earning. Lusaka &amp; Copperbelt, Zambia.</p>
          </div>
          <div>
            <div className="footer-col-title">Services</div>
            <ul className="footer-links">
              {["Mechanical Servicing", "Insurance Management", "GPS Tracking", "Dash Camera", "Vehicle Branding"].map((item) => (
                <li key={item}><a href="#services" onClick={(e) => { e.preventDefault(); scrollTo("#services"); }}>{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Company</div>
            <ul className="footer-links">
              {[["#how", "How It Works"], ["#owners", "For Owners"], ["#tech", "Technology"], ["#contact", "Contact Us"], ["#contact", "Become an Agent"]].map(([href, label]) => (
                <li key={label}><a href={href} onClick={(e) => { e.preventDefault(); scrollTo(href); }}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Legal</div>
            <ul className="footer-links">
              {["Vehicle Owner Agreement", "Driver Agreement", "Agent Agreement", "Privacy Policy"].map((item) => (
                <li key={item}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© 2025 Gearshift Logistics Limited. All rights reserved.</div>
          <div className="footer-reg">Registered in the Republic of Zambia · PACRA No. [XXXXXXXX]</div>
        </div>
      </div>
    </footer>
  );
}

/* ─── APP ────────────────────────────────────────────────────────── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useReveal();

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Cursor />
      <Nav scrolled={scrolled} />
      <Hero />
      <Marquee />
      <Services />
      <HowItWorks />
      <Audiences />
      <Trust />
      <Technology />
      <Contact />
      <Footer />
    </>
  );
}
