const fs = require('fs');

const allSystems = JSON.parse(fs.readFileSync('scripts/all_systems.json', 'utf8'));
const systemsJsonString = JSON.stringify(allSystems).replace(/<\/script>/gi, '<\\/script>');

const htmlTemplate = `<!DOCTYPE html>
<html lang="en" data-theme="linear">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Praveen Kumar — 200+ Production-Grade DESIGN.md Design Systems | praveenuxui.online</title>
  <meta name="description" content="200+ production-grade DESIGN.md design systems for the world's best apps. Framework-neutral plus SwiftUI, Jetpack Compose, and Expo. Hand one to your AI agent, ship pixel-matched UI.">
  <meta name="robots" content="index, follow">
  <meta name="theme-color" content="#08090a">
  <link rel="canonical" href="https://praveenuxui.online/">
  
  <!-- Open Graph / Twitter Card -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="Praveen Kumar — 200+ Production-Grade DESIGN.md Design Systems">
  <meta property="og:description" content="200+ production-grade DESIGN.md design systems for the world's best apps. Framework-neutral plus SwiftUI, Jetpack Compose, and Expo.">
  <meta property="og:url" content="https://praveenuxui.online/">
  <meta property="og:image" content="https://praveenuxui.online/assets/avatar.png">
  <meta property="og:image:alt" content="Praveen Kumar">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:creator" content="@praveenuxui">
  <meta name="twitter:image" content="https://praveenuxui.online/assets/avatar.png">

  <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "url": "https://praveenuxui.online/",
      "mainEntity": {
        "@type": "Person",
        "name": "Praveen Kumar",
        "url": "https://praveenuxui.online/"
      }
    }
  </script>

  <!-- Favicon -->
  <link rel="icon" type="image/png" href="assets/avatar.png">

  <!-- Google Fonts: Inter, Geist Mono, Newsreader -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap" rel="stylesheet">
  
  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>

  <style>
    /* ==========================================================================
       CSS VARIABLES & THEME ENGINE (Linear, Stripe, Supabase, Vercel, Claude)
       ========================================================================== */
    :root {
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      --font-mono: 'Geist Mono', 'JetBrains Mono', monospace;
      --font-editorial: 'Newsreader', serif;
      --transition-smooth: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* THEME 1: LINEAR (Default) */
    html[data-theme="linear"] {
      --bg-canvas: #08090a;
      --bg-surface: #101214;
      --bg-surface-elevated: #16181b;
      --bg-surface-hover: #1c1f24;
      --border-subtle: rgba(255, 255, 255, 0.08);
      --border-hover: rgba(255, 255, 255, 0.18);
      --border-focus: #5e6ad2;
      --text-primary: #f7f8f8;
      --text-secondary: #8a8f98;
      --text-muted: #62666d;
      --accent: #5e6ad2;
      --accent-glow: rgba(94, 106, 210, 0.35);
      --accent-secondary: #808bf5;
      --badge-bg: rgba(94, 106, 210, 0.12);
      --badge-border: rgba(94, 106, 210, 0.28);
      --badge-text: #a5affb;
      --radius-sm: 6px;
      --radius-md: 10px;
      --radius-lg: 16px;
      --card-shadow: 0 1px 2px rgba(0,0,0,0.4), 0 8px 30px rgba(0,0,0,0.6);
      --glow-gradient: radial-gradient(circle at 50% -20%, rgba(94, 106, 210, 0.22), transparent 70%);
      --header-blur: blur(16px);
      --hero-tag: "LINEAR AESTHETIC · OBSIDIAN VOID & VIOLET GLOW";
    }

    /* THEME 2: STRIPE */
    html[data-theme="stripe"] {
      --bg-canvas: #0f111a;
      --bg-surface: #181c2b;
      --bg-surface-elevated: #21273d;
      --bg-surface-hover: #29304a;
      --border-subtle: rgba(99, 91, 255, 0.18);
      --border-hover: rgba(99, 91, 255, 0.4);
      --border-focus: #635bff;
      --text-primary: #ffffff;
      --text-secondary: #a3acb9;
      --text-muted: #6b778c;
      --accent: #635bff;
      --accent-glow: rgba(99, 91, 255, 0.45);
      --accent-secondary: #00d4ff;
      --badge-bg: rgba(99, 91, 255, 0.16);
      --badge-border: rgba(99, 91, 255, 0.35);
      --badge-text: #b8b3ff;
      --radius-sm: 8px;
      --radius-md: 14px;
      --radius-lg: 20px;
      --card-shadow: 0 15px 35px rgba(0,0,0,0.5), 0 5px 15px rgba(99,91,255,0.08);
      --glow-gradient: radial-gradient(ellipse at 70% -10%, rgba(99, 91, 255, 0.35), transparent 60%), radial-gradient(ellipse at 10% 20%, rgba(0, 212, 255, 0.2), transparent 50%);
      --header-blur: blur(20px);
      --hero-tag: "STRIPE AESTHETIC · WEIGHT-300 ELEGANCE & AMBIENT MESH";
    }

    /* THEME 3: SUPABASE */
    html[data-theme="supabase"] {
      --bg-canvas: #121212;
      --bg-surface: #1c1c1c;
      --bg-surface-elevated: #242424;
      --bg-surface-hover: #2e2e2e;
      --border-subtle: rgba(255, 255, 255, 0.1);
      --border-hover: rgba(62, 207, 142, 0.4);
      --border-focus: #3ecf8e;
      --text-primary: #ededed;
      --text-secondary: #9e9e9e;
      --text-muted: #666666;
      --accent: #3ecf8e;
      --accent-glow: rgba(62, 207, 142, 0.3);
      --accent-secondary: #24b47e;
      --badge-bg: rgba(62, 207, 142, 0.1);
      --badge-border: rgba(62, 207, 142, 0.28);
      --badge-text: #3ecf8e;
      --radius-sm: 4px;
      --radius-md: 8px;
      --radius-lg: 12px;
      --card-shadow: 0 2px 4px rgba(0,0,0,0.5), 0 10px 20px rgba(0,0,0,0.4);
      --glow-gradient: radial-gradient(circle at 50% 0%, rgba(62, 207, 142, 0.18), transparent 65%);
      --header-blur: blur(12px);
      --hero-tag: "SUPABASE AESTHETIC · DARK EMERALD & CODE-FIRST PRECISION";
    }

    /* THEME 4: VERCEL */
    html[data-theme="vercel"] {
      --bg-canvas: #000000;
      --bg-surface: #0a0a0a;
      --bg-surface-elevated: #111111;
      --bg-surface-hover: #171717;
      --border-subtle: #222222;
      --border-hover: #444444;
      --border-focus: #ffffff;
      --text-primary: #ffffff;
      --text-secondary: #888888;
      --text-muted: #555555;
      --accent: #ffffff;
      --accent-glow: rgba(255, 255, 255, 0.2);
      --accent-secondary: #cccccc;
      --badge-bg: #111111;
      --badge-border: #333333;
      --badge-text: #ffffff;
      --radius-sm: 4px;
      --radius-md: 6px;
      --radius-lg: 8px;
      --card-shadow: 0 0 0 1px var(--border-subtle);
      --glow-gradient: radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.12), transparent 60%);
      --header-blur: blur(10px);
      --hero-tag: "VERCEL AESTHETIC · MONOCHROME PRECISION & GEIST TYPOGRAPHY";
    }

    /* THEME 5: CLAUDE */
    html[data-theme="claude"] {
      --bg-canvas: #1b1917;
      --bg-surface: #24221f;
      --bg-surface-elevated: #2d2a26;
      --bg-surface-hover: #36322e;
      --border-subtle: rgba(217, 119, 87, 0.18);
      --border-hover: rgba(217, 119, 87, 0.4);
      --border-focus: #d97757;
      --text-primary: #f5f4ef;
      --text-secondary: #b5b0a6;
      --text-muted: #787368;
      --accent: #d97757;
      --accent-glow: rgba(217, 119, 87, 0.35);
      --accent-secondary: #f09577;
      --badge-bg: rgba(217, 119, 87, 0.12);
      --badge-border: rgba(217, 119, 87, 0.28);
      --badge-text: #f09577;
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 18px;
      --card-shadow: 0 4px 20px rgba(0,0,0,0.5);
      --glow-gradient: radial-gradient(circle at 50% 0%, rgba(217, 119, 87, 0.2), transparent 70%);
      --header-blur: blur(18px);
      --hero-tag: "CLAUDE AESTHETIC · WARM TERRACOTTA & EDITORIAL THOUGHT";
    }

    /* RESET & BASE */
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      background-color: var(--bg-canvas);
      color: var(--text-primary);
      font-family: var(--font-sans);
      font-size: 15px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      overflow-x: hidden;
      transition: background-color 0.35s ease, color 0.35s ease;
      position: relative;
      min-height: 100vh;
    }

    .ambient-bg {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      background: var(--glow-gradient);
      transition: background 0.4s ease;
    }

    .grid-lines {
      position: fixed;
      inset: 0;
      background-size: 40px 40px;
      background-image: 
        linear-gradient(to right, var(--border-subtle) 1px, transparent 1px),
        linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px);
      opacity: 0.3;
      mask-image: radial-gradient(circle at 50% 30%, black 20%, transparent 80%);
      -webkit-mask-image: radial-gradient(circle at 50% 30%, black 20%, transparent 80%);
      pointer-events: none;
      z-index: 0;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    /* HEADER */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(8, 9, 10, 0.85);
      background: color-mix(in srgb, var(--bg-canvas) 85%, transparent);
      backdrop-filter: var(--header-blur);
      -webkit-backdrop-filter: var(--header-blur);
      border-bottom: 1px solid var(--border-subtle);
      transition: var(--transition-smooth);
    }

    .header-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0.85rem 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .brand-mark {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-weight: 700;
      font-size: 1.05rem;
      letter-spacing: -0.02em;
    }

    .brand-avatar-mini {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1.5px solid var(--accent);
      object-fit: cover;
      box-shadow: 0 0 10px var(--accent-glow);
      transition: var(--transition-smooth);
    }

    .brand-avatar-mini:hover {
      transform: scale(1.08) rotate(2deg);
    }

    .brand-label {
      display: flex;
      flex-direction: column;
    }

    .brand-title {
      color: var(--text-primary);
      font-weight: 700;
      line-height: 1.1;
    }

    .brand-domain {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--text-secondary);
      letter-spacing: 0.02em;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .nav-link {
      font-size: 0.88rem;
      font-weight: 500;
      color: var(--text-secondary);
      transition: var(--transition-smooth);
      position: relative;
    }

    .nav-link:hover, .nav-link.active {
      color: var(--text-primary);
    }

    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: -6px;
      left: 0;
      width: 100%;
      height: 2px;
      background: var(--accent);
      border-radius: 2px;
    }

    /* THEME SWITCHER */
    .theme-switcher-wrapper {
      display: flex;
      align-items: center;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: 40px;
      padding: 3px;
      gap: 2px;
    }

    .theme-pill-btn {
      background: transparent;
      border: none;
      color: var(--text-secondary);
      font-size: 0.78rem;
      font-weight: 500;
      font-family: var(--font-sans);
      padding: 0.35rem 0.8rem;
      border-radius: 30px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.35rem;
      transition: var(--transition-smooth);
    }

    .theme-pill-btn:hover {
      color: var(--text-primary);
    }

    .theme-pill-btn.active {
      background: var(--bg-surface-elevated);
      color: var(--text-primary);
      box-shadow: 0 1px 3px rgba(0,0,0,0.3);
      border: 1px solid var(--border-hover);
    }

    .theme-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }
    .theme-dot.linear { background: #5e6ad2; box-shadow: 0 0 6px #5e6ad2; }
    .theme-dot.stripe { background: #635bff; box-shadow: 0 0 6px #00d4ff; }
    .theme-dot.supabase { background: #3ecf8e; box-shadow: 0 0 6px #3ecf8e; }
    .theme-dot.vercel { background: #ffffff; box-shadow: 0 0 6px #ffffff; }
    .theme-dot.claude { background: #d97757; box-shadow: 0 0 6px #d97757; }

    /* MOBILE HAMBURGER */
    .mobile-menu-btn {
      display: none;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      color: var(--text-primary);
      padding: 0.5rem;
      border-radius: var(--radius-sm);
      cursor: pointer;
    }

    /* MOBILE DRAWER */
    .mobile-drawer {
      position: fixed;
      top: 0;
      right: -320px;
      width: 300px;
      height: 100vh;
      background: var(--bg-surface);
      border-left: 1px solid var(--border-subtle);
      z-index: 1000;
      padding: 2rem 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      transition: right 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      box-shadow: -10px 0 30px rgba(0,0,0,0.5);
    }

    .mobile-drawer.open {
      right: 0;
    }

    .drawer-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.6);
      backdrop-filter: blur(4px);
      z-index: 999;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .drawer-overlay.open {
      opacity: 1;
      pointer-events: auto;
    }

    /* HERO */
    .hero-section {
      position: relative;
      z-index: 1;
      max-width: 1280px;
      margin: 0 auto;
      padding: 4.5rem 1.5rem 3rem;
      display: grid;
      grid-template-columns: 1fr 340px;
      gap: 3.5rem;
      align-items: center;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-family: var(--font-mono);
      font-size: 0.75rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      padding: 0.35rem 0.85rem;
      background: var(--badge-bg);
      border: 1px solid var(--badge-border);
      color: var(--badge-text);
      border-radius: 30px;
      margin-bottom: 1.5rem;
      font-weight: 600;
    }

    .pulse-dot {
      width: 7px;
      height: 7px;
      background: var(--accent);
      border-radius: 50%;
      box-shadow: 0 0 8px var(--accent);
      animation: pulse 2s infinite ease-in-out;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(0.85); }
    }

    .hero-title {
      font-size: 3.25rem;
      font-weight: 800;
      letter-spacing: -0.035em;
      line-height: 1.1;
      margin-bottom: 1.25rem;
      color: var(--text-primary);
    }

    .hero-title span.accent {
      color: var(--accent);
      position: relative;
      display: inline-block;
    }

    .hero-subtitle {
      font-size: 1.15rem;
      color: var(--text-secondary);
      max-width: 660px;
      line-height: 1.6;
      margin-bottom: 2rem;
    }

    .hero-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .btn-primary {
      background: var(--accent);
      color: #ffffff;
      border: none;
      padding: 0.85rem 1.65rem;
      font-size: 0.92rem;
      font-weight: 600;
      border-radius: var(--radius-md);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      transition: var(--transition-smooth);
      box-shadow: 0 4px 15px var(--accent-glow);
      position: relative;
      overflow: hidden;
    }

    html[data-theme="vercel"] .btn-primary {
      color: #000000;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px var(--accent-glow);
      filter: brightness(1.1);
    }

    .btn-primary::after,
    .btn-secondary::after {
      content: '';
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(115deg, transparent 38%, rgba(255,255,255,.18) 48%, transparent 58%);
      transform: translateX(-120%);
      transition: transform 550ms cubic-bezier(.16,1,.3,1);
    }

    .btn-primary:hover::after,
    .btn-secondary:hover::after {
      transform: translateX(120%);
    }

    .btn-secondary {
      background: var(--bg-surface);
      color: var(--text-primary);
      border: 1px solid var(--border-subtle);
      padding: 0.85rem 1.5rem;
      font-size: 0.92rem;
      font-weight: 500;
      border-radius: var(--radius-md);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      transition: var(--transition-smooth);
      position: relative;
      overflow: hidden;
    }

    .btn-secondary:hover {
      background: var(--bg-surface-elevated);
      border-color: var(--border-hover);
      transform: translateY(-2px);
    }

    .kbd-tag {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      padding: 0.15rem 0.4rem;
      background: rgba(255, 255, 255, 0.08);
      border-radius: 4px;
      color: var(--text-secondary);
      border: 1px solid var(--border-subtle);
    }

    /* AVATAR HERO CARD */
    .avatar-hero-card {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 2.25rem 1.75rem;
      box-shadow: var(--card-shadow);
      transform-style: preserve-3d;
      will-change: transform;
      transition: border-color 0.22s cubic-bezier(0.16, 1, 0.3, 1),
                  box-shadow 0.22s cubic-bezier(0.16, 1, 0.3, 1),
                  transform 0.12s ease-out;
      animation: referenceCardIn 900ms cubic-bezier(.16, 1, .3, 1) both;
      overflow: hidden;
    }

    .avatar-hero-card:hover {
      border-color: var(--border-hover);
    }

    .avatar-hero-card::after {
      content: '';
      position: absolute;
      inset: -35%;
      pointer-events: none;
      background: linear-gradient(115deg, transparent 38%, rgba(255, 255, 255, 0.12) 48%, transparent 58%);
      transform: translateX(-85%) rotate(4deg);
      transition: transform 650ms cubic-bezier(.16, 1, .3, 1);
      z-index: 2;
    }

    .avatar-hero-card:hover::after {
      transform: translateX(85%) rotate(4deg);
    }

    .avatar-hero-card > * {
      transform: translateZ(28px);
    }

    .avatar-hero-card.is-poked {
      animation: referenceCardPoke 520ms cubic-bezier(.22, 1, .36, 1);
    }

    @keyframes referenceCardIn {
      from { opacity: 0; transform: translateY(28px) rotateX(-8deg) scale(.96); }
      to { opacity: 1; transform: translateY(0) rotateX(0) scale(1); }
    }

    @keyframes referenceCardPoke {
      0% { scale: 1 1; }
      30% { scale: 1.055 .93; }
      60% { scale: .97 1.04; }
      100% { scale: 1 1; }
    }

    .theme-reveal {
      position: fixed;
      width: 1px;
      height: 1px;
      left: 0;
      top: 0;
      z-index: 44;
      pointer-events: none;
      border-radius: 50%;
      background: var(--reveal-accent);
      box-shadow: 0 0 80px 20px var(--reveal-glow);
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    }

    .avatar-frame {
      position: relative;
      width: 170px;
      height: 170px;
      margin-bottom: 1.5rem;
    }

    .avatar-frame::before {
      content: '';
      position: absolute;
      inset: -6px;
      border-radius: 50%;
      background: conic-gradient(from 180deg at 50% 50%, var(--accent), var(--accent-secondary), var(--accent));
      opacity: 0.8;
      filter: blur(10px);
      z-index: 0;
      animation: rotateRing 8s linear infinite;
    }

    @keyframes rotateRing {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .avatar-img {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
      background: #000000;
      border: 3px solid var(--bg-surface);
      z-index: 1;
    }

    .avatar-card-name {
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: -0.015em;
      color: var(--text-primary);
      margin-bottom: 0.25rem;
    }

    .avatar-card-role {
      font-family: var(--font-mono);
      font-size: 0.78rem;
      color: var(--accent);
      margin-bottom: 1rem;
      font-weight: 500;
    }

    .avatar-status-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.75rem;
      color: var(--text-secondary);
      background: var(--bg-surface-elevated);
      padding: 0.35rem 0.75rem;
      border-radius: 20px;
      border: 1px solid var(--border-subtle);
    }

    .avatar-status-pill .indicator {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #10b981;
      box-shadow: 0 0 6px #10b981;
    }

    /* REPO BANNER */
    .repo-banner {
      max-width: 1280px;
      margin: 0 auto 3rem;
      padding: 0 1.5rem;
    }

    .repo-banner-inner {
      background: linear-gradient(90deg, rgba(94, 106, 210, 0.12), rgba(99, 91, 255, 0.08));
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 1.25rem 1.75rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      flex-wrap: wrap;
    }

    .repo-banner-text {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .repo-icon {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: var(--bg-surface-elevated);
      border: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent);
      flex-shrink: 0;
    }

    .repo-info h3 {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--text-primary);
    }

    .repo-info p {
      font-size: 0.85rem;
      color: var(--text-secondary);
    }

    /* STATS */
    .stats-strip {
      max-width: 1280px;
      margin: 0 auto 4rem;
      padding: 0 1.5rem;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 1.75rem 2rem;
    }

    .stat-item {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 800;
      color: var(--text-primary);
      font-family: var(--font-mono);
      letter-spacing: -0.03em;
    }

    .stat-value span.unit {
      color: var(--accent);
      font-size: 1.25rem;
    }

    .stat-label {
      font-size: 0.82rem;
      color: var(--text-secondary);
      font-weight: 500;
    }

    /* SECTION BASICS */
    .section-container {
      position: relative;
      z-index: 1;
      max-width: 1280px;
      margin: 0 auto;
      padding: 3rem 1.5rem 5rem;
    }

    .section-header {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-bottom: 2.5rem;
    }

    .section-eyebrow {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      font-weight: 600;
    }

    .section-title {
      font-size: 2.25rem;
      font-weight: 800;
      letter-spacing: -0.025em;
      color: var(--text-primary);
    }

    .section-desc {
      color: var(--text-secondary);
      font-size: 1rem;
      max-width: 780px;
    }

    /* DIRECTORY CONTROLS & SEARCH */
    .directory-controls {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      margin-bottom: 2rem;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 1.25rem;
    }

    .search-row {
      display: flex;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .search-input-wrap {
      flex: 1;
      min-width: 280px;
      position: relative;
      display: flex;
      align-items: center;
    }

    .search-input-wrap i {
      position: absolute;
      left: 1rem;
      color: var(--text-muted);
      width: 18px;
      height: 18px;
    }

    .search-input {
      width: 100%;
      background: var(--bg-surface-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-primary);
      padding: 0.8rem 1rem 0.8rem 2.85rem;
      border-radius: var(--radius-md);
      font-size: 0.92rem;
      font-family: var(--font-sans);
      outline: none;
      transition: var(--transition-smooth);
    }

    .search-input:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 2px var(--accent-glow);
    }

    .source-filter-pills {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      background: var(--bg-surface-elevated);
      padding: 3px;
      border-radius: 30px;
      border: 1px solid var(--border-subtle);
    }

    .source-pill-btn {
      background: transparent;
      border: none;
      color: var(--text-secondary);
      font-size: 0.78rem;
      font-weight: 500;
      padding: 0.35rem 0.8rem;
      border-radius: 20px;
      cursor: pointer;
      transition: var(--transition-smooth);
    }

    .source-pill-btn.active {
      background: var(--accent);
      color: #ffffff;
    }

    html[data-theme="vercel"] .source-pill-btn.active {
      color: #000000;
    }

    /* SORT CONTROLS */
    .sort-select {
      background: var(--bg-surface-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      font-size: 0.8rem;
      padding: 0.4rem 0.85rem;
      border-radius: var(--radius-sm);
      outline: none;
      font-family: var(--font-sans);
      cursor: pointer;
    }

    .filter-pills {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .filter-btn {
      background: var(--bg-surface-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      font-size: 0.8rem;
      font-weight: 500;
      padding: 0.4rem 0.85rem;
      border-radius: 30px;
      cursor: pointer;
      transition: var(--transition-smooth);
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }

    .filter-btn:hover {
      color: var(--text-primary);
      border-color: var(--border-hover);
    }

    .filter-btn.active {
      background: var(--accent);
      color: #ffffff;
      border-color: var(--accent);
    }

    html[data-theme="vercel"] .filter-btn.active {
      color: #000000;
    }

    /* RESULTS META */
    .results-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1rem;
      font-family: var(--font-mono);
      font-size: 0.78rem;
      color: var(--text-muted);
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .export-stack-btn {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      color: var(--text-primary);
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.35rem 0.85rem;
      border-radius: var(--radius-sm);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      transition: var(--transition-smooth);
    }

    .export-stack-btn:hover {
      background: var(--accent);
      color: #ffffff;
      border-color: var(--accent);
    }

    html[data-theme="vercel"] .export-stack-btn:hover {
      color: #000000;
    }

    /* CARDS GRID */
    .systems-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.25rem;
    }

    .system-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 1.4rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: var(--transition-smooth);
      position: relative;
      cursor: pointer;
      transform-style: preserve-3d;
      overflow: hidden;
      will-change: transform;
    }

    .system-card::after,
    .case-card::after {
      content: '';
      position: absolute;
      inset: -35%;
      pointer-events: none;
      background: linear-gradient(115deg, transparent 40%, rgba(255,255,255,.09) 49%, transparent 58%);
      transform: translateX(-100%);
      transition: transform 650ms cubic-bezier(.16,1,.3,1);
      z-index: 4;
    }

    .system-card:hover::after,
    .case-card:hover::after {
      transform: translateX(100%);
    }

    .system-card > *,
    .case-card > * {
      transform: translateZ(18px);
    }

    .system-card:hover {
      border-color: var(--border-hover);
      transform: translateY(-3px);
      box-shadow: var(--card-shadow);
    }

    .card-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 0.75rem;
      gap: 0.5rem;
    }

    .card-brand {
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--text-primary);
      display: flex;
      align-items: center;
      gap: 0.45rem;
    }

    .star-btn {
      background: transparent;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      padding: 2px 4px;
      font-size: 1rem;
      transition: var(--transition-smooth);
    }

    .star-btn:hover, .star-btn.starred {
      color: #f59e0b;
      transform: scale(1.15);
    }

    .card-category-badges {
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }

    .card-category {
      font-family: var(--font-mono);
      font-size: 0.68rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      background: var(--bg-surface-elevated);
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
      border: 1px solid var(--border-subtle);
    }

    .card-source-tag {
      font-family: var(--font-mono);
      font-size: 0.65rem;
      color: var(--accent);
      background: var(--badge-bg);
      border: 1px solid var(--badge-border);
      padding: 0.15rem 0.45rem;
      border-radius: 4px;
    }

    .card-aesthetic {
      font-size: 0.88rem;
      color: var(--text-secondary);
      line-height: 1.5;
      margin-bottom: 1.25rem;
      flex-grow: 1;
    }

    .card-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 0.85rem;
      border-top: 1px solid var(--border-subtle);
      gap: 0.5rem;
    }

    .card-badge-accent {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--text-secondary);
    }

    .swatch {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
    }

    .card-actions-row {
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }

    .btn-action-sm {
      background: var(--bg-surface-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-primary);
      font-size: 0.72rem;
      font-weight: 600;
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-sm);
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      cursor: pointer;
      transition: var(--transition-smooth);
    }

    .btn-action-sm:hover {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
    }

    html[data-theme="vercel"] .btn-action-sm:hover {
      color: #000000;
    }

    /* SPEC MODAL DRAWER */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.75);
      backdrop-filter: blur(8px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.25s ease;
      padding: 1rem;
    }

    .modal-backdrop.open {
      opacity: 1;
      pointer-events: auto;
    }

    .spec-modal {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      width: 100%;
      max-width: 840px;
      max-height: 90vh;
      display: flex;
      flex-direction: column;
      box-shadow: 0 25px 60px rgba(0,0,0,0.8);
      transform: scale(0.96) translateY(10px);
      transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      overflow: hidden;
    }

    .modal-backdrop.open .spec-modal {
      transform: scale(1) translateY(0);
    }

    .modal-header {
      padding: 1.5rem;
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      background: var(--bg-surface-elevated);
    }

    .modal-title-group {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .modal-swatch {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      box-shadow: 0 0 14px var(--accent-glow);
    }

    .modal-title {
      font-size: 1.35rem;
      font-weight: 800;
      color: var(--text-primary);
    }

    .modal-close-btn {
      background: transparent;
      border: none;
      color: var(--text-secondary);
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: var(--transition-smooth);
    }

    .modal-close-btn:hover {
      background: rgba(255, 255, 255, 0.1);
      color: var(--text-primary);
    }

    .modal-body {
      padding: 1.75rem;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    /* LIVE COMPONENT SIMULATOR BOX */
    .simulator-container {
      background: var(--bg-canvas);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .simulator-title-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .simulator-preview-stage {
      display: flex;
      align-items: center;
      justify-content: space-around;
      flex-wrap: wrap;
      gap: 1.25rem;
      padding: 1.25rem 0.5rem;
      background: rgba(255, 255, 255, 0.02);
      border-radius: var(--radius-sm);
    }

    .sim-button {
      padding: 0.7rem 1.4rem;
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.88rem;
      border: none;
      cursor: pointer;
      transition: transform 0.15s ease, filter 0.15s ease;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
    }

    .sim-button:hover {
      transform: translateY(-2px);
      filter: brightness(1.1);
    }

    .sim-button:active {
      transform: scale(0.97);
    }

    #simToggle:checked + #simSlider {
      background-color: var(--sim-color, var(--accent));
    }

    .contrast-badge {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }

    .spec-banner-box {
      background: var(--bg-surface-elevated);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 1.25rem;
      font-size: 0.95rem;
      color: var(--text-primary);
      line-height: 1.6;
    }

    .code-tabs-nav {
      display: flex;
      gap: 0.5rem;
      border-bottom: 1px solid var(--border-subtle);
      padding-bottom: 0.75rem;
      flex-wrap: wrap;
    }

    .code-tab-btn {
      background: transparent;
      border: none;
      color: var(--text-secondary);
      font-family: var(--font-mono);
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0.4rem 0.85rem;
      border-radius: var(--radius-sm);
      cursor: pointer;
      transition: var(--transition-smooth);
    }

    .code-tab-btn.active {
      background: var(--bg-surface-elevated);
      color: var(--accent);
      border: 1px solid var(--border-hover);
    }

    .ai-tool-selector {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--text-secondary);
    }

    .ai-select {
      background: var(--bg-surface-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-primary);
      font-size: 0.75rem;
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-sm);
      outline: none;
      font-family: var(--font-mono);
    }

    .code-snippet-box {
      background: #050608;
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 1.25rem;
      font-family: var(--font-mono);
      font-size: 0.82rem;
      color: #e2e8f0;
      white-space: pre-wrap;
      word-break: break-word;
      position: relative;
      max-height: 260px;
      overflow-y: auto;
    }

    .copy-snippet-btn {
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #ffffff;
      padding: 0.35rem 0.75rem;
      border-radius: var(--radius-sm);
      font-size: 0.75rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }

    .copy-snippet-btn:hover {
      background: var(--accent);
    }

    .modal-footer {
      padding: 1.25rem 1.75rem;
      background: var(--bg-surface-elevated);
      border-top: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
    }

    /* CONTACT MODAL */
    .contact-modal {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      width: 100%;
      max-width: 540px;
      padding: 2rem;
      box-shadow: 0 25px 60px rgba(0,0,0,0.8);
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .contact-options-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
    }

    .contact-option-card {
      background: var(--bg-surface-elevated);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 1rem;
      cursor: pointer;
      transition: var(--transition-smooth);
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .contact-option-card:hover, .contact-option-card.selected {
      border-color: var(--accent);
      background: var(--badge-bg);
    }

    .contact-option-title {
      font-weight: 700;
      font-size: 0.92rem;
      color: var(--text-primary);
    }

    .contact-option-sub {
      font-size: 0.78rem;
      color: var(--text-secondary);
    }

    /* CASE STUDIES */
    .case-studies-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
      margin-top: 1.5rem;
    }

    .case-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: var(--transition-smooth);
      position: relative;
      transform-style: preserve-3d;
      will-change: transform;
    }

    .case-card:hover {
      border-color: var(--border-hover);
      transform: translateY(-4px);
      box-shadow: var(--card-shadow);
    }

    .case-preview {
      height: 180px;
      background: var(--bg-surface-elevated);
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid var(--border-subtle);
      overflow: hidden;
    }

    .case-preview-gradient-1 {
      background: radial-gradient(circle at 30% 40%, rgba(94, 106, 210, 0.4), transparent 60%), #12141a;
    }
    .case-preview-gradient-2 {
      background: radial-gradient(circle at 70% 30%, rgba(99, 91, 255, 0.35), transparent 60%), radial-gradient(circle at 20% 80%, rgba(0, 212, 255, 0.25), transparent 50%), #0d1017;
    }
    .case-preview-gradient-3 {
      background: radial-gradient(circle at 50% 50%, rgba(62, 207, 142, 0.3), transparent 70%), #141716;
    }

    .case-preview-icon {
      width: 56px;
      height: 56px;
      color: var(--accent);
      filter: drop-shadow(0 4px 12px var(--accent-glow));
    }

    .case-content {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      flex: 1;
    }

    .case-tag {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-weight: 600;
    }

    .case-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary);
      line-height: 1.3;
    }

    .case-desc {
      font-size: 0.88rem;
      color: var(--text-secondary);
      line-height: 1.55;
      flex-grow: 1;
    }

    .case-metrics {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      margin-top: 0.75rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--border-subtle);
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .case-metrics strong {
      color: var(--text-primary);
    }

    /* TOKEN PLAYGROUND */
    .bench-container {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 2.25rem;
      margin-top: 2rem;
    }

    .bench-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
    }

    .bench-column {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .bench-title {
      font-family: var(--font-mono);
      font-size: 0.78rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 0.5rem;
    }

    .bench-input {
      width: 100%;
      background: var(--bg-surface-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-primary);
      padding: 0.75rem 1rem;
      border-radius: var(--radius-md);
      font-size: 0.88rem;
      outline: none;
      transition: var(--transition-smooth);
    }

    .bench-input:focus {
      border-color: var(--border-focus);
      box-shadow: 0 0 0 2px var(--accent-glow);
    }

    .bench-toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 1rem;
      background: var(--bg-surface-elevated);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      font-size: 0.88rem;
    }

    .switch {
      position: relative;
      display: inline-block;
      width: 44px;
      height: 24px;
    }

    .switch input {
      opacity: 0;
      width: 0;
      height: 0;
    }

    .slider {
      position: absolute;
      cursor: pointer;
      inset: 0;
      background-color: var(--border-subtle);
      transition: .3s;
      border-radius: 34px;
    }

    .slider:before {
      position: absolute;
      content: "";
      height: 18px;
      width: 18px;
      left: 3px;
      bottom: 3px;
      background-color: white;
      transition: .3s;
      border-radius: 50%;
    }

    input:checked + .slider {
      background-color: var(--accent);
    }

    input:checked + .slider:before {
      transform: translateX(20px);
    }

    /* FOOTER */
    .site-footer {
      border-top: 1px solid var(--border-subtle);
      background: var(--bg-canvas);
      padding: 4rem 1.5rem 3rem;
      position: relative;
      z-index: 1;
    }

    .footer-inner {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 2.5rem;
    }

    .footer-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1.5rem;
    }

    .footer-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.82rem;
      color: var(--text-muted);
      border-top: 1px solid var(--border-subtle);
      padding-top: 1.5rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    /* TOAST */
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: var(--bg-surface-elevated);
      color: var(--text-primary);
      border: 1px solid var(--border-hover);
      box-shadow: var(--card-shadow);
      padding: 0.75rem 1.25rem;
      border-radius: var(--radius-md);
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      z-index: 9999;
      transform: translateY(100px);
      opacity: 0;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none;
    }

    .toast.show {
      transform: translateY(0);
      opacity: 1;
    }

    @media (prefers-reduced-motion: reduce) {
      .avatar-hero-card,
      .avatar-hero-card::after,
      .theme-reveal {
        animation: none !important;
        transition: none !important;
      }

      .theme-reveal {
        display: none;
      }
    }

    /* RESPONSIVE */
    @media (max-width: 992px) {
      .hero-section {
        grid-template-columns: 1fr;
        padding-top: 3.5rem;
      }
      .avatar-hero-card {
        order: -1;
        max-width: 320px;
        margin: 0 auto;
      }
      .case-studies-grid {
        grid-template-columns: 1fr;
      }
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .bench-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .nav-links, .theme-switcher-wrapper {
        display: none;
      }
      .mobile-menu-btn {
        display: block;
      }
      .hero-title {
        font-size: 2.35rem;
      }
      .stats-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
</head>
<body>

  <div class="theme-reveal" id="themeReveal" aria-hidden="true"></div>
  <div class="ambient-bg"></div>
  <div class="grid-lines"></div>

  <!-- NAVIGATION HEADER -->
  <header class="site-header">
    <div class="header-inner">
      <a href="#hero" class="brand-mark">
        <img src="assets/avatar.png" alt="Praveen Avatar" class="brand-avatar-mini">
        <div class="brand-label">
          <span class="brand-title">Praveen Kumar</span>
          <span class="brand-domain">praveenuxui.online</span>
        </div>
      </a>

      <nav class="nav-links">
        <a href="#showcase" class="nav-link active">200+ Design Systems</a>
        <a href="#work" class="nav-link">Case Studies</a>
        <a href="#tokens" class="nav-link">Token Bench</a>
        <a href="#philosophy" class="nav-link">Philosophy</a>
      </nav>

      <!-- LIVE THEME SWITCHER -->
      <div class="theme-switcher-wrapper" id="themeSwitcher" title="Switch Design System Aesthetic">
        <button class="theme-pill-btn active" data-set-theme="linear">
          <span class="theme-dot linear"></span> Linear
        </button>
        <button class="theme-pill-btn" data-set-theme="stripe">
          <span class="theme-dot stripe"></span> Stripe
        </button>
        <button class="theme-pill-btn" data-set-theme="supabase">
          <span class="theme-dot supabase"></span> Supabase
        </button>
        <button class="theme-pill-btn" data-set-theme="vercel">
          <span class="theme-dot vercel"></span> Vercel
        </button>
        <button class="theme-pill-btn" data-set-theme="claude">
          <span class="theme-dot claude"></span> Claude
        </button>
      </div>

      <!-- MOBILE HAMBURGER BUTTON -->
      <button class="mobile-menu-btn" aria-label="Open menu" onclick="toggleMobileDrawer()">
        <i data-lucide="menu" style="width: 20px; height: 20px;"></i>
      </button>
    </div>
  </header>

  <!-- MOBILE SLIDING DRAWER -->
  <div class="drawer-overlay" id="drawerOverlay" onclick="toggleMobileDrawer()"></div>
  <div class="mobile-drawer" id="mobileDrawer">
    <div style="display: flex; align-items: center; justify-content: space-between;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <img src="assets/avatar.png" alt="Praveen" style="width: 32px; height: 32px; border-radius: 50%;">
        <strong>Praveen Kumar</strong>
      </div>
      <button class="modal-close-btn" aria-label="Close menu" onclick="toggleMobileDrawer()">
        <i data-lucide="x" style="width: 18px; height: 18px;"></i>
      </button>
    </div>

    <div style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
      <a href="#showcase" class="nav-link" onclick="toggleMobileDrawer()">⚡ Design Systems Archive</a>
      <a href="#work" class="nav-link" onclick="toggleMobileDrawer()">💼 Case Studies</a>
      <a href="#tokens" class="nav-link" onclick="toggleMobileDrawer()">🧪 Token Bench</a>
      <a href="#philosophy" class="nav-link" onclick="toggleMobileDrawer()">📖 Philosophy</a>
    </div>

    <div style="margin-top: 1.5rem; border-top: 1px solid var(--border-subtle); padding-top: 1.5rem;">
      <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Switch Theme</span>
      <div style="display: flex; flex-direction: column; gap: 0.4rem; margin-top: 0.75rem;">
        <button class="filter-btn" style="width: 100%; justify-content: flex-start;" onclick="setTheme('linear'); toggleMobileDrawer();"><span class="theme-dot linear"></span> Linear (Obsidian)</button>
        <button class="filter-btn" style="width: 100%; justify-content: flex-start;" onclick="setTheme('stripe'); toggleMobileDrawer();"><span class="theme-dot stripe"></span> Stripe (Mesh)</button>
        <button class="filter-btn" style="width: 100%; justify-content: flex-start;" onclick="setTheme('supabase'); toggleMobileDrawer();"><span class="theme-dot supabase"></span> Supabase (Emerald)</button>
        <button class="filter-btn" style="width: 100%; justify-content: flex-start;" onclick="setTheme('vercel'); toggleMobileDrawer();"><span class="theme-dot vercel"></span> Vercel (Monochrome)</button>
        <button class="filter-btn" style="width: 100%; justify-content: flex-start;" onclick="setTheme('claude'); toggleMobileDrawer();"><span class="theme-dot claude"></span> Claude (Terracotta)</button>
      </div>
    </div>
  </div>

  <main>
    <!-- HERO SECTION -->
    <section class="hero-section" id="hero">
      <div class="hero-content">
        <div class="hero-badge" id="heroThemeTag">
          <span class="pulse-dot"></span>
          <span>LINEAR AESTHETIC · OBSIDIAN VOID & VIOLET GLOW</span>
        </div>

        <h1 class="hero-title">
          200+ Production-Grade <span class="accent">DESIGN.md</span> Systems.
        </h1>

        <p class="hero-subtitle">
          Framework-neutral design tokens plus <strong>SwiftUI</strong>, <strong>Jetpack Compose</strong>, and <strong>Expo</strong> architectures for the world's best apps. Hand one to your AI agent and ship pixel-matched UI instantly.
        </p>

        <div class="hero-actions">
          <a href="#showcase" class="btn-primary">
            <i data-lucide="layers"></i> Explore ${allSystems.length}+ Systems
          </a>
          <button class="btn-secondary" onclick="openContactModal()">
            <i data-lucide="send"></i> Work with Me
          </button>
          <a href="https://github.com/praveenkumar2014/awesome-ios-design-md" target="_blank" class="btn-secondary">
            <i data-lucide="github"></i> GitHub Repo
          </a>
        </div>
      </div>

      <!-- AVATAR BADGE CARD -->
      <div class="avatar-hero-card">
        <div class="avatar-frame">
          <img src="assets/avatar.png" alt="Praveen" class="avatar-img">
        </div>
        <h2 class="avatar-card-name">Praveen Kumar</h2>
        <p class="avatar-card-role">UX/UI & AI Product Designer</p>
        <div class="avatar-status-pill">
          <span class="indicator"></span>
          Available for Select Projects
        </div>
      </div>
    </section>

    <!-- REPO BANNER -->
    <div class="repo-banner">
      <div class="repo-banner-inner">
        <div class="repo-banner-text">
          <div class="repo-icon">
            <i data-lucide="sparkles"></i>
          </div>
          <div class="repo-info">
            <h3>Curated on GitHub: awesome-ios-design-md</h3>
            <p>200 production-grade DESIGN.md design systems for the world's best apps. Framework-neutral plus SwiftUI, Jetpack Compose, and Expo.</p>
          </div>
        </div>
        <a href="https://github.com/praveenkumar2014/awesome-ios-design-md" target="_blank" class="btn-primary" style="font-size: 0.85rem; padding: 0.65rem 1.35rem;">
          <i data-lucide="star"></i> Star on GitHub
        </a>
      </div>
    </div>

    <!-- STATS STRIP -->
    <div class="stats-strip">
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-value">${allSystems.length}<span class="unit">+</span></div>
          <div class="stat-label">Design Systems Indexed</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">3<span class="unit"></span></div>
          <div class="stat-label">Native Code Stacks (SwiftUI / Compose / Expo)</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">120<span class="unit">k+</span></div>
          <div class="stat-label">Design Tokens Analyzed</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">1<span class="unit">-Click</span></div>
          <div class="stat-label">AI Agent Prompt Generation</div>
        </div>
      </div>
    </div>

    <!-- 229+ DESIGN SYSTEMS DIRECTORY & INSPIRATION SHOWCASE -->
    <section class="section-container" id="showcase">
      <div class="section-header">
        <span class="section-eyebrow">Interactive Design Explorer</span>
        <h2 class="section-title">The Master Design Systems Archive</h2>
        <p class="section-desc">
          Click any card to inspect full tokens, test the interactive simulator, and export AI prompts for Cursor, Claude, and Antigravity.
        </p>
      </div>

      <!-- Controls: Search & Category Filter -->
      <div class="directory-controls">
        <div class="search-row">
          <div class="search-input-wrap">
            <i data-lucide="search"></i>
            <input type="text" id="searchInput" class="search-input" placeholder="Search 229+ systems (e.g. Instagram, WhatsApp, Spotify, Linear, Stripe, Apple, Nike)...">
          </div>

          <!-- Sort Selector -->
          <select id="sortSelect" class="sort-select" onchange="handleSortChange(this.value)">
            <option value="default">Sort: Default</option>
            <option value="az">Sort: Name (A-Z)</option>
            <option value="za">Sort: Name (Z-A)</option>
            <option value="starred">Sort: ⭐ Starred First</option>
            <option value="category">Sort: Category</option>
          </select>

          <!-- Source Filter -->
          <div class="source-filter-pills" id="sourceFilter">
            <button class="source-pill-btn active" data-source="all">All Sources (${allSystems.length})</button>
            <button class="source-pill-btn" data-source="awesome-ios">iOS Design MD (${allSystems.filter(i=>i.source==='awesome-ios').length})</button>
            <button class="source-pill-btn" data-source="getdesign.md">getdesign.md (${allSystems.filter(i=>i.source==='getdesign.md').length})</button>
          </div>
        </div>

        <div class="filter-pills" id="filterPills">
          <button class="filter-btn active" data-category="all">All (${allSystems.length})</button>
          <button class="filter-btn" data-category="saved" id="savedFilterBtn">⭐ Saved (0)</button>
          <button class="filter-btn" data-category="Social">Social (${allSystems.filter(i=>i.category==='Social').length})</button>
          <button class="filter-btn" data-category="Messaging">Messaging (${allSystems.filter(i=>i.category==='Messaging').length})</button>
          <button class="filter-btn" data-category="Travel">Travel (${allSystems.filter(i=>i.category==='Travel').length})</button>
          <button class="filter-btn" data-category="Music">Music (${allSystems.filter(i=>i.category==='Music').length})</button>
          <button class="filter-btn" data-category="Video">Video (${allSystems.filter(i=>i.category==='Video').length})</button>
          <button class="filter-btn" data-category="Food">Food (${allSystems.filter(i=>i.category==='Food').length})</button>
          <button class="filter-btn" data-category="Finance">Finance (${allSystems.filter(i=>i.category==='Finance').length})</button>
          <button class="filter-btn" data-category="Fitness">Fitness (${allSystems.filter(i=>i.category==='Fitness').length})</button>
          <button class="filter-btn" data-category="Productivity">Productivity (${allSystems.filter(i=>i.category==='Productivity').length})</button>
          <button class="filter-btn" data-category="Dating">Dating (${allSystems.filter(i=>i.category==='Dating').length})</button>
          <button class="filter-btn" data-category="AI, Dev & Misc">AI & Dev (${allSystems.filter(i=>i.category==='AI, Dev & Misc').length})</button>
          <button class="filter-btn" data-category="Automotive">Automotive (${allSystems.filter(i=>i.category==='Automotive').length})</button>
        </div>
      </div>

      <!-- Results Count & Stack Exporter -->
      <div class="results-meta">
        <span id="resultsCount">Showing ${allSystems.length} design specifications</span>
        <div style="display: flex; gap: 0.5rem; align-items: center;">
          <button class="export-stack-btn" onclick="exportSavedStack()">
            <i data-lucide="download" style="width: 14px; height: 14px;"></i> Export My Stack (.cursorrules / MD)
          </button>
          <span><span class="kbd-tag">/</span> search · <span class="kbd-tag">1-5</span> theme · <span class="kbd-tag">Esc</span> close</span>
        </div>
      </div>

      <!-- Dynamic Cards Grid -->
      <div class="systems-grid" id="systemsGrid">
        <!-- Rendered dynamically by JS -->
      </div>
    </section>

    <!-- SELECTED WORK & CASE STUDIES -->
    <section class="section-container" id="work">
      <div class="section-header">
        <span class="section-eyebrow">Case Studies & Craft</span>
        <h2 class="section-title">Selected Design Engineering</h2>
        <p class="section-desc">
          Building end-to-end product design experiences where technical rigor meets aesthetic excellence.
        </p>
      </div>

      <div class="case-studies-grid">
        <!-- Project 1 -->
        <div class="case-card">
          <div class="case-preview case-preview-gradient-1">
            <i data-lucide="cpu" class="case-preview-icon"></i>
          </div>
          <div class="case-content">
            <span class="case-tag">Autonomous Systems</span>
            <h3 class="case-title">Multi-Agent Swarm Orchestrator</h3>
            <p class="case-desc">
              Designed a terminal-native, multi-agent AI orchestration interface featuring latency budget charts, context pruning visualizers, and branching state trees.
            </p>
            <div class="case-metrics">
              <span>Impact: <strong>-42% Task Latency</strong></span>
              <span>Stack: <strong>Figma · React · Tailwind</strong></span>
            </div>
          </div>
        </div>

        <!-- Project 2 -->
        <div class="case-card">
          <div class="case-preview case-preview-gradient-2">
            <i data-lucide="credit-card" class="case-preview-icon"></i>
          </div>
          <div class="case-content">
            <span class="case-tag">Fintech Infrastructure</span>
            <h3 class="case-title">Global Treasury & FX Engine</h3>
            <p class="case-desc">
              High-density institutional trading terminal with weight-300 typography, glassmorphism telemetry cards, and multi-currency liquidity heatmaps.
            </p>
            <div class="case-metrics">
              <span>Impact: <strong>$140M+ Daily Flow</strong></span>
              <span>Design: <strong>Stripe-Style Precision</strong></span>
            </div>
          </div>
        </div>

        <!-- Project 3 -->
        <div class="case-card">
          <div class="case-preview case-preview-gradient-3">
            <i data-lucide="component" class="case-preview-icon"></i>
          </div>
          <div class="case-content">
            <span class="case-tag">Design Systems</span>
            <h3 class="case-title">Zero-Friction Token Pipeline</h3>
            <p class="case-desc">
              Unified design token compiler linking Figma variables directly to CSS custom properties, iOS Swift tokens, and Android Jetpack Compose themes.
            </p>
            <div class="case-metrics">
              <span>Adoption: <strong>100% Team Coverage</strong></span>
              <span>Sync: <strong>Automated CI/CD</strong></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- INTERACTIVE DESIGN TOKEN COMPONENT BENCH -->
    <section class="section-container" id="tokens">
      <div class="section-header">
        <span class="section-eyebrow">Design Token Playground</span>
        <h2 class="section-title">Dynamic UI Primitive Lab</h2>
        <p class="section-desc">
          Test how interactive UI elements respond to theme changes across border radiuses, typography hierarchy, and luminous color tokens in real-time.
        </p>
      </div>

      <div class="bench-container">
        <div class="bench-grid">
          <!-- Column 1: Buttons & Actions -->
          <div class="bench-column">
            <span class="bench-title">Buttons & CTAs</span>
            <button class="btn-primary" style="width: 100%; justify-content: center;">
              <i data-lucide="sparkles"></i> Primary Action
            </button>
            <button class="btn-secondary" style="width: 100%; justify-content: center;">
              <i data-lucide="command"></i> Secondary Control
            </button>
            <button class="btn-secondary" style="width: 100%; justify-content: center; opacity: 0.6; cursor: not-allowed;">
              Disabled State
            </button>
          </div>

          <!-- Column 2: Form Controls & Inputs -->
          <div class="bench-column">
            <span class="bench-title">Input Primitives</span>
            <input type="text" class="bench-input" value="praveen@uxui.online" placeholder="Email address...">
            <div class="bench-toggle-row">
              <span>Autonomous Mode</span>
              <label class="switch">
                <input type="checkbox" checked>
                <span class="slider"></span>
              </label>
            </div>
            <div class="bench-toggle-row">
              <span>Haptic Feedback</span>
              <label class="switch">
                <input type="checkbox">
                <span class="slider"></span>
              </label>
            </div>
          </div>

          <!-- Column 3: Badges & Telemetry -->
          <div class="bench-column">
            <span class="bench-title">Pill Status Tokens</span>
            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
              <span class="hero-badge" style="margin-bottom: 0;">Production Ready</span>
              <span class="hero-badge" style="margin-bottom: 0; background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.3); color: #10b981;">
                Active Agent
              </span>
              <span class="hero-badge" style="margin-bottom: 0; background: rgba(245, 158, 11, 0.1); border-color: rgba(245, 158, 11, 0.3); color: #f59e0b;">
                Low Latency
              </span>
            </div>
            <div style="margin-top: 0.75rem; font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted); background: var(--bg-surface-elevated); padding: 0.75rem; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
              var(--accent): <span style="color: var(--accent); font-weight: bold;">Dynamic Token</span><br>
              var(--radius-md): <span style="color: var(--text-primary);">Theme Synced</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PHILOSOPHY / ABOUT SECTION -->
    <section class="section-container" id="philosophy">
      <div class="section-header">
        <span class="section-eyebrow">Design Philosophy</span>
        <h2 class="section-title">Principles of Modern Interface Craft</h2>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1rem;">
        <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); padding: 1.75rem; border-radius: var(--radius-lg);">
          <div style="color: var(--accent); margin-bottom: 0.75rem;"><i data-lucide="eye" style="width: 28px; height: 28px;"></i></div>
          <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.5rem;">Cognitive Ergonomics</h3>
          <p style="color: var(--text-secondary); font-size: 0.88rem; line-height: 1.6;">
            Every pixel must earn its right to exist. Interfaces should absorb complexity, exposing density only when needed, minimizing cognitive load through spatial hierarchy.
          </p>
        </div>

        <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); padding: 1.75rem; border-radius: var(--radius-lg);">
          <div style="color: var(--accent); margin-bottom: 0.75rem;"><i data-lucide="zap" style="width: 28px; height: 28px;"></i></div>
          <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.5rem;">Speed as a Feature</h3>
          <p style="color: var(--text-secondary); font-size: 0.88rem; line-height: 1.6;">
            Great software feels instantaneous. Micro-interactions calibrated to 100-200ms spring physics and keyboard-first shortcuts create a flow state for professionals.
          </p>
        </div>

        <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); padding: 1.75rem; border-radius: var(--radius-lg);">
          <div style="color: var(--accent); margin-bottom: 0.75rem;"><i data-lucide="git-branch" style="width: 28px; height: 28px;"></i></div>
          <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.5rem;">Token-Driven Consistency</h3>
          <p style="color: var(--text-secondary); font-size: 0.88rem; line-height: 1.6;">
            Design systems are living code. By establishing strict semantic token contracts between Figma and frontend codebases, multi-brand and multi-theme consistency is effortless.
          </p>
        </div>
      </div>
    </section>
  </main>

  <!-- INTERACTIVE SPEC MODAL WITH LIVE SIMULATOR -->
  <div class="modal-backdrop" id="specModalBackdrop">
    <div class="spec-modal" id="specModal">
      <div class="modal-header">
        <div class="modal-title-group">
          <div class="modal-swatch" id="modalSwatch"></div>
          <div>
            <h3 class="modal-title" id="modalTitle">System Name</h3>
            <span class="card-category" id="modalCategory">Category</span>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <button class="star-btn" id="modalStarBtn" onclick="toggleModalStar()" title="Bookmark system">
            ⭐
          </button>
          <button class="modal-close-btn" aria-label="Close modal" onclick="closeModal()">
            <i data-lucide="x" style="width: 20px; height: 20px;"></i>
          </button>
        </div>
      </div>

      <div class="modal-body">
        <!-- Visual Signature -->
        <div>
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Visual Signature & Architecture</span>
          <div class="spec-banner-box" id="modalDesc">
            Description goes here...
          </div>
        </div>

        <!-- Live Component Simulator Stage -->
        <div class="simulator-container">
          <div class="simulator-title-bar">
            <span>Live Interactive Token Simulator</span>
            <div id="modalContrastBadge" class="contrast-badge"></div>
          </div>
          <div class="simulator-preview-stage">
            <button id="simBtnPrimary" class="sim-button">
              <i data-lucide="sparkle" style="width: 14px; height: 14px;"></i> Primary Button
            </button>
            <div style="display: flex; align-items: center; gap: 0.65rem; background: var(--bg-surface-elevated); padding: 0.5rem 1rem; border-radius: 8px; border: 1px solid var(--border-subtle); font-size: 0.82rem;">
              <span>Toggle Primitive</span>
              <label class="switch">
                <input type="checkbox" checked id="simToggle">
                <span class="slider" id="simSlider"></span>
              </label>
            </div>
          </div>
        </div>

        <!-- Code Snippet / AI Prompt Tabs -->
        <div>
          <div class="code-tabs-nav" id="codeTabsNav">
            <button class="code-tab-btn active" data-tab="ai-prompt">🤖 AI Prompt Builder</button>
            <button class="code-tab-btn" data-tab="swiftui">⚡ SwiftUI</button>
            <button class="code-tab-btn" data-tab="compose">📱 Jetpack Compose</button>
            <button class="code-tab-btn" data-tab="expo">⚛️ Expo / React Native</button>
          </div>

          <!-- AI Tool Target Selector (Visible on AI Prompt Tab) -->
          <div class="ai-tool-selector" id="aiToolSelector">
            <span>Target Tool:</span>
            <select class="ai-select" id="aiModelSelect" onchange="renderTabContent()">
              <option value="cursor">Cursor IDE (.cursorrules)</option>
              <option value="claude">Claude / Antigravity System Prompt</option>
              <option value="v0">v0.dev / Bolt.new (React + Tailwind)</option>
              <option value="windsurf">Windsurf (Cascade Rules)</option>
            </select>
          </div>

          <div class="code-snippet-box">
            <button class="copy-snippet-btn" onclick="copySnippet()">
              <i data-lucide="copy" style="width: 14px; height: 14px;"></i> Copy Code
            </button>
            <code id="modalCodeText">Code content here...</code>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <a id="modalExternalLink" href="#" target="_blank" class="btn-secondary" style="font-size: 0.82rem; padding: 0.6rem 1.1rem;">
          <i data-lucide="external-link"></i> Full Specification on GitHub
        </a>
        <button class="btn-primary" style="font-size: 0.82rem; padding: 0.6rem 1.2rem;" onclick="copyAiPromptDirect()">
          <i data-lucide="bot"></i> Copy for AI Agent
        </button>
      </div>
    </div>
  </div>

  <!-- CONTACT MODAL -->
  <div class="modal-backdrop" id="contactModalBackdrop">
    <div class="contact-modal">
      <div style="display: flex; align-items: center; justify-content: space-between;">
        <div>
          <h3 style="font-size: 1.25rem; font-weight: 800; color: var(--text-primary);">Let's Build Something Exceptional</h3>
          <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.2rem;">Select how we can collaborate:</p>
        </div>
        <button class="modal-close-btn" aria-label="Close contact modal" onclick="closeContactModal()">
          <i data-lucide="x" style="width: 20px; height: 20px;"></i>
        </button>
      </div>

      <div class="contact-options-grid">
        <div class="contact-option-card selected" onclick="selectInquiry(this, 'AI Product UX & Agent Interaction')">
          <span class="contact-option-title">🤖 AI Agent Workspaces</span>
          <span class="contact-option-sub">Multi-agent UI & cognitive ergonomics</span>
        </div>
        <div class="contact-option-card" onclick="selectInquiry(this, 'Design Systems Architecture')">
          <span class="contact-option-title">🎨 Design Systems</span>
          <span class="contact-option-sub">Tokens, Figma-to-code pipelines</span>
        </div>
        <div class="contact-option-card" onclick="selectInquiry(this, 'Mobile App Native UI (SwiftUI / Compose)')">
          <span class="contact-option-title">📱 Native iOS/Android</span>
          <span class="contact-option-sub">Pixel-perfect mobile interfaces</span>
        </div>
        <div class="contact-option-card" onclick="selectInquiry(this, 'High-Impact Product Advisory')">
          <span class="contact-option-title">⚡ Product Advisory</span>
          <span class="contact-option-sub">Design audit & velocity sprints</span>
        </div>
      </div>

      <div style="display: flex; gap: 0.75rem; justify-content: flex-end; margin-top: 0.5rem;">
        <button class="btn-secondary" onclick="copyEmail()">
          <i data-lucide="copy"></i> Copy Email
        </button>
        <a id="sendEmailLink" href="mailto:praveen@uxui.online?subject=Inquiry:%20AI%20Product%20UX%20%26%20Agent%20Interaction" class="btn-primary">
          <i data-lucide="mail"></i> Launch Email Client
        </a>
      </div>
    </div>
  </div>

  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <img src="assets/avatar.png" alt="Praveen" style="width: 40px; height: 40px; border-radius: 50%; border: 1.5px solid var(--accent);">
          <div>
            <div style="font-weight: 700; font-size: 1.1rem; color: var(--text-primary);">Praveen Kumar · UX/UI & Product Architect</div>
            <div style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-mono);">praveenuxui.online</div>
          </div>
        </div>

        <div style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
          <a href="https://github.com/praveenkumar2014/awesome-ios-design-md" target="_blank" class="card-link">
            <i data-lucide="github"></i> awesome-ios-design-md
          </a>
          <a href="DESIGN_SYSTEMS.md" target="_blank" class="card-link">
            <i data-lucide="file-text"></i> DESIGN_SYSTEMS.md
          </a>
          <button class="btn-primary" style="padding: 0.6rem 1.2rem; font-size: 0.82rem;" onclick="openContactModal()">
            <i data-lucide="mail"></i> Get in Touch
          </button>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 Praveen Kumar. Curated with love for world-class craftsmanship & design engineering.</span>
        <span>Keyboard: <span class="kbd-tag">1-5</span> change theme · <span class="kbd-tag">/</span> search · <span class="kbd-tag">Esc</span> close modal</span>
      </div>
    </div>
  </footer>

  <!-- TOAST NOTIFICATION -->
  <div class="toast" id="toast">
    <i data-lucide="check-circle" style="color: var(--accent); width: 18px; height: 18px;"></i>
    <span id="toastMsg">Email copied to clipboard!</span>
  </div>

  <!-- JAVASCRIPT: DATA & INTERACTION -->
  <script>
    const DESIGN_SYSTEMS = ${systemsJsonString};

    // THEME TAG DESCRIPTIONS
    const THEME_TAGS = {
      linear: "LINEAR AESTHETIC · OBSIDIAN VOID & VIOLET GLOW",
      stripe: "STRIPE AESTHETIC · WEIGHT-300 ELEGANCE & AMBIENT MESH",
      supabase: "SUPABASE AESTHETIC · DARK EMERALD & CODE-FIRST PRECISION",
      vercel: "VERCEL AESTHETIC · MONOCHROME PRECISION & GEIST TYPOGRAPHY",
      claude: "CLAUDE AESTHETIC · WARM TERRACOTTA & EDITORIAL THOUGHT"
    };

    // FILTER & SORT STATE
    let currentCategory = 'all';
    let currentSource = 'all';
    let currentSort = 'default';
    let searchQuery = '';
    let activeModalItem = null;
    let activeTab = 'ai-prompt';

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    // BOOKMARKS / SAVED ITEMS (localStorage)
    function getSavedItems() {
      try {
        return JSON.parse(localStorage.getItem('praveen_saved_systems') || '[]');
      } catch(e) {
        return [];
      }
    }

    function toggleSaveItem(name) {
      let saved = getSavedItems();
      if (saved.includes(name)) {
        saved = saved.filter(n => n !== name);
        showToast(\`Removed \${name} from Saved Stack\`);
      } else {
        saved.push(name);
        showToast(\`Added \${name} to Saved Stack ⭐\`);
      }
      localStorage.setItem('praveen_saved_systems', JSON.stringify(saved));
      updateSavedBadgeCount();
      renderCards();
    }

    function updateSavedBadgeCount() {
      const saved = getSavedItems();
      const btn = document.getElementById('savedFilterBtn');
      if (btn) {
        btn.textContent = \`⭐ Saved (\${saved.length})\`;
      }
    }

    // WCAG CONTRAST CALCULATOR
    function getLuminance(hex) {
      hex = String(hex || '').replace('#', '');
      if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
      if (hex.length !== 6) return 0.5;
      const rgb = [0, 1, 2].map(i => {
        let c = parseInt(hex.substr(i * 2, 2), 16) / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    }

    function getContrastRatio(hex1, hex2) {
      const l1 = getLuminance(hex1) + 0.05;
      const l2 = getLuminance(hex2) + 0.05;
      return l1 > l2 ? l1 / l2 : l2 / l1;
    }

    // RENDER CARDS
    function renderCards() {
      const grid = document.getElementById('systemsGrid');
      const resultsCountEl = document.getElementById('resultsCount');
      const savedItems = getSavedItems();

      let filtered = DESIGN_SYSTEMS.filter(item => {
        const matchesCat = (currentCategory === 'all') || 
          (currentCategory === 'saved' ? savedItems.includes(item.name) : item.category === currentCategory);
        const matchesSource = (currentSource === 'all' || item.source === currentSource);
        const matchesQuery = searchQuery === '' || 
          item.name.toLowerCase().includes(searchQuery) ||
          item.desc.toLowerCase().includes(searchQuery) ||
          (item.tag && item.tag.toLowerCase().includes(searchQuery));
        return matchesCat && matchesSource && matchesQuery;
      });

      // SORTING LOGIC
      if (currentSort === 'az') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
      } else if (currentSort === 'za') {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
      } else if (currentSort === 'starred') {
        filtered.sort((a, b) => {
          const aS = savedItems.includes(a.name) ? 1 : 0;
          const bS = savedItems.includes(b.name) ? 1 : 0;
          return bS - aS;
        });
      } else if (currentSort === 'category') {
        filtered.sort((a, b) => a.category.localeCompare(b.category));
      }

      resultsCountEl.textContent = \`Showing \${filtered.length} of \${DESIGN_SYSTEMS.length} design specifications\`;

      if (filtered.length === 0) {
        grid.innerHTML = \`
          <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--text-secondary); background: var(--bg-surface); border-radius: var(--radius-lg); border: 1px dashed var(--border-subtle);">
            <i data-lucide="help-circle" style="width: 40px; height: 40px; margin-bottom: 0.75rem; opacity: 0.6; color: var(--accent);"></i>
            <h4 style="font-size: 1.1rem; color: var(--text-primary); margin-bottom: 0.25rem;">No matching design systems</h4>
            <p style="font-size: 0.88rem;">Try adjusting your search terms or clearing the filter.</p>
          </div>
        \`;
        if (window.lucide) lucide.createIcons();
        return;
      }

      grid.innerHTML = filtered.map((item) => {
        const sourceBadge = item.source === 'awesome-ios' 
          ? '<span class="card-source-tag">iOS Spec</span>' 
          : '<span class="card-source-tag">Web Spec</span>';

        const isStarred = savedItems.includes(item.name);
        const safeName = escapeHtml(item.name);
        const safeDesc = escapeHtml(item.desc);
        const safeCategory = escapeHtml(item.category);
        const safeUrl = escapeHtml(item.url);
        const safeColor = escapeHtml(item.color);

        return \`
          <div class="system-card" data-name="\${safeName}" onclick="openSpecModalByName(this.dataset.name)">
            <div class="card-top">
              <span class="card-brand">
                <span class="swatch" style="background: \${safeColor}; box-shadow: 0 0 8px \${safeColor}55;"></span>
                \${safeName}
              </span>
              <div class="card-category-badges">
                <button class="star-btn \${isStarred ? 'starred' : ''}" data-name="\${safeName}" onclick="event.stopPropagation(); toggleSaveItem(this.dataset.name);" title="\${isStarred ? 'Unstar' : 'Star to My Stack'}">
                  \${isStarred ? '★' : '☆'}
                </button>
                \${sourceBadge}
                <span class="card-category">\${safeCategory}</span>
              </div>
            </div>
            <p class="card-aesthetic">\${safeDesc}</p>
            <div class="card-bottom" onclick="event.stopPropagation()">
              <span class="card-badge-accent">
                <i data-lucide="sparkle" style="width: 12px; height: 12px; color: \${safeColor};"></i>
                \${safeColor}
              </span>
              <div class="card-actions-row">
                <button class="btn-action-sm" data-name="\${safeName}" onclick="quickAiPromptByName(this.dataset.name)">
                  <i data-lucide="bot" style="width: 12px; height: 12px;"></i> AI Prompt
                </button>
                <a href="\${safeUrl}" target="_blank" rel="noopener noreferrer" class="btn-action-sm" title="Open \${safeName} on GitHub">
                  <i data-lucide="external-link" style="width: 12px; height: 12px;"></i>
                </a>
              </div>
            </div>
          </div>
        \`;
      }).join('');

      if (window.lucide) lucide.createIcons();
      if (typeof initReferenceCardMotion === 'function') initReferenceCardMotion();
    }

    function handleSortChange(val) {
      currentSort = val;
      renderCards();
    }

    // MODAL LOGIC & LIVE SIMULATOR
    function openSpecModalByName(name) {
      const item = DESIGN_SYSTEMS.find(i => i.name === name);
      if (!item) return;
      activeModalItem = item;

      document.getElementById('modalTitle').textContent = item.name;
      document.getElementById('modalCategory').textContent = item.category;
      document.getElementById('modalSwatch').style.backgroundColor = item.color;
      document.getElementById('modalSwatch').style.boxShadow = \`0 0 16px \${item.color}88\`;
      document.getElementById('modalDesc').textContent = item.desc;
      document.getElementById('modalExternalLink').href = item.url;

      // Update Star Button in Modal
      const savedItems = getSavedItems();
      const starBtn = document.getElementById('modalStarBtn');
      starBtn.textContent = savedItems.includes(item.name) ? '★' : '☆';
      starBtn.classList.toggle('starred', savedItems.includes(item.name));

      // Update Live Simulator
      const simBtn = document.getElementById('simBtnPrimary');
      simBtn.style.backgroundColor = item.color;
      simBtn.style.color = getLuminance(item.color) > 0.4 ? '#000000' : '#ffffff';
      simBtn.style.boxShadow = \`0 4px 15px \${item.color}44\`;

      const simSlider = document.getElementById('simSlider');
      if (simSlider) {
        simSlider.style.setProperty('--sim-color', item.color);
      }

      // Calculate WCAG Contrast against dark (#08090a)
      const ratio = getContrastRatio(item.color, '#08090A').toFixed(1);
      const isAA = parseFloat(ratio) >= 4.5;
      const contrastEl = document.getElementById('modalContrastBadge');
      contrastEl.innerHTML = \`<i data-lucide="shield-check" style="width: 12px; height: 12px;"></i> Contrast \${ratio}:1 (\${isAA ? 'WCAG AA' : 'Large Text Pass'})\`;
      contrastEl.style.backgroundColor = isAA ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)';
      contrastEl.style.color = isAA ? '#10b981' : '#f59e0b';
      contrastEl.style.border = \`1px solid \${isAA ? 'rgba(16, 185, 129, 0.3)' : 'rgba(245, 158, 11, 0.3)'}\`;

      renderTabContent();

      document.getElementById('specModalBackdrop').classList.add('open');
      if (window.lucide) lucide.createIcons();
    }

    function toggleModalStar() {
      if (!activeModalItem) return;
      toggleSaveItem(activeModalItem.name);
      const savedItems = getSavedItems();
      const starBtn = document.getElementById('modalStarBtn');
      starBtn.textContent = savedItems.includes(activeModalItem.name) ? '★' : '☆';
      starBtn.classList.toggle('starred', savedItems.includes(activeModalItem.name));
    }

    function closeModal() {
      document.getElementById('specModalBackdrop').classList.remove('open');
    }

    document.getElementById('specModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'specModalBackdrop') closeModal();
    });

    // CODE TAB LOGIC (MULTI-MODEL AI PROMPTS + NATIVE PLATFORMS)
    function renderTabContent() {
      if (!activeModalItem) return;
      const item = activeModalItem;
      const codeBox = document.getElementById('modalCodeText');
      const aiSelector = document.getElementById('aiToolSelector');

      if (activeTab === 'ai-prompt') {
        aiSelector.style.display = 'flex';
        const model = document.getElementById('aiModelSelect').value;

        if (model === 'cursor') {
          codeBox.textContent = \`# .cursorrules for \${item.name} Design System
You are building UI following the design specification of \${item.name} (\${item.category}).

## Design Tokens
- Brand Primary: \${item.color}
- Canvas: OLED Black / High Contrast
- Typography & Layout: \${item.desc}

## Coding Conventions
- Maintain strict token consistency: never use arbitrary hex codes.
- Micro-interactions: 120-180ms spring easing curves.
- Provide clean, accessible components with keyboard focus states.\`;
        } else if (model === 'v0') {
          codeBox.textContent = \`Create a modern, pixel-matched React component using Tailwind CSS following the design system of \${item.name}.
Accent Color: \${item.color}
Aesthetic Profile: \${item.desc}
Include accessible buttons, card surfaces with subtle borders, and smooth hover micro-interactions.\`;
        } else if (model === 'windsurf') {
          codeBox.textContent = \`Cascade Rule: Implement view architecture strictly respecting \${item.name}'s design language.
Accent: \${item.color}
Specs: \${item.desc}
Ensure modularity, responsive typography, and semantic HTML5.\`;
        } else {
          codeBox.textContent = \`You are an expert design systems engineer. Implement a UI component following the exact visual language of \${item.name}.

Target Style: \${item.name} (\${item.category})
Primary Accent: \${item.color}
Signature Anatomy: \${item.desc}

Requirements:
- Strict token consistency for typography, spacing, and elevation.
- Micro-interaction velocity: 120-180ms spring animation curves.
- Production-ready, accessible, and responsive.\`;
        }
      } else {
        aiSelector.style.display = 'none';

        if (activeTab === 'swiftui') {
          codeBox.textContent = \`// SwiftUI Design Token for \${item.name}
import SwiftUI

extension Color {
    static let \${item.name.toLowerCase().replace(/[^a-z0-9]/g, '')}Accent = Color(hex: "\${item.color}")
}

struct \${item.name.replace(/[^a-zA-Z0-9]/g, '')}Button: View {
    var title: String
    var action: () -> Void

    var body: some View {
        Button(action: action) {
            Text(title)
                .font(.system(size: 15, weight: .semibold))
                .foregroundColor(.white)
                .padding(.horizontal, 20)
                .padding(.vertical, 12)
                .background(Color.\${item.name.toLowerCase().replace(/[^a-z0-9]/g, '')}Accent)
                .cornerRadius(10)
        }
    }
}\`;
        } else if (activeTab === 'compose') {
          const hexClean = item.color.replace('#', '');
          codeBox.textContent = \`// Jetpack Compose Design Token for \${item.name}
package ui.theme

import androidx.compose.ui.graphics.Color

val \${item.name.replace(/[^a-zA-Z0-9]/g, '')}Accent = Color(0xFF\${hexClean.toUpperCase()})

// Aesthetic Profile: \${item.desc}\`;
        } else if (activeTab === 'expo') {
          codeBox.textContent = \`// Expo / React Native Token for \${item.name}
export const \${item.name.toLowerCase().replace(/[^a-z0-9]/g, '')}Theme = {
  primary: '\${item.color}',
  name: '\${item.name}',
  category: '\${item.category}',
  aesthetic: '\${item.desc.replace(/'/g, "\\\\'")}'
};\`;
        }
      }
    }

    document.getElementById('codeTabsNav').addEventListener('click', (e) => {
      if (e.target.classList.contains('code-tab-btn')) {
        document.querySelectorAll('.code-tab-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        activeTab = e.target.getAttribute('data-tab');
        renderTabContent();
      }
    });

    function copySnippet() {
      const code = document.getElementById('modalCodeText').textContent;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code).then(() => {
          showToast('Copied code snippet to clipboard! 📋');
        }).catch(() => showToast('Ready to copy from viewer'));
      }
    }

    function copyAiPromptDirect() {
      if (!activeModalItem) return;
      const prompt = \`Apply the design system of \${activeModalItem.name} (\${activeModalItem.color}): \${activeModalItem.desc}\`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(prompt).then(() => {
          showToast(\`Copied AI prompt for \${activeModalItem.name}! 🤖\`);
        }).catch(() => showToast(\`AI prompt ready for \${activeModalItem.name}\`));
      }
    }

    function quickAiPromptByName(name) {
      const item = DESIGN_SYSTEMS.find(i => i.name === name);
      if (!item) return;
      const prompt = \`Act as an expert UI engineer. Design this view using the design system of \${item.name} (Accent: \${item.color}). Specs: \${item.desc}\`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(prompt).then(() => {
          showToast(\`Copied AI prompt for \${item.name}! 🤖\`);
        }).catch(() => showToast(\`AI prompt ready for \${item.name}\`));
      }
    }

    // EXPORT SAVED STACK (JSON / MARKDOWN / .CURSORRULES)
    function exportSavedStack() {
      const saved = getSavedItems();
      if (saved.length === 0) {
        showToast('No systems starred yet! Click the star ⭐ on any card to build your stack.');
        return;
      }

      const stackItems = DESIGN_SYSTEMS.filter(i => saved.includes(i.name));
      let content = \`# My Curated Design Stack (.cursorrules / Tokens)\\n\\n\`;
      content += \`Curated via praveenuxui.online\\nTotal Systems: \${stackItems.length}\\n\\n\`;

      for (const s of stackItems) {
        content += \`## \${s.name} (\${s.category})\\n- Primary Accent: \${s.color}\\n- Anatomy: \${s.desc}\\n- Spec URL: \${s.url}\\n\\n\`;
      }

      const blob = new Blob([content], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'MY_DESIGN_STACK.cursorrules.md';
      a.click();
      URL.revokeObjectURL(url);
      showToast(\`Exported \${stackItems.length} systems to MY_DESIGN_STACK.cursorrules.md! 📦\`);
    }

    // CONTACT MODAL LOGIC
    function openContactModal() {
      document.getElementById('contactModalBackdrop').classList.add('open');
    }

    function closeContactModal() {
      document.getElementById('contactModalBackdrop').classList.remove('open');
    }

    document.getElementById('contactModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'contactModalBackdrop') closeContactModal();
    });

    function selectInquiry(el, title) {
      document.querySelectorAll('.contact-option-card').forEach(c => c.classList.remove('selected'));
      el.classList.add('selected');
      const link = document.getElementById('sendEmailLink');
      link.href = \`mailto:praveen@uxui.online?subject=Inquiry:%20\${encodeURIComponent(title)}\`;
    }

    // MOBILE DRAWER
    function toggleMobileDrawer() {
      const drawer = document.getElementById('mobileDrawer');
      const overlay = document.getElementById('drawerOverlay');
      drawer.classList.toggle('open');
      overlay.classList.toggle('open');
    }

    // THEME SWITCHER LOGIC
    function setTheme(theme, silent = false, originEvent = null) {
      document.documentElement.setAttribute('data-theme', theme);
      
      document.querySelectorAll('[data-set-theme]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-set-theme') === theme);
      });

      const tagEl = document.getElementById('heroThemeTag');
      if (tagEl && THEME_TAGS[theme]) {
        tagEl.innerHTML = \`<span class="pulse-dot"></span><span>\${THEME_TAGS[theme]}</span>\`;
      }

      localStorage.setItem('praveen_theme', theme);
      if (!silent) {
        animateThemeReveal(originEvent);
        showToast(\`Switched to \${theme.toUpperCase()} Design System\`);
      }
    }

    function animateThemeReveal(originEvent) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const reveal = document.getElementById('themeReveal');
      if (!reveal) return;

      const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      const glow = getComputedStyle(document.documentElement).getPropertyValue('--accent-glow').trim();
      const rect = originEvent?.currentTarget?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

      reveal.style.setProperty('--reveal-accent', accent);
      reveal.style.setProperty('--reveal-glow', glow || accent);
      reveal.style.left = \`\${x}px\`;
      reveal.style.top = \`\${y}px\`;

      reveal.getAnimations().forEach(animation => animation.cancel());
      reveal.animate([
        { width: '1px', height: '1px', opacity: 0.72, transform: 'translate(-50%, -50%) scale(1)' },
        { width: '1px', height: '1px', opacity: 0, transform: \`translate(-50%, -50%) scale(\${radius * 2})\`, offset: 1 }
      ], {
        duration: 520,
        easing: 'cubic-bezier(.22,.8,.24,1)'
      });
    }

    // INITIALIZATION & EVENT LISTENERS
    document.addEventListener('DOMContentLoaded', () => {
      const savedTheme = localStorage.getItem('praveen_theme') || 'linear';
      setTheme(savedTheme, true);

      // Theme button click
      document.querySelectorAll('[data-set-theme]').forEach(btn => {
        btn.addEventListener('click', () => {
          setTheme(btn.getAttribute('data-set-theme'), false, { currentTarget: btn });
        });
      });

      // Category filters
      const filterPills = document.getElementById('filterPills');
      filterPills.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (btn) {
          filterPills.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentCategory = btn.getAttribute('data-category');
          renderCards();
        }
      });

      // Source filters
      const sourceFilter = document.getElementById('sourceFilter');
      sourceFilter.addEventListener('click', (e) => {
        if (e.target.classList.contains('source-pill-btn')) {
          sourceFilter.querySelectorAll('.source-pill-btn').forEach(b => b.classList.remove('active'));
          e.target.classList.add('active');
          currentSource = e.target.getAttribute('data-source');
          renderCards();
        }
      });

      // Search input
      const searchInput = document.getElementById('searchInput');
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderCards();
      });

      // Keyboard shortcuts
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeModal();
          closeContactModal();
          document.getElementById('mobileDrawer').classList.remove('open');
          document.getElementById('drawerOverlay').classList.remove('open');
        }
        if (['1', '2', '3', '4', '5'].includes(e.key) && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
          const themes = ['linear', 'stripe', 'supabase', 'vercel', 'claude'];
          setTheme(themes[parseInt(e.key) - 1]);
        }
        if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
          e.preventDefault();
          searchInput.focus();
        }
      });

      updateSavedBadgeCount();
      renderCards();
      if (window.lucide) lucide.createIcons();
      initReferenceCardMotion();
    });

    function initReferenceCardMotion() {
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

      document.querySelectorAll('.avatar-hero-card, .system-card, .case-card').forEach((card) => {
        if (card.dataset.referenceMotionReady) return;
        card.dataset.referenceMotionReady = 'true';

        card.addEventListener('pointermove', (event) => {
          if (!finePointer.matches || reducedMotion.matches) return;
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = \`translateY(-3px) perspective(900px) rotateX(\${-y * 9}deg) rotateY(\${x * 11}deg)\`;
          card.style.boxShadow = '0 24px 40px -18px var(--accent-glow)';
        });

        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
          card.style.boxShadow = '';
        });

        card.addEventListener('pointerdown', () => {
          if (reducedMotion.matches) return;
          card.classList.remove('is-poked');
          void card.offsetWidth;
          card.classList.add('is-poked');
        });

        card.addEventListener('animationend', (event) => {
          if (event.animationName === 'referenceCardPoke') card.classList.remove('is-poked');
        });
      });
    }

    // TOAST & COPY HELPERS
    function showToast(msg) {
      const toast = document.getElementById('toast');
      const toastMsg = document.getElementById('toastMsg');
      toastMsg.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 2500);
    }

    function copyEmail() {
      if (navigator.clipboard) {
        navigator.clipboard.writeText('praveen@uxui.online').then(() => {
          showToast('Copied praveen@uxui.online to clipboard! ✉️');
        }).catch(() => {
          showToast('praveen@uxui.online');
        });
      }
    }
  </script>
</body>
</html>
`;

fs.writeFileSync('index.html', htmlTemplate);
console.log('index.html successfully updated with simulator, AI prompt selector, bookmarking, sorting, and mobile drawer!');
