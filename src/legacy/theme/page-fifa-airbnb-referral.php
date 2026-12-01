<?php
/**
 * Template Name: FIFA World Cup Host Campaign
 * Template Post Type: page
 *
 * @package SRIII_Consulting
 */

get_header();
?>

<style>
    /* ===== CAMPAIGN STYLES - SPORTS EDITION ===== */
    :root {
        --campaign-blue: #4c82ff;
        --campaign-dark: #0f172a;
        --campaign-accent: #ffffff;
        --campaign-orange: #0f172a;
        --field-green: #000000;
        --stadium-light: #f8fafc;
        --soccer-balls-img: url('/assets/images/5D0A1703.JPG');
        --networking-img: url('/assets/images/5D0A1717.JPG');
    }

    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    .campaign-page {
        background: var(--stadium-light);
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        overflow-x: hidden;
    }

    /* ===== ANIMATIONS ===== */
    @keyframes stadium-pulse {
        0% { transform: scale(1); opacity: 0.6; }
        50% { transform: scale(1.05); opacity: 1; }
        100% { transform: scale(1); opacity: 0.6; }
    }

    @keyframes goal-flash {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }

    @keyframes crowd-wave {
        0% { transform: translateX(-10px) rotate(-1deg); }
        50% { transform: translateX(10px) rotate(1deg); }
        100% { transform: translateX(-10px) rotate(-1deg); }
    }

    @keyframes trophy-shine {
        0% { left: -100%; }
        20% { left: 100%; }
        100% { left: 100%; }
    }

    @keyframes score-flip {
        0% { transform: rotateX(0deg); }
        50% { transform: rotateX(360deg); }
        100% { transform: rotateX(360deg); }
    }

    @keyframes float-up-down {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
    }

    .animate-pulse-slow { animation: stadium-pulse 4s ease-in-out infinite; }
    .animate-wave { animation: crowd-wave 6s ease-in-out infinite; }
    .animate-goal { animation: goal-flash 3s ease infinite; background-size: 200% 200%; }

    /* ===== HERO SECTION - STADIUM VIBE ===== */
    .campaign-hero {
        background: linear-gradient(140deg, #0f172a 0%, #4c82ff 60%, #000000 100%);
        color: white;
        padding: 5rem 1rem 4rem;
        position: relative;
        overflow: hidden;
        min-height: 90vh;
        display: flex;
        align-items: center;
    }

    .campaign-hero::before {
        content: '';
        position: absolute;
        inset: 0;
        background-image: url('https://images.unsplash.com/photo-1577223625816-6500cc0d7247?auto=format&fit=crop&w=2000&q=80');
        background-size: cover;
        background-position: center;
        opacity: 0.2;
        z-index: 0;
        animation: stadium-pulse 12s ease-in-out infinite;
    }

    .campaign-hero::after {
        content: '';
        position: absolute;
        bottom: 25%;
        right: 2%;
        width: 450px;
        height: 450px;
        background-image: var(--soccer-balls-img);
        background-size: cover;
        background-position: center;
        opacity: 0.8;
        border-radius: 50%;
        filter: none;
        z-index: 2;
    }

    .hero-content {
        position: relative;
        z-index: 10;
        max-width: 1200px;
        margin: 0 auto;
        width: 100%;
    }

    .campaign-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        background: rgba(255, 255, 255, 0.35);
        backdrop-filter: blur(10px);
        padding: 0.75rem 1.5rem;
        border-radius: 60px;
        border: 1px solid rgba(255,255,255,0.2);
        margin-bottom: 2rem;
        font-weight: 600;
        letter-spacing: 0.1em;
        font-size: 0.9rem;
        animation: score-flip 2s ease-in-out;
    }

    .campaign-badge i {
        color: var(--campaign-accent);
        font-style: normal;
        font-size: 1.2rem;
    }

    .campaign-title {
        font-size: clamp(3rem, 8vw, 5.5rem);
        font-weight: 900;
        line-height: 1;
        margin-bottom: 1.5rem;
        text-transform: uppercase;
        background: linear-gradient(135deg, #fff 0%, #fcd34d 50%, #fff 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-size: 200% 200%;
        animation: goal-flash 4s ease infinite;
    }

    .campaign-subtitle {
        font-size: clamp(1.2rem, 3vw, 1.8rem);
        font-weight: 400;
        margin-bottom: 1.5rem;
        opacity: 0.95;
        max-width: 800px;
    }

    .hero-disclaimer {
        font-size: 0.95rem;
        opacity: 0.85;
        max-width: 820px;
        margin: -0.5rem 0 1.5rem;
    }

    .campaign-tagline {
        display: flex;
        align-items: center;
        gap: 1rem;
        flex-wrap: wrap;
        margin-bottom: 2.5rem;
        font-size: 1.2rem;
    }

    .campaign-tagline span {
        background: var(--campaign-accent);
        color: var(--campaign-dark);
        padding: 0.4rem 1rem;
        border-radius: 40px;
        font-weight: 700;
        font-size: 1rem;
    }

    .campaign-cta {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        margin-top: 2rem;
    }

    .btn-primary {
        background: var(--campaign-accent);
        color: var(--campaign-dark);
        padding: 1.2rem 2.5rem;
        border-radius: 50px;
        font-weight: 800;
        text-decoration: none;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        transition: all 0.3s ease;
        border: 2px solid transparent;
        position: relative;
        overflow: hidden;
    }

    .btn-primary::after {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: linear-gradient(transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%);
        transform: rotate(30deg);
        animation: trophy-shine 4s ease-in-out infinite;
    }

    .btn-primary:hover {
        transform: translateY(-4px);
        box-shadow: 0 20px 30px rgba(251, 191, 36, 0.4);
        background: white;
    }

    .btn-secondary {
        background: transparent;
        color: white;
        padding: 1.2rem 2.5rem;
        border-radius: 50px;
        font-weight: 700;
        text-decoration: none;
        border: 2px solid white;
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        transition: all 0.3s ease;
    }

    .btn-secondary:hover {
        background: white;
        color: var(--campaign-dark);
    }

    /* ===== STATS BANNER ===== */
    .stats-banner {
        background: #0f172a;
        color: white;
        padding: 3rem 1rem;
        position: relative;
        overflow: hidden;
    }

    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 2rem;
        max-width: 1200px;
        margin: 0 auto;
        text-align: center;
    }

    .stat-item {
        position: relative;
    }

    .stat-number {
        font-size: 3.5rem;
        font-weight: 900;
        color: var(--campaign-accent);
        line-height: 1;
        margin-bottom: 0.5rem;
        text-shadow: 0 0 20px rgba(251, 191, 36, 0.3);
    }

    .stat-label {
        font-size: 1.1rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        opacity: 0.8;
    }

    /* ===== CAMPAIGN OFFERINGS ===== */
    .offerings-section {
        padding: 5rem 1rem;
        background: white;
        position: relative;
    }

    .offerings-section::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, var(--campaign-blue), var(--campaign-accent), var(--campaign-orange));
    }

    .section-title {
        font-size: 2.8rem;
        font-weight: 900;
        text-align: center;
        margin-bottom: 1rem;
        color: var(--campaign-dark);
        text-transform: uppercase;
        position: relative;
        z-index: 10;
    }

    .section-subtitle {
        text-align: center;
        max-width: 700px;
        margin: 0 auto 3rem;
        font-size: 1.2rem;
        color: #475569;
        position: relative;
        z-index: 10;
    }

    .offerings-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2rem;
        max-width: 1200px;
        margin: 0 auto;
    }

    .offering-card {
        background: white;
        border-radius: 30px;
        padding: 2.5rem;
        box-shadow: 0 30px 50px rgba(0,0,0,0.1);
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        border: 1px solid #e2e8f0;
        position: relative;
        overflow: hidden;
        animation: float-up-down 4s ease-in-out infinite;
    }

    .offering-card:nth-child(2) {
        animation-delay: 2s;
    }

    .offering-card:hover {
        transform: translateY(-20px) scale(1.02);
        box-shadow: 0 40px 70px rgba(37, 99, 235, 0.2);
        border-color: var(--campaign-blue);
    }

    .offering-card::before {
        content: '';
        position: absolute;
        top: -50%;
        right: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 70%);
        transition: all 0.5s ease;
    }

    .offering-card:hover::before {
        transform: scale(1.2);
    }

    .card-icon {
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, var(--campaign-blue), var(--campaign-accent));
        border-radius: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 2rem;
        position: relative;
        z-index: 2;
        transform: rotate(-5deg);
        transition: transform 0.3s ease;
    }

    .offering-card:hover .card-icon {
        transform: rotate(0deg) scale(1.1);
    }

    .card-icon i {
        font-size: 2.5rem;
        color: white;
    }

    .offering-card h3 {
        font-size: 1.8rem;
        margin-bottom: 1rem;
        color: var(--campaign-dark);
        position: relative;
        z-index: 2;
        min-height: 3.6rem;
        display: flex;
        align-items: flex-start;
    }

    .offering-card p {
        color: #64748b;
        line-height: 1.7;
        margin-bottom: 2rem;
        position: relative;
        z-index: 2;
    }

    .commission-badge {
        background: linear-gradient(135deg, #14532d, #059669);
        color: white;
        padding: 0.75rem 1.5rem;
        border-radius: 50px;
        display: inline-block;
        font-weight: 700;
        font-size: 1.2rem;
        position: relative;
        z-index: 2;
    }

    .who-for {
        margin-top: 1rem;
        font-weight: 600;
        color: #1f2937;
    }

    .offering-card .btn-primary {
        width: 100%;
        justify-content: center;
        padding: 1rem 1.5rem;
        font-size: 1rem;
        margin-top: 1.5rem;
    }

    /* Modal Styles */
    .modal {
        display: none;
        position: fixed;
        z-index: 9999;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        animation: fadeIn 0.3s ease-out;
    }

    .modal.show {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    .modal-content {
        background-color: white;
        padding: 2.5rem;
        border-radius: 30px;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: slideUp 0.3s ease-out;
    }

    @keyframes slideUp {
        from { transform: translateY(30px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }

    .modal-close {
        float: right;
        font-size: 1.8rem;
        font-weight: bold;
        color: #999;
        cursor: pointer;
        transition: color 0.3s ease;
    }

    .modal-close:hover {
        color: #333;
    }

    .modal h2 {
        font-size: 1.8rem;
        color: var(--campaign-dark);
        margin-bottom: 1rem;
        margin-top: 0;
        font-weight: 700;
    }

    .modal p {
        color: #64748b;
        margin-bottom: 1.5rem;
        line-height: 1.6;
    }

    .modal-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .modal-form input {
        padding: 0.9rem 1.2rem;
        border: 2px solid #e2e8f0;
        border-radius: 12px;
        font-size: 1rem;
        font-family: inherit;
        transition: border-color 0.3s ease;
    }

    .modal-form input:focus {
        outline: none;
        border-color: var(--campaign-blue);
    }

    .modal-form .btn-download {
        background: var(--campaign-accent);
        color: var(--campaign-dark);
        padding: 1rem 2rem;
        border-radius: 50px;
        font-weight: 800;
        text-decoration: none;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.75rem;
        transition: all 0.3s ease;
        border: 2px solid transparent;
        position: relative;
        overflow: hidden;
        cursor: pointer;
        font-size: 1rem;
    }

    .modal-form .btn-download:hover {
        transform: translateY(-4px);
        box-shadow: 0 20px 30px rgba(251, 191, 36, 0.4);
        background: white;
    }

    /* ===== MASTER REFERRAL LINK SECTION ===== */
    .master-link-section {
        background: linear-gradient(135deg, #0f172a, #4c82ff);
        color: white;
        padding: 5rem 1rem;
        position: relative;
        overflow: hidden;
        text-align: center;
    }

    .master-link-section > * {
        position: relative;
        z-index: 15;
    }

    .master-link-section::before {
        content: '';
        position: absolute;
        font-size: 15rem;
        opacity: 0.03;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        white-space: nowrap;
        letter-spacing: 2rem;
    }

    .master-link-section::after {
        content: '';
        position: absolute;
        left: -5%;
        top: 50%;
        transform: translateY(-50%);
        width: 350px;
        height: 350px;
        background-image: var(--networking-img);
        background-size: cover;
        background-position: center;
        opacity: 0;
        border-radius: 30px;
        filter: blur(2px);
        z-index: 1;
    }

    .master-link-box {
        max-width: 800px;
        margin: 3rem auto;
        background: rgba(255,255,255,0.1);
        backdrop-filter: blur(10px);
        border: 2px solid var(--campaign-accent);
        border-radius: 80px;
        padding: 0.5rem;
        display: flex;
        gap: 0.5rem;
        position: relative;
        z-index: 20;
        box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    }

    .master-link-box .link-display {
        flex: 1;
        padding: 1.5rem 2rem;
        background: white;
        border: none;
        border-radius: 60px;
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--campaign-dark);
        letter-spacing: 0.05em;
        text-align: center;
        word-break: break-all;
        overflow-wrap: break-word;
    }

    .copy-btn {
        padding: 1.5rem 3rem;
        border: none;
        border-radius: 60px;
        background: var(--campaign-accent);
        color: var(--campaign-dark);
        font-weight: 800;
        font-size: 1.1rem;
        text-transform: uppercase;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .copy-btn:hover {
        background: white;
        transform: scale(1.05);
    }

    .copy-feedback {
        display: none;
        width: 100%;
        text-align: center;
        margin-bottom: 0.75rem;
        color: var(--campaign-dark);
        background: var(--campaign-accent);
        border: 1px solid rgba(255,255,255,0.35);
        border-radius: 10px;
        padding: 0.55rem 0.75rem;
        font-weight: 700;
    }

    @keyframes slideIn {
        0% { transform: translateY(20px); opacity: 0; }
        100% { transform: translateY(0); opacity: 1; }
    }

    @keyframes slideOut {
        0% { transform: translateY(0); opacity: 1; }
        100% { transform: translateY(-20px); opacity: 0; }
    }

    .copy-toast {
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: #0f172a;
        color: white;
        padding: 1.2rem 2rem;
        border-radius: 50px;
        box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        font-weight: 700;
        z-index: 10000;
        animation: slideIn 0.4s ease-out;
        border: 2px solid #4c82ff;
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }

    .copy-toast.hide {
        animation: slideOut 0.4s ease-out forwards;
    }

    .commission-highlight {
        font-size: 2.5rem;
        font-weight: 900;
        color: var(--campaign-accent);
        margin: 1.5rem 0;
        text-shadow: 0 0 30px rgba(251, 191, 36, 0.5);
        word-wrap: break-word;
        overflow-wrap: break-word;
    }

    .incentive-snapshot {
        max-width: 600px;
        margin: 1.5rem auto 0;
        background: rgba(255,255,255,0.08);
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 24px;
        padding: 1rem 1.5rem;
        text-align: center;
    }

    .incentive-snapshot h3 {
        font-size: 0.95rem;
        margin-bottom: 0.5rem;
        color: var(--campaign-accent);
        text-transform: uppercase;
        letter-spacing: 0.08em;
    }

    .incentive-snapshot p {
        margin-bottom: 0.35rem;
        opacity: 0.92;
        font-size: 0.9rem;
    }

    .host-note {
        background: rgba(255,255,255,0.05);
        padding: 2rem;
        border-radius: 30px;
        max-width: 600px;
        margin: 2rem auto 0;
        border: 1px solid rgba(255,255,255,0.1);
    }

    /* ===== BATTLEFIELD SECTION ===== */
    .battlefield-section {
        background: linear-gradient(135deg, #0f172a, #4c82ff);
        color: white;
        padding: 5rem 1rem;
        position: relative;
        overflow: hidden;
    }

    .battlefield-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 2rem;
        max-width: 1200px;
        margin: 3rem auto 0;
    }

    .battle-card {
        background: rgba(255,255,255,0.05);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 30px;
        padding: 2rem;
        text-align: center;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
    }

    .battle-card:hover {
        transform: translateY(-10px);
        background: rgba(255,255,255,0.1);
        border-color: var(--campaign-accent);
    }

    .battle-number {
        font-size: 4rem;
        font-weight: 900;
        color: rgba(255,255,255,0.1);
        position: absolute;
        top: 10px;
        right: 20px;
        line-height: 1;
    }

    .battle-icon {
        font-size: 3rem;
        margin-bottom: 1.5rem;
        position: relative;
        z-index: 2;
    }

    .battle-card h4 {
        font-size: 1.5rem;
        margin-bottom: 1rem;
        color: var(--campaign-accent);
    }

    /* ===== HOW IT WORKS ===== */
    .how-it-works {
        padding: 5rem 1rem;
        background: white;
        position: relative;
        overflow: hidden;
    }

    .terms-timing-box {
        max-width: 900px;
        margin: 2.5rem auto 0;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 24px;
        padding: 1.75rem 2rem;
        text-align: left;
    }

    .terms-timing-box h3 {
        font-size: 1.1rem;
        margin-bottom: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--campaign-dark);
    }

    .terms-timing-box ul {
        margin-left: 1.2rem;
        color: #475569;
        line-height: 1.7;
    }

    .newsroom-links {
        max-width: 800px;
        margin: 2rem auto 0;
        background: rgba(255,255,255,0.08);
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 24px;
        padding: 1.75rem 2rem;
        text-align: center;
    }

    .newsroom-links h4 {
        font-size: 1.1rem;
        margin-bottom: 0.75rem;
        color: var(--campaign-accent);
        text-transform: uppercase;
        letter-spacing: 0.08em;
    }

    .newsroom-links a {
        color: #ffffff;
        text-decoration: underline;
        font-weight: 600;
        display: inline-block;
        margin-bottom: 0.75rem;
        margin-left: 0.5rem;
        margin-right: 0.5rem;
    }

    .master-link-section .section-subtitle + .section-subtitle {
        margin-top: -2.5rem;
    }


    .steps-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 2rem;
        max-width: 1000px;
        margin: 3rem auto 0;
        position: relative;
        z-index: 10;
    }

    .step-card {
        text-align: center;
        position: relative;
        z-index: 10;
    }

    .step-number {
        width: 60px;
        height: 60px;
        background: var(--campaign-accent);
        color: var(--campaign-dark);
        font-size: 2rem;
        font-weight: 900;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1.5rem;
        position: relative;
        z-index: 2;
    }

    .step-card::after {
        content: '→';
        position: absolute;
        top: 30px;
        right: -30px;
        font-size: 2rem;
        color: var(--campaign-blue);
        font-weight: 900;
    }

    .step-card:last-child::after {
        display: none;
    }

    /* ===== HOST SPOTLIGHT ===== */
    .spotlight-section {
        padding: 5rem 1rem;
        background: #f1f5f9;
    }

    .spotlight-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 2rem;
        max-width: 1200px;
        margin: 3rem auto 0;
    }

    .spotlight-card {
        background: white;
        border-radius: 30px;
        overflow: hidden;
        box-shadow: 0 30px 40px rgba(0,0,0,0.1);
        transition: all 0.3s ease;
    }

    .spotlight-card:hover {
        transform: scale(1.05);
    }

    .spotlight-image {
        height: 200px;
        background-size: cover;
        background-position: center;
        position: relative;
    }

    .spotlight-overlay {
        position: absolute;
        top: 20px;
        left: 20px;
        background: var(--campaign-accent);
        color: var(--campaign-dark);
        padding: 0.5rem 1rem;
        border-radius: 30px;
        font-weight: 700;
        font-size: 0.9rem;
    }

    .spotlight-content {
        padding: 2rem;
    }

    .spotlight-content h4 {
        font-size: 1.5rem;
        margin-bottom: 0.5rem;
    }

    .spotlight-stats {
        display: flex;
        gap: 1rem;
        margin-top: 1rem;
        color: var(--campaign-blue);
        font-weight: 700;
    }

    /* ===== TABLET STYLES (768px and below) ===== */
    @media (max-width: 768px) {
        html, body { overflow-x: hidden; }
        
        .campaign-hero::after { opacity: 0.08; width: 350px; height: 350px; bottom: 10%; left: 5%; }
        .master-link-section::after { opacity: 0.03; width: 250px; height: 250px; }
        
        .campaign-page { overflow-x: hidden; }
        .campaign-hero { min-height: 70vh; padding: 2.5rem 1rem 2rem; align-items: center; }
        .campaign-title { font-size: clamp(2rem, 6vw, 2.5rem); line-height: 1.2; }
        .campaign-subtitle { font-size: clamp(0.95rem, 2.5vw, 1rem); margin-bottom: 1.5rem; }
        .campaign-badge { font-size: 0.75rem; padding: 0.5rem 1rem; }
        .campaign-tagline { font-size: 1rem; gap: 0.5rem; }
        .campaign-tagline span { padding: 0.3rem 0.75rem; font-size: 0.85rem; }
        
        .btn-primary, .btn-secondary { 
            padding: 1rem 1.5rem; 
            font-size: 0.9rem;
            min-height: 44px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: auto;
        }
        
        .campaign-cta { flex-direction: column; align-items: flex-start; gap: 0.75rem; }
        
        .stats-banner { padding: 2.5rem 1rem; }
        .stats-grid { grid-template-columns: 1fr; gap: 1.5rem; }
        .stat-number { font-size: 2.5rem; }
        .stat-label { font-size: 0.95rem; }
        
        .offerings-section { padding: 3rem 1rem; }
        .section-title { font-size: clamp(1.8rem, 5vw, 2.8rem); }
        .section-subtitle { font-size: clamp(0.95rem, 2.5vw, 1.2rem); padding: 0 1rem; }
        .offerings-grid { grid-template-columns: 1fr; gap: 1.5rem; }
        .offering-card { padding: 1.5rem; border-radius: 20px; }
        .offering-card h3 { font-size: 1.3rem; margin-bottom: 0.75rem; }
        .offering-card p { font-size: 0.95rem; line-height: 1.6; margin-bottom: 1.5rem; }
        .card-icon { width: 60px; height: 60px; margin-bottom: 1.5rem; }
        .card-icon i { font-size: 2rem; }
        .commission-badge { font-size: 0.9rem; padding: 0.5rem 1rem; }
        
        .master-link-section { padding: 2.5rem 1rem; }
        .master-link-box { 
            flex-direction: column; 
            padding: 1rem; 
            gap: 1rem;
            max-width: 100%;
            margin: 2.5rem auto;
            border-radius: 40px;
        }
        .link-display { 
            font-size: 0.85rem !important; 
            padding: 1rem !important; 
            word-break: break-all; 
            min-height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: white !important;
        }
        .copy-btn { 
            width: 100%; 
            padding: 1.2rem 1.5rem;
            min-height: 52px;
            font-size: 0.95rem;
            font-weight: 700;
            border-radius: 40px;
            justify-content: center;
        }
        .commission-highlight { font-size: 1.5rem !important; padding: 0 1rem; margin: 1.5rem 0; }
        .host-note { 
            padding: 1.5rem; 
            margin: 1.5rem auto 0;
            border-radius: 20px;
            max-width: 100%;
        }
        
        .how-it-works { padding: 3rem 1rem; }
        .steps-grid { grid-template-columns: 1fr; gap: 1.5rem; }
        .step-card { padding: 1.5rem; }
        .step-card h3 { font-size: 1.1rem; }
        .step-card p { font-size: 0.9rem; }
        .step-card::after { display: none; }
        .step-number { width: 50px; height: 50px; font-size: 1.5rem; }
        
        .battlefield-section { padding: 3rem 1rem; }
        .battlefield-grid { grid-template-columns: 1fr; gap: 1.5rem; }
        .battle-card { padding: 1.5rem; border-radius: 20px; }
        .battle-number { font-size: 2.5rem; }
        .battle-card h4 { font-size: 1.2rem; margin-bottom: 0.75rem; }
        .battle-card p { font-size: 0.9rem; line-height: 1.6; }
        .battle-icon { font-size: 2.5rem; margin-bottom: 1rem; }
        
        .spotlight-section { padding: 3rem 1rem; }
        .spotlight-grid { grid-template-columns: 1fr; gap: 1.5rem; }
        .spotlight-card { border-radius: 20px; }
        .spotlight-image { height: 200px; }
        .spotlight-content { padding: 1.5rem; }
        .spotlight-content h4 { font-size: 1.2rem; margin-bottom: 0.5rem; }
        .spotlight-content p { font-size: 0.9rem; }
        
        .dashboard-grid { grid-template-columns: 1fr; }
        .cta-buttons { flex-direction: column; align-items: stretch; }
        .copy-toast { 
            top: 1rem; 
            right: 1rem; 
            left: 1rem; 
            text-align: center;
            font-size: 0.9rem;
            padding: 1rem;
        }
    }

    /* ===== SMALL PHONE STYLES (480px and below) ===== */
    @media (max-width: 480px) {
        .campaign-hero { min-height: 60vh; padding: 2rem 0.75rem 1.5rem; }
        .campaign-hero::after { opacity: 0.02 !important; }
        .master-link-section::after { display: none; }
        .campaign-title { font-size: clamp(1.8rem, 5vw, 2.2rem); }
        .campaign-badge { font-size: 0.7rem; padding: 0.4rem 0.75rem; margin-bottom: 1rem; }
        .campaign-subtitle { font-size: 0.9rem; margin-bottom: 1.25rem; }
        
        .btn-primary, .btn-secondary { 
            padding: 0.9rem 1.25rem;
            font-size: 0.85rem;
        }
        
        .stats-banner { padding: 2rem 0.75rem; }
        .stat-number { font-size: 2rem; }
        .stat-label { font-size: 0.85rem; }
        
        .section-title { font-size: clamp(1.5rem, 5vw, 2rem); }
        .section-subtitle { font-size: 0.9rem; padding: 0; }
        
        .offerings-grid { gap: 1rem; }
        .offering-card { padding: 1.25rem; border-radius: 16px; }
        .offering-card h3 { font-size: 1.15rem; }
        .card-icon { width: 50px; height: 50px; }
        .card-icon i { font-size: 1.75rem; }
        
        .master-link-box { 
            padding: 0.75rem;
            gap: 0.75rem;
            margin: 1.5rem auto;
            border-radius: 30px;
        }
        .link-display { 
            font-size: 0.78rem !important; 
            padding: 0.8rem !important; 
            min-height: 48px;
            word-break: break-all;
        }
        .copy-btn { 
            width: 100%; 
            padding: 1rem 0.85rem; 
            font-size: 0.88rem; 
            min-height: 48px;
            border-radius: 30px;
            justify-content: center;
        }
        .commission-highlight { font-size: 1.25rem !important; padding: 0.5rem 1rem; margin: 1.25rem 0; }
        .host-note { padding: 1.1rem; margin: 1.25rem auto 0; }
        .host-note p { font-size: 0.9rem; }
        
        .steps-grid { gap: 1rem; }
        .step-number { width: 45px; height: 45px; font-size: 1.25rem; }
        .step-card h3 { font-size: 1rem; }
        .step-card p { font-size: 0.85rem; }
        
        .battlefield-grid { gap: 1rem; }
        .battle-card { padding: 1.25rem; }
        .battle-number { font-size: 2rem; }
        .battle-card h4 { font-size: 1.1rem; }
        .battle-icon { font-size: 2rem; }
        
        .spotlight-grid { gap: 1rem; }
        .spotlight-image { height: 180px; }
        .spotlight-content { padding: 1.25rem; }
        .spotlight-content h4 { font-size: 1.1rem; }
    }
</style>

<main class="campaign-page">
    <!-- HERO SECTION - STADIUM ENERGY -->
    <section class="campaign-hero">
        <div class="hero-content">
            <div class="campaign-badge animate-pulse-slow">
                <i>⚽</i> WORLD CUP 2026 · PHILLY HOST PREP
            </div>
            
            <h1 class="campaign-title">
                PHILLY HOSTS<br>GOT HUSTLE
            </h1>
            
            <p class="campaign-subtitle">
                The FIFA World Cup is coming to Philly. We're helping hosts get ready.
            </p>
            <p class="hero-disclaimer">
                Community-led host education campaign by SriiiConsulting (not an Airbnb-sponsored event). We do not work for Airbnb.
            </p>
            <div class="campaign-cta">
                <a href="https://www.airbnb.com/rp/sreed251?p=stay" class="btn-primary" target="_blank" rel="noopener" data-fifa-click="start_hosting">
                    START HOSTING <span>→</span>
                </a>
            </div>
            <p style="margin-top: 1rem; font-size: 0.9rem; color: rgba(255,255,255,0.8); max-width: 600px; margin-left: auto; margin-right: auto;">
                We may earn a referral reward when you sign up through this link (no extra cost to you).
            </p>
        </div>
    </section>

    <!-- STATS BANNER - SOCIAL PROOF -->
    <section class="stats-banner">
        <div class="stats-grid">
            <div class="stat-item animate-pulse-slow">
                <div class="stat-number">600+</div>
                <div class="stat-label">Hosts Supported</div>
            </div>
            <div class="stat-item animate-pulse-slow">
                <div class="stat-number">2026</div>
                <div class="stat-label">World Cup 2026 Prep</div>
            </div>
            <div class="stat-item animate-pulse-slow">
                <div class="stat-number">✓</div>
                <div class="stat-label">Host Ambassador-led</div>
            </div>
        </div>
    </section>

    <!-- OFFERINGS SECTION - WHAT WE DO -->
    <section class="offerings-section">
        <h2 class="section-title">THE GAME PLAN</h2>
        <p class="section-subtitle">Choose your starting point. We’ll help you get guest-ready for 2026.</p>
        
        <div class="offerings-grid">
            <!-- REFERRAL OFFERING - FIXED -->
            <div class="offering-card" style="display: flex; flex-direction: column;">
                <div class="card-icon">
                    <i></i>
                </div>
                <h3 style="flex-grow: 0; margin-bottom: 1rem;">FIFA World Cup 2026 Host Starter Guide</h3>
                <p style="flex-grow: 1; margin-bottom: 1.5rem;">This guide walks you through the essential setup checklist, event pricing strategies, guest expectations, and common mistakes new hosts make, so you can host with clarity and confidence.</p>
                <button onclick="openDownloadModal()" class="btn-primary" style="width: 100%; justify-content: center; padding: 1rem 1.5rem; font-size: 1rem; margin-bottom: 1rem; border: none; cursor: pointer; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em;">Download Host Starter Guide</button>
            </div>
            
            <!-- BUSINESS COACHING -->
            <div class="offering-card" style="display: flex; flex-direction: column;">
                <div class="card-icon" style="background: linear-gradient(135deg, var(--campaign-orange), var(--campaign-accent));">
                    <i></i>
                </div>
                <h3 style="flex-grow: 0; margin-bottom: 1rem;">Optional: Host Strategy Session</h3>
                <p style="flex-grow: 1; margin-bottom: 1.5rem;">Want deeper support? Book a 1:1 strategy session to fine-tune pricing, guest experience, and operations, so hosting supports your bigger goals.</p>
                <a href="/booking" style="background: var(--campaign-accent); color: var(--campaign-dark); padding: 1rem 1.5rem; border-radius: 50px; display: inline-flex; align-items: center; justify-content: center; font-weight: 800; text-decoration: none; text-transform: uppercase; letter-spacing: 0.1em; gap: 0.75rem; transition: all 0.3s ease; border: 2px solid transparent; position: relative; overflow: hidden; cursor: pointer; font-size: 1rem; width: 100%; margin-bottom: 1rem;">Request a Session →</a>
            </div>
        </div>
    </section>

    <!-- Download Guide Modal -->
    <div id="downloadModal" class="modal">
        <div class="modal-content">
            <span class="modal-close" onclick="closeDownloadModal()">&times;</span>
            <h2>Get Your Host Starter Guide</h2>
            <p>Enter your email below to download the FIFA World Cup 2026 Host Starter Guide and start preparing for success.</p>
            <form class="newsletter-form" id="fifa-newsletter" style="display: flex; flex-direction: column; gap: 1rem;">
                <input type="text" name="name" placeholder="Your Full Name" required style="padding: 0.9rem 1.2rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem; font-family: inherit; transition: border-color 0.3s ease;">
                <input type="email" name="email" placeholder="Your Email Address" required style="padding: 0.9rem 1.2rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem; font-family: inherit; transition: border-color 0.3s ease;">
                <button type="submit" class="btn-download">Download Guide</button>
            </form>
        </div>
    </div>

    <script>
    function openDownloadModal() {
        document.getElementById('downloadModal').classList.add('show');
    }

    function closeDownloadModal() {
        document.getElementById('downloadModal').classList.remove('show');
    }

    // FIFA newsletter form handler + FIFA referral click tracking
    jQuery(document).ready(function($) {
        $('#fifa-newsletter').on('submit', function(e) {
            e.preventDefault();
            
            var $form = $(this);
            var $btn = $form.find('button[type="submit"]');
            var $name = $form.find('input[name="name"]');
            var $email = $form.find('input[type="email"]');
            var name = $name.length ? $name.val().trim() : '';
            var email = $email.val();
            var source = window.location.pathname;
            
            var btnText = $btn.text();
            $btn.prop('disabled', true).text('Subscribing...');
            
            $.ajax({
                url: sriiiAjax.ajax_url || sriiiAjax.ajaxurl,
                type: 'POST',
                data: {
                    action: 'sriii_newsletter',
                    nonce: sriiiAjax.nonce,
                    name: name,
                    email: email,
                    source: source
                },
                success: function(response) {
                    if (response.success) {
                        // Trigger download
                        const guideUrl = '/assets/docs/FIFA-World-Cup-2026-Host-Starter-Guide.pdf';
                        const link = document.createElement('a');
                        link.href = guideUrl;
                        link.download = 'FIFA-World-Cup-2026-Host-Starter-Guide.pdf';
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        
                        // Show success message
                        $form.html('<div style="color:#10b981; font-weight:600; text-align:center;">Subscribed! Your guide is downloading...</div>');
                        
                        // Track subscription
                        if (typeof window.sriiiTrackEvent === 'function') {
                            window.sriiiTrackEvent('fifa_newsletter_subscribe', {
                                email: email,
                                source: source
                            });
                        }
                        
                        // Close modal after 2 seconds
                        setTimeout(function() {
                            closeDownloadModal();
                            // Reset form for next use
                            $form.html('<input type="text" name="name" placeholder="Your Full Name" required style="padding: 0.9rem 1.2rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem; font-family: inherit; transition: border-color 0.3s ease;"><input type="email" name="email" placeholder="Your Email Address" required style="padding: 0.9rem 1.2rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem; font-family: inherit; transition: border-color 0.3s ease;"><button type="submit" class="btn-download">Download Guide</button>');
                        }, 2000);
                    } else {
                        alert(response.data.message || 'An error occurred. Please try again.');
                        $btn.prop('disabled', false).text(btnText);
                    }
                },
                error: function() {
                    alert('Connection error. Please try again.');
                    $btn.prop('disabled', false).text(btnText);
                }
            });
        });

        // Track referral clicks on key Airbnb CTAs
        $('[data-fifa-click]').on('click', function() {
            var $link = $(this);
            var clickType = $link.data('fifa-click') || 'unknown';
            var href = $link.attr('href') || '';
            var source = window.location.pathname;

            // Internal funnel/event helper (if available)
            if (typeof window.sriiiTrackEvent === 'function') {
                window.sriiiTrackEvent('fifa_referral_click', {
                    click_type: clickType,
                    href: href,
                    source: source
                });
            }

            // Push to GTM / dataLayer if present
            if (window.dataLayer && Array.isArray(window.dataLayer)) {
                window.dataLayer.push({
                    event: 'fifa_referral_click',
                    click_type: clickType,
                    href: href,
                    source: source
                });
            }

            // Direct GA4 event (if gtag is present)
            if (typeof window.gtag === 'function') {
                window.gtag('event', 'fifa_referral_click', {
                    click_type: clickType,
                    href: href,
                    source: source
                });
            }

            // Log to WP admin (Funnel Dashboard → FIFA Referral Clicks)
            if (clickType === 'start_hosting' || clickType === 'create_listing') {
                var ajaxUrl = (typeof sriiiAjax !== 'undefined' && (sriiiAjax.ajaxurl || sriiiAjax.ajax_url)) ? (sriiiAjax.ajaxurl || sriiiAjax.ajax_url) : '';
                if (ajaxUrl) {
                    $.post(ajaxUrl, {
                        action: 'sriii_log_fifa_referral_click',
                        click_type: clickType,
                        source: source
                    });
                }
            }
        });
    });

    // Close modal when clicking outside
    window.onclick = function(event) {
        const modal = document.getElementById('downloadModal');
        if (event.target === modal) {
            closeDownloadModal();
        }
    }
    </script>

    <!-- MASTER REFERRAL LINK SECTION - UPDATED -->
    <section id="master-link" class="master-link-section">
        <h2 class="section-title" style="color: white;">START HOSTING LINK</h2>
        <p class="section-subtitle" style="color: rgba(255,255,255,0.8);">Use this link to start hosting. We’ll send you our World Cup Host Prep Toolkit to help you get ready.</p>
        <p class="section-subtitle" style="color: rgba(255,255,255,0.8);">Host Ambassador-led support, rooted in Philly.</p>
        <p class="section-subtitle" style="color: rgba(255,255,255,0.8);">We may earn a referral reward when you sign up through this link (no extra cost to you).</p>

        <div class="incentive-snapshot">
            <h3>Referral reward snapshot (World Cup 2026):</h3>
            <p>Referral rewards range from $185–$1,160 in eligible match cities through March 31, 2026 (varies by location).</p>
            <p>In select areas, new hosts may also receive up to $290 after their first qualifying booking.</p>
            <p>Terms apply.</p>
        </div>
        
        <div class="commission-highlight">
            Start Hosting Link
        </div>
        
        <div class="master-link-box" style="display: flex; justify-content: center; align-items: center;">
            <a href="https://www.airbnb.com/rp/sreed251?p=stay" class="copy-btn" target="_blank" rel="noopener" data-fifa-click="create_listing">
                <span></span> CREATE YOUR LISTING
            </a>
        </div>
        
        <div class="host-note">
            <p style="font-size: 1.2rem; margin-bottom: 1rem;"><strong>⚽ How it works:</strong></p>
            <p style="opacity: 0.9;">1. Start your Airbnb host setup with the link above</p>
            <p style="opacity: 0.9;">2. Airbnb tracks the sign-up through the link</p>
            <p style="opacity: 0.9;">3. Airbnb issues any eligible referral rewards based on their terms and location rules</p>
            <p style="opacity: 0.9;">4. We send the World Cup Host Prep Toolkit + next steps</p>
            <p style="margin-top: 1rem; font-weight: 700; color: var(--campaign-accent);">That’s it.</p>
        </div>

        <div class="newsroom-links">
            <h4>Learn more (Airbnb Newsroom):</h4>
            <a href="https://news.airbnb.com/airbnb-is-offering-750-usd-to-new-fifa-world-cup-2026-hosts/" target="_blank" rel="noopener">Airbnb’s World Cup 2026 host incentive announcement</a>
            <a href="https://news.airbnb.com/fifa-world-cup-2026-travel-trends-revealed/" target="_blank" rel="noopener">FIFA World Cup 2026 travel trends on Airbnb</a>
        </div>
    </section>

    <!-- HOW IT WORKS - NEW SECTION -->
    <section class="how-it-works">
        <h2 class="section-title">AT A GLANCE</h2>
        <p class="section-subtitle">Three quick steps to get started</p>
        
        <div class="steps-grid">
            <div class="step-card">
                <div class="step-number">1</div>
                <h3>Start Hosting</h3>
                <p>Use the link above to start your Airbnb host setup.</p>
            </div>
            <div class="step-card">
                <div class="step-number">2</div>
                <h3>Airbnb Tracks Your Sign-Up</h3>
                <p>Airbnb tracks your sign-up through the link and handles any referral rewards directly.</p>
            </div>
            <div class="step-card">
                <div class="step-number">3</div>
                <h3>Get the Host Prep Toolkit + Support</h3>
                <p>We send the Host Prep Toolkit + high-level support from setup to first booking.</p>
            </div>
        </div>

        <div class="terms-timing-box">
            <h3>Terms &amp; timing (quick notes):</h3>
            <ul>
                <li>Listing must be created by March 31, 2026 using the referral link</li>
                <li>Qualifying booking must occur within 180 days of starting the listing via the link</li>
                <li>Payout timing is set by Airbnb (typically 30–60 days after a qualifying booking)</li>
            </ul>
        </div>
        <p class="section-subtitle" style="margin-top: 2rem;">Note: Referral rewards, eligibility, and timing are set by Airbnb and may vary by location.</p>
    </section>

    <!-- BATTLEFIELD - 4 WEEK CAMPAIGN -->
    <section class="battlefield-section">
        <h2 class="section-title" style="color: white;">4-WEEK HOST PREP PLAN</h2>
        <p class="section-subtitle" style="color: rgba(255,255,255,0.8);">A simple 4-week plan to get guest-ready for World Cup season.</p>
        
        <div class="battlefield-grid">
            <div class="battle-card animate-wave">
                <div class="battle-number">01</div>
                <div class="battle-icon"></div>
                <h4>WEEK 1: SETUP</h4>
                <p>Lock in your listing basics and setup. Set up smart starter pricing plan.</p>
            </div>
            
            <div class="battle-card animate-wave" style="animation-delay: 0.2s;">
                <div class="battle-number">02</div>
                <div class="battle-icon"></div>
                <h4>WEEK 2: LAUNCH</h4>
                <p>Go live and start getting early bookings (and feedback).</p>
            </div>
            
            <div class="battle-card animate-wave" style="animation-delay: 0.4s;">
                <div class="battle-number">03</div>
                <div class="battle-icon"></div>
                <h4>WEEK 3: TUNE-UP</h4>
                <p>Adjust pricing, photos, and listing wording to improve results.</p>
            </div>
            
            <div class="battle-card animate-wave" style="animation-delay: 0.6s;">
                <div class="battle-number">04</div>
                <div class="battle-icon"></div>
                <h4>WEEK 4: GET GAME-DAY READY</h4>
                <p>Finalize availability and guest experience so you’re ready for peak demand.</p>
            </div>
        </div>
    </section>

    <!-- HOST SPOTLIGHT -->
    <section class="spotlight-section">
        <h2 class="section-title">HOST SPOTLIGHT</h2>
        <p class="section-subtitle">Real Philly hosts. Real lessons. Real hospitality.</p>
        
        <div class="spotlight-grid">
            <div class="spotlight-card">
                <div class="spotlight-image" style="background-image: url('/assets/images/romeo_listing.avif');"></div>
                <div class="spotlight-content">
                    <div style="background: #4c82ff; color: white; padding: 0.5rem 1rem; border-radius: 30px; display: inline-block; font-weight: 700; font-size: 0.9rem; margin-bottom: 1.5rem;">#PhillyHostsGotHustle</div>
                    <h4>Romeo S. - Superhost + Engineer (University City)</h4>
                    <p>Detail-oriented host and emerging real estate investor focused on a consistent guest experience.</p>
                    <p style="font-style: italic; margin-top: 1rem; color: #666;">"An incredible host-very responsive and accommodating."</p>
                    <p style="margin-top: 0.75rem;"><strong>Listing:</strong> <a href="https://www.airbnb.com/rooms/1074233172076383096" target="_blank" rel="noopener" style="color: #4c82ff; text-decoration: none;">https://www.airbnb.com/rooms/1074233172076383096</a></p>
                </div>
            </div>
            <div class="spotlight-card">
                <div class="spotlight-image" style="background-image: url('/assets/images/glenda_listing.avif');"></div>
                <div class="spotlight-content">
                    <div style="background: #4c82ff; color: white; padding: 0.5rem 1rem; border-radius: 30px; display: inline-block; font-weight: 700; font-size: 0.9rem; margin-bottom: 1.5rem;">#PhillyHostsGotHustle</div>
                    <h4>Ronda W. - Superhost + Entrepreneur (Balwynne Park)</h4>
                    <p>Apartment host focused on guest comfort, honesty, and strong reviews.</p>
                    <p style="font-style: italic; margin-top: 1rem; color: #666;">"Providing a cozy 'home away from home' for my guests."</p>
                    <p style="margin-top: 0.75rem;"><strong>Listing:</strong> <a href="https://airbnb.com/h/phillyhiddengem" target="_blank" rel="noopener" style="color: #4c82ff; text-decoration: none;">airbnb.com/h/phillyhiddengem</a></p>
                </div>
            </div>
        </div>

        <!-- Host Submission CTA -->
        <div style="margin-top: 2rem; padding: 2rem; background: linear-gradient(135deg, #4c82ff 0%, #2c2c2e 100%); border-radius: 12px; text-align: center; color: white;">
            <h3 style="font-size: 1.25rem; margin-bottom: 1rem; color: white;">Want to be featured?</h3>
            <p style="margin-bottom: 1.5rem; font-size: 0.95rem;">Share a quick quote and we may spotlight your hosting journey. (2 minutes)</p>
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSe8aHoW2dlpqMX9v2QZt29K8c42GfKX3NFVb5U_Cugznx7BCg/viewform?usp=publish-editor" target="_blank" style="display: inline-block; padding: 0.75rem 2rem; background: white; color: #4c82ff; text-decoration: none; border-radius: 8px; font-weight: 600; transition: all 0.3s ease;">
                SUBMIT A HOST SPOTLIGHT →
            </a>
        </div>
    </section>
   
</main>

<?php get_footer(); ?>