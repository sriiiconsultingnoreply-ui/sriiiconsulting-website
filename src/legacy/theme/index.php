<?php
/**
 * The main template file
 * Template Name: Homepage
 *
 * @package SRIII_Consulting
 */

get_header();
?>

<?php
// If the page uses an actual builder payload, render it and skip the hardcoded layout.
$rendered_with_builder = false;
if (have_posts()) {
    while (have_posts()) {
        the_post();
        $raw_content      = get_the_content();
        $content_text     = trim(wp_strip_all_tags($raw_content));
        $text_length      = mb_strlen($content_text);
        $has_elementor    = strpos($raw_content, 'elementor') !== false || get_post_meta(get_the_ID(), '_elementor_edit_mode', true);
        $has_gutenberg    = has_blocks(get_the_ID());
        $has_rich_content = $text_length >= 260;

        if ($has_elementor || $has_gutenberg || $has_rich_content) {
            echo '<main id="primary" class="site-main">';
            echo '<div class="container" style="max-width:1200px; margin:0 auto; padding:2rem 20px;">';
            the_content();
            echo '</div>';
            echo '</main>';
            $rendered_with_builder = true;
        }
    }
    rewind_posts();
}

if ($rendered_with_builder) {
    get_footer();
    return;
}
?>

<!-- Hero Section -->
<section class="hero-section" style="background: linear-gradient(180deg, #f7f8fb 0%, #eef1f6 100%); padding: 2.4rem 0 5.2rem; color: #1f2937;">
<style>
/* ================================
   GLOBAL STYLES
================================ */
.hero-section .container,
.mission-section .container {
    display: flex;
    flex-wrap: wrap;
    gap: 3rem;
    align-items: center;
}

/* HERO SECTION DESKTOP */
.hero-visual {
    flex: 1 1 50%;
    order: 2;
    text-align: center;
}

.hero-copy {
    flex: 1 1 50%;
    order: 1;
}

/* MISSION SECTION DESKTOP */
.mission-image {
    flex: 1 1 50%;
    order: 1; /* image left */
}

.mission-copy {
    flex: 1 1 50%;
    order: 2; /* text right */
}

/* ================================
   MOBILE STYLES
================================ */
@media (max-width: 768px) {

    /* -------- HERO SECTION (single column, no overflow) -------- */
    .hero-section {
        padding: 2rem 0 2.5rem !important;
        margin: 0 !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        background: linear-gradient(180deg, #f7f8fb 0%, #eef1f6 100%) !important;
    }

    .hero-section .container {
        display: flex !important;
        flex-direction: column !important;
        gap: 1.5rem !important;
        align-items: center !important;
        text-align: center !important;
        padding: 0 1rem !important;
        max-width: 100% !important;
    }

    .hero-copy {
        flex: none !important;
        order: 1 !important;
        min-width: 0 !important;
        max-width: 100% !important;
        width: 100% !important;
    }

    .hero-copy > div:first-child {
        font-size: 1.85rem !important;
        line-height: 1.2 !important;
        margin-bottom: 1rem !important;
    }

    .hero-copy .headline-line-1 {
        white-space: normal !important;
    }

    .hero-copy p {
        font-size: 0.95rem !important;
        line-height: 1.6 !important;
        color: #4b5563 !important;
    }

    .hero-buttons {
        flex-direction: column !important;
        width: 100% !important;
        gap: 0.75rem !important;
        margin-top: 0.5rem !important;
    }

    .hero-buttons a {
        width: 100% !important;
        min-width: 0 !important;
        padding: 0.875rem 1rem !important;
        font-size: 0.95rem !important;
        border-radius: 10px !important;
    }

    .hero-buttons a:first-child {
        background: #4c82ff !important;
        color: #fff !important;
    }

    .hero-buttons a:nth-child(2) {
        background: #fff !important;
        border: 1px solid #e5e7eb !important;
        color: #1f2937 !important;
    }

    .hero-visual {
        flex: none !important;
        order: 2 !important;
        min-width: 0 !important;
        max-width: 100% !important;
        width: 100% !important;
        display: block !important;
        position: static !important;
        background: none !important;
    }

    .hero-visual > div {
        max-width: 100% !important;
    }

    .hero-visual img {
        width: 100% !important;
        height: auto !important;
        max-height: 280px !important;
        object-fit: cover !important;
        display: block !important;
        border-radius: 12px !important;
    }

    /* -------- HEADER -------- */
    .main-navigation,
    .main-navigation ul,
    .site-header nav {
        display: none !important;
    }

    .menu-toggle {
        display: flex !important;
        font-size: 28px;
        margin-left: auto;
        align-items: center;
        color: #111827;
    }

    .site-header {
        background: #ffffff !important;
        border-bottom: 1px solid #e5e7eb;
        padding: 12px 16px !important;
    }

    .custom-logo,
    .site-branding img {
        max-height: 28px;
    }

    .header-widgets {
        display: none !important;
    }

    .site-header a[href*="booking"] {
        display: none !important;
    }

    /* -------- MISSION SECTION -------- */
    .mission-section {
        background: linear-gradient(135deg, rgba(76,130,255,0.88) 0%, rgba(17,24,39,0.85) 100%), url('https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat !important;
        flex-direction: column !important;
        text-align: center;
        position: relative;
        overflow: hidden;
        padding: 5rem 1.5rem !important;
        min-height: 85vh;
        display: flex;
        align-items: center;
    }

    .mission-section .container {
        flex-direction: column !important;
        gap: 2rem;
        align-items: center;
    }

    .mission-image {
        display: none !important;
    }

    .mission-copy {
        order: 1 !important;
        max-width: 100% !important;
    }

    .mission-copy h2 {
        color: #ffffff !important;
        text-shadow: 0 4px 16px rgba(0,0,0,0.6) !important;
        font-size: 2.2rem !important;
    }

    .mission-copy p {
        color: #f3f4f6 !important;
        text-shadow: 0 2px 10px rgba(0,0,0,0.5) !important;
    }

    .mission-copy > div {
        color: #ffffff !important;
        text-shadow: 0 2px 8px rgba(0,0,0,0.5) !important;
    }
}
</style>


    <div class="container" style="display: flex; flex-wrap: wrap; gap: 2rem; align-items: center; max-width: 1400px; margin: 0 auto; padding: 0 2rem;">
        <div class="hero-copy" style="flex: 1 1 45%; min-width: 0; order: 1;">
            <h1 style="font-size: 2.3rem; font-weight: 800; line-height: 1.15; margin-bottom: 1.2rem; color: #111827;">
                <span class="headline-line-1" style="white-space: nowrap;">Work <span style="color: #4c82ff;">Smarter</span>. Build Stronger.</span><br>
                Thrive on <span style="color: #4c82ff;">Your Terms.</span>
            </h1>
            <p style="font-size: 1.01rem; line-height: 1.7; color: #4b5563; max-width: 640px; margin-bottom: 1rem;">
                <!-- Start and grow your side hustle or small business without burning out. -->
                Coaching for purpose-driven entrepreneurs ready to grow without burning out.<br>
                Rooted in community. Designed for real life. Especially supportive of Black women and youth, while welcoming all builders, dreamers, and side-hustlers committed to sustainable success.
            </p>
            <p style="font-size: 1rem; line-height: 1.55; color: #6b7280; font-weight: 600; margin-bottom: 1.5rem;">
                Not sure where to begin? Take the free Work Smarter Hustle Readiness Check
 
            </p>
            <div class="hero-buttons" style="display: flex; gap: 0.85rem; flex-wrap: wrap; align-items:center;">
                <a href="#" class="hero-button hero-button--primary open-smart-hustle">Take the Smarter Hustle Readiness Check</a>
                <a href="<?php echo esc_url(home_url('/booking')); ?>" class="hero-button hero-button--ghost">Explore Coaching Pathways</a>
            </div>
        </div>

        <style>
            .services-cards .services-grid { align-items: stretch; }
            .services-card { display: flex; flex-direction: column; min-height: 100%; }
            .services-card p { flex: 1; margin-bottom: 1.1rem; }
            .services-link { margin-top: auto; color: #2563eb; font-weight: 700; display: inline-flex; align-items: center; gap: 0.35rem; text-decoration: none; transition: color 0.2s ease, transform 0.2s ease; }
            .services-link span { transition: transform 0.2s ease; }
            .services-link:hover { color: #1d4ed8; transform: translateY(-1px); }
            .services-link:hover span { transform: translateX(4px); }
        </style>
        
        <div class="hero-visual" style="flex: 1 1 50%; min-width: 420px; text-align: center; order: 2;">
            <div style="background: #ffffff; border-radius: 18px; box-shadow: 0 20px 50px rgba(0,0,0,0.12); overflow: hidden; display: inline-block; width: 100%; max-width: 850px;">
                <img src="/assets/images/woman.png" alt="Business professionals in conversation" width="850" height="420" fetchpriority="high" loading="eager" decoding="async" style="display: block; width: 100%; height: 420px; object-fit: cover;">
            </div>
        </div>
    </div>
</section>

<style>
.hero-button {
    min-width: 240px;
    padding: 0.95rem 1.5rem;
    border-radius: 10px;
    font-weight: 700;
    text-decoration: none;
    text-align: center;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 0.35rem;
    transition: transform 0.35s ease, box-shadow 0.35s ease, background 0.35s ease;
    animation: heroPulse 6s cubic-bezier(0.33, 0.02, 0.67, 0.98) infinite;
}
.hero-button--primary {
    background: #4c82ff;
    color: white;
    box-shadow: 0 12px 28px rgba(76,130,255,0.28);
    border: none;
    position: relative;
    overflow: hidden;
}
.hero-button--ghost {
    background: #ffffff;
    color: #1f2937;
    border: 1px solid #e5e7eb;
    box-shadow: 0 8px 20px rgba(31,41,55,0.12);
}
.hero-button--primary::after {
    content: '';
    position: absolute;
    inset: -20% 0;
    background: linear-gradient(140deg, rgba(255,255,255,0.35), rgba(255,255,255,0.05) 60%, transparent);
    transform: skewX(-25deg) translateX(-120%);
    animation: heroGlimmer 4s ease-in-out infinite;
    pointer-events: none;
}
.hero-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 18px 32px rgba(15,23,42,0.2);
}
.hero-button:hover.hero-button--ghost {
    color: #111827;
    border-color: #cbd5f5;
}
@keyframes heroPulse {
    0% { transform: translateY(0) scale(1); }
    35% { transform: translateY(-3px) scale(1.05); }
    70% { transform: translateY(0) scale(0.98); }
    100% { transform: translateY(0) scale(1); }
}

@keyframes heroGlimmer {
    0% { transform: skewX(-25deg) translateX(-120%); }
    50% { transform: skewX(-25deg) translateX(120%); }
    100% { transform: skewX(-25deg) translateX(-120%); }
}
</style>

<!-- Smart Hustle Test Modal placeholder -->
<style>
    .smart-hustle-modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 9999; align-items: flex-start; justify-content: center; padding: 1rem 0; overflow-y: auto; }
    .smart-hustle-dialog { background: #ffffff; border-radius: 12px; max-width: 580px; width: 100%; padding: 1.5rem; position: relative; box-shadow: 0 24px 60px rgba(0,0,0,0.15); margin: 1rem auto; max-height: 85vh; overflow-y: auto; }
    .smart-hustle-close { position: absolute; top: 0.75rem; right: 0.75rem; background: #f3f4f6; border: none; font-size: 1.5rem; cursor: pointer; color: #374151; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; z-index: 10; transition: all 0.2s; }
    .smart-hustle-close:hover { background: #e5e7eb; color: #111827; transform: scale(1.1); }
    body.no-scroll { overflow: hidden; }
</style>

<div id="smart-hustle-modal" class="smart-hustle-modal" role="dialog" aria-modal="true" aria-labelledby="smart-hustle-title">
    <div class="smart-hustle-dialog">
        <button id="close-smart-hustle" class="smart-hustle-close" aria-label="Close">✕</button>
        <h3 id="smart-hustle-title" style="font-size: 1.8rem; font-weight: 800; margin-bottom: 1rem; color: #111827;">Smart Hustle Test</h3>
        <div id="smart-hustle-modal-body">
            <div class="smart-hustle-assessment">
                <style>
                .smart-hustle-assessment {
                    --primary: #0a428b;
                    --primary-dark: #5c99df;
                    --secondary: #4b2111;
                    --accent: #00b4d8;
                    --light: #f4f6f8;
                    --dark: #1a1a1a;
                    --success: #2ecc71;
                    --warning: #968875;
                    --danger: #e63946;
                    --curious: #7209b7;
                    --mover: #4361ee;
                    --hustler: #38b000;
                    font-family: 'Poppins', sans-serif;
                    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
                    color: var(--dark);
                    margin: 0;
                    padding: 0;
                    position: relative;
                }

                .smart-hustle-assessment * {
                    box-sizing: border-box;
                    transition: all 0.3s ease;
                }

                .smart-hustle-assessment .sha-container {
                    max-width: 700px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 20px;
                    box-shadow: 0 15px 35px rgba(0,0,0,0.1);
                    overflow: hidden;
                    position: relative;
                }

                .smart-hustle-assessment .corner-deco {
                    position: absolute;
                    width: 200px;
                    height: 200px;
                    border-radius: 50%;
                    opacity: 0.1;
                    z-index: 0;
                }

                .smart-hustle-assessment .deco-1 { background: var(--primary); top: -100px; right: -100px; }
                .smart-hustle-assessment .deco-2 { background: var(--secondary); bottom: -80px; left: -80px; }

                .smart-hustle-assessment .sha-header {
                    background: linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%);
                    color: white;
                    padding: 20px 30px 25px;
                    text-align: center;
                    position: relative;
                    z-index: 1;
                }

                .smart-hustle-assessment .sha-logo-container {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 15px;
                }

                .smart-hustle-assessment .sha-logo {
                    max-width: 200px;
                    height: auto;
                    filter: drop-shadow(0 2px 5px rgba(0,0,0,0.2));
                }

                .smart-hustle-assessment h1 {
                    font-family: 'Montserrat', sans-serif;
                    font-weight: 700;
                    font-size: 1.8rem;
                    margin: 0 0 10px 0;
                    text-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }

                .smart-hustle-assessment .sha-subtitle { font-size: 1rem; opacity: 0.9; max-width: 500px; margin: 0 auto; }
                .smart-hustle-assessment .sha-form-content { padding: 30px; position: relative; z-index: 1; }
                .smart-hustle-assessment .sha-form-section { margin-bottom: 30px; padding-bottom: 25px; border-bottom: 2px solid #eee; }
                .smart-hustle-assessment .sha-form-section:last-of-type { border-bottom: none; }

                .smart-hustle-assessment .sha-section-title {
                    font-family: 'Montserrat', sans-serif;
                    font-weight: 600;
                    color: var(--primary);
                    font-size: 1.4rem;
                    margin-bottom: 25px;
                    display: flex;
                    align-items: center;
                    padding-bottom: 10px;
                    border-bottom: 2px solid #f0f0f0;
                }

                .smart-hustle-assessment .sha-section-title i { margin-right: 10px; color: var(--accent); }

                .smart-hustle-assessment .sha-question { margin-bottom: 30px; padding-bottom: 25px; border-bottom: 2px solid #f0f0f0; position: relative; }
                .smart-hustle-assessment .sha-question:last-of-type { border-bottom: none; margin-bottom: 20px; }
                .smart-hustle-assessment .sha-question-label { display: block; margin: 10px 0 15px; font-weight: 600; color: #333; font-size: 1.05rem; padding-left: 10px; line-height: 1.4; }

                .smart-hustle-assessment input[type="text"],
                .smart-hustle-assessment input[type="email"] {
                    width: 100%;
                    padding: 15px;
                    border: 2px solid #e1e5eb;
                    border-radius: 12px;
                    font-size: 1rem;
                    font-family: 'Poppins', sans-serif;
                    transition: all 0.3s;
                }

                .smart-hustle-assessment input[type="text"]:focus,
                .smart-hustle-assessment input[type="email"]:focus {
                    outline: none;
                    border-color: var(--accent);
                    box-shadow: 0 0 0 3px rgba(0, 180, 216, 0.2);
                }

                .smart-hustle-assessment .sha-slider-container { margin: 5px 0 5px; padding: 0 35px; }
                .smart-hustle-assessment .sha-slider-label { display: flex; justify-content: space-between; margin-bottom: 12px; font-weight: 600; padding: 0 5px; }
                .smart-hustle-assessment .sha-slider-value { background: var(--primary); color: white; padding: 6px 14px; border-radius: 20px; font-size: 0.9rem; min-width: 40px; text-align: center; box-shadow: 0 3px 6px rgba(26, 115, 232, 0.2); }

                .smart-hustle-assessment input[type="range"] {
                    -webkit-appearance: none;
                    width: 100%;
                    height: 16px;
                    border-radius: 10px;
                    background: linear-gradient(to right, #ff6b35, #ff9f1c, #ffea00, #2ecc71, #38b000);
                    outline: none;
                    margin: 10px 0;
                    padding: 0 5px;
                }

                .smart-hustle-assessment input[type="range"]::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    background: white;
                    border: 3px solid var(--primary);
                    cursor: pointer;
                    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
                    transition: all 0.2s;
                }

                .smart-hustle-assessment input[type="range"]::-webkit-slider-thumb:hover { transform: scale(1.1); box-shadow: 0 6px 12px rgba(0,0,0,0.25); }
                .smart-hustle-assessment .sha-slider-legend { display: flex; justify-content: space-between; font-size: 0.85rem; color: #666; margin-top: 8px; padding: 0 5px; }

                .smart-hustle-assessment .sha-submit-btn {
                    display: block;
                    width: 100%;
                    padding: 18px;
                    background: linear-gradient(90deg, var(--secondary) 0%, #ff9f1c 100%);
                    color: white;
                    font-size: 1.2rem;
                    font-weight: 700;
                    border: none;
                    border-radius: 12px;
                    cursor: pointer;
                    margin: 30px 0 20px;
                    box-shadow: 0 6px 15px rgba(255, 107, 53, 0.3);
                    font-family: 'Montserrat', sans-serif;
                    letter-spacing: 0.5px;
                }

                .smart-hustle-assessment .sha-submit-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(255, 107, 53, 0.4); }
                .smart-hustle-assessment .sha-submit-btn:active { transform: translateY(1px); }
                .smart-hustle-assessment .sha-submit-btn i { margin-left: 8px; }

                .smart-hustle-assessment #result {
                    margin-top: 30px;
                    padding: 25px;
                    border-radius: 15px;
                    text-align: center;
                    display: none;
                    animation: shaFadeIn 0.8s ease;
                    background: white;
                    border: 2px solid #eee;
                }

                @keyframes shaFadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

                .smart-hustle-assessment .result-header { font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 2rem; margin-bottom: 15px; color: var(--primary); }
                .smart-hustle-assessment .score-display { font-size: 4rem; font-weight: 700; margin: 20px 0; display: inline-block; padding: 10px 25px; border-radius: 15px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4); }

                .smart-hustle-assessment .category-display { font-size: 1.8rem; font-weight: 700; margin: 20px 0; padding: 15px 25px; border-radius: 12px; display: inline-block; }
                .smart-hustle-assessment .category-curious { color: var(--curious); background-color: rgba(114, 9, 183, 0.1); border: 3px solid var(--curious); }
                .smart-hustle-assessment .category-mover { color: var(--mover); background-color: rgba(67, 97, 238, 0.1); border: 3px solid var(--mover); }
                .smart-hustle-assessment .category-hustler { color: var(--hustler); background-color: rgba(56, 176, 0, 0.1); border: 3px solid var(--hustler); }

                .smart-hustle-assessment .result-message { font-size: 1.1rem; line-height: 1.6; margin: 25px 0; padding: 20px; background: #f8f9fa; border-radius: 12px; text-align: left; }
                .smart-hustle-assessment .result-message i { color: var(--accent); margin-right: 10px; min-width: 20px; }
                .smart-hustle-assessment .result-message p { margin-bottom: 15px; }
                .smart-hustle-assessment .result-message p:last-child { margin-bottom: 0; }

                .smart-hustle-assessment .action-buttons { display: flex; gap: 15px; margin-top: 25px; }
                .smart-hustle-assessment .action-btn { flex: 1; padding: 15px; border-radius: 10px; text-decoration: none; font-weight: 600; text-align: center; transition: all 0.3s; display: flex; align-items: center; justify-content: center; gap: 8px; }
                .smart-hustle-assessment .btn-primary { background: var(--primary); color: white; }
                .smart-hustle-assessment .btn-secondary { background: var(--secondary); color: white; }
                .smart-hustle-assessment .btn-primary:hover,
                .smart-hustle-assessment .btn-secondary:hover { transform: translateY(-3px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }

                .smart-hustle-assessment .footer-note { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 0.9rem; line-height: 1.5; }
                .smart-hustle-assessment .footer-note a { color: var(--primary); text-decoration: none; font-weight: 600; }
                .smart-hustle-assessment .footer-note a:hover { text-decoration: underline; }

                .smart-hustle-assessment .sha-progress-container { margin: 30px 0; padding: 0 35px; }
                .smart-hustle-assessment .sha-progress-bar { height: 12px; background: #e9ecef; border-radius: 6px; overflow: hidden; margin-bottom: 10px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.1); }
                .smart-hustle-assessment .sha-progress-fill { height: 100%; background: linear-gradient(90deg, var(--curious), var(--mover), var(--hustler)); width: 0%; transition: width 1.5s ease; border-radius: 6px; }
                .smart-hustle-assessment .sha-progress-labels { display: flex; justify-content: space-between; font-size: 0.85rem; color: #666; font-weight: 600; }

                .smart-hustle-assessment .sha-personal-info { background: #f8f9fa; padding: 25px; border-radius: 15px; margin-bottom: 30px; border: 2px solid #e9ecef; }
                .smart-hustle-assessment .sha-info-title { font-family: 'Montserrat', sans-serif; font-weight: 600; color: var(--primary); font-size: 1.3rem; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; }
                .smart-hustle-assessment .sha-info-title i { color: var(--accent); }

                @media (max-width: 768px) {
                    .smart-hustle-assessment .sha-container { margin: 0 auto; border-radius: 15px; }
                    .smart-hustle-assessment .sha-header { padding: 15px 20px 20px; }
                    .smart-hustle-assessment .sha-logo { max-width: 150px; }
                    .smart-hustle-assessment .sha-form-content { padding: 20px; }
                    .smart-hustle-assessment .action-buttons { flex-direction: column; }
                    .smart-hustle-assessment .score-display { font-size: 3rem; }
                    .smart-hustle-assessment h1 { font-size: 1.5rem; }
                    .smart-hustle-assessment .sha-question-label { padding-left: 10px; font-size: 1rem; }
                    .smart-hustle-assessment .sha-slider-container { padding: 0 25px; }
                    .smart-hustle-assessment .sha-progress-container { padding: 0 25px; }
                    .smart-hustle-assessment .sha-personal-info { padding: 20px; }
                }

                @media (max-width: 480px) {
                    .smart-hustle-assessment .sha-question { padding-bottom: 20px; margin-bottom: 25px; }
                    .smart-hustle-assessment .sha-question-label { font-size: 0.95rem; }
                    .smart-hustle-assessment .sha-slider-value { padding: 4px 10px; font-size: 0.85rem; }
                    .smart-hustle-assessment .sha-section-title { font-size: 1.2rem; }
                    .smart-hustle-assessment .category-display { font-size: 1.5rem; padding: 12px 20px; }
                    .smart-hustle-assessment .result-header { font-size: 1.6rem; }
                }

                @keyframes shaPulse { 0% { transform: scale(1); } 50% { transform: scale(1.02); } 100% { transform: scale(1); } }
                .smart-hustle-assessment .pulse { animation: shaPulse 2s infinite; }
                </style>

                <div class="corner-deco deco-1"></div>
                <div class="corner-deco deco-2"></div>

                <div class="sha-container">
                    <div class="sha-header">
                        <!-- <div class="sha-logo-container">
                            <img src="<?php echo esc_url( get_stylesheet_directory_uri() . '/logo (3).png' ); ?>" alt="SriiConsulting Logo" class="sha-logo">
                        </div> -->
                        <h1>Smart Hustler Assessment</h1>
                        <p class="sha-subtitle">Discover Your Entrepreneurial Mindset in Just 2 Minutes!</p>
                    </div>

                    <div class="sha-form-content">
                        <div class="sha-progress-container">
                            <div class="sha-progress-bar">
                                <div class="sha-progress-fill" id="progressFill"></div>
                            </div>
                            <div class="sha-progress-labels">
                                <span>Curious Starter</span>
                                <span>Motivated Mover</span>
                                <span>Smart Hustler</span>
                            </div>
                        </div>

                        <form id="hustlerForm">
                            <div class="sha-personal-info">
                                <div class="sha-info-title">
                                    <i class="fas fa-user-circle"></i>
                                    <span>Tell Us About You</span>
                                </div>
                                <label for="firstName">Full Name *</label>
                                <input type="text" id="firstName" required placeholder="Enter your full name">

                                <label for="email">Email Address *</label>
                                <input type="email" id="email" required placeholder="you@example.com">
                            </div>

                            <div class="sha-form-section">
                                <h2 class="sha-section-title"><i class="fas fa-brain"></i> Clarity & Mindset</h2>
                                <div class="sha-question">
                                    <label class="sha-question-label" for="q1">I have ideas about what I want to create, learn, or build — whether it's a project, skill, or hustle.</label>
                                    <div class="sha-slider-container">
                                        <div class="sha-slider-label">
                                            <span>Not Really</span>
                                            <span class="sha-slider-value" id="q1Value">5</span>
                                            <span>Absolutely!</span>
                                        </div>
                                        <input type="range" id="q1" min="1" max="10" value="5">
                                        <div class="sha-slider-legend"><span>1</span><span>5</span><span>10</span></div>
                                    </div>
                                </div>

                                <div class="sha-question">
                                    <label class="sha-question-label" for="q2">I believe I can grow my skills or hustle without burning myself out or sacrificing my well-being.</label>
                                    <div class="sha-slider-container">
                                        <div class="sha-slider-label">
                                            <span>Not Really</span>
                                            <span class="sha-slider-value" id="q2Value">5</span>
                                            <span>Absolutely!</span>
                                        </div>
                                        <input type="range" id="q2" min="1" max="10" value="5">
                                        <div class="sha-slider-legend"><span>1</span><span>5</span><span>10</span></div>
                                    </div>
                                </div>

                                <div class="sha-question">
                                    <label class="sha-question-label" for="q3">I know what motivates me ("my why"), and it helps me stay focused — even when things get tough.</label>
                                    <div class="sha-slider-container">
                                        <div class="sha-slider-label">
                                            <span>Not Really</span>
                                            <span class="sha-slider-value" id="q3Value">5</span>
                                            <span>Absolutely!</span>
                                        </div>
                                        <input type="range" id="q3" min="1" max="10" value="5">
                                        <div class="sha-slider-legend"><span>1</span><span>5</span><span>10</span></div>
                                    </div>
                                </div>

                                <div class="sha-question">
                                    <label class="sha-question-label" for="q4">I trust myself to take action — even imperfect action — and learn as I go.</label>
                                    <div class="sha-slider-container">
                                        <div class="sha-slider-label">
                                            <span>Not Really</span>
                                            <span class="sha-slider-value" id="q4Value">5</span>
                                            <span>Absolutely!</span>
                                        </div>
                                        <input type="range" id="q4" min="1" max="10" value="5">
                                        <div class="sha-slider-legend"><span>1</span><span>5</span><span>10</span></div>
                                    </div>
                                </div>

                                <div class="sha-question">
                                    <label class="sha-question-label" for="q5">I feel comfortable asking for help, support, or mentorship when I need it.</label>
                                    <div class="sha-slider-container">
                                        <div class="sha-slider-label">
                                            <span>Not Really</span>
                                            <span class="sha-slider-value" id="q5Value">5</span>
                                            <span>Absolutely!</span>
                                        </div>
                                        <input type="range" id="q5" min="1" max="10" value="5">
                                        <div class="sha-slider-legend"><span>1</span><span>5</span><span>10</span></div>
                                    </div>
                                </div>
                            </div>

                            <div class="sha-form-section">
                                <h2 class="sha-section-title"><i class="fas fa-chart-line"></i> Structure & Strategy</h2>
                                <div class="sha-question">
                                    <label class="sha-question-label" for="q6">I set aside time for things that matter to me — like a project, job, skill, or hustle — and try to stick to it.</label>
                                    <div class="sha-slider-container">
                                        <div class="sha-slider-label">
                                            <span>Not Really</span>
                                            <span class="sha-slider-value" id="q6Value">5</span>
                                            <span>Absolutely!</span>
                                        </div>
                                        <input type="range" id="q6" min="1" max="10" value="5">
                                        <div class="sha-slider-legend"><span>1</span><span>5</span><span>10</span></div>
                                    </div>
                                </div>

                                <div class="sha-question">
                                    <label class="sha-question-label" for="q7">I can explain my idea or what I'm working on in a clear, simple way.</label>
                                    <div class="sha-slider-container">
                                        <div class="sha-slider-label">
                                            <span>Not Really</span>
                                            <span class="sha-slider-value" id="q7Value">5</span>
                                            <span>Absolutely!</span>
                                        </div>
                                        <input type="range" id="q7" min="1" max="10" value="5">
                                        <div class="sha-slider-legend"><span>1</span><span>5</span><span>10</span></div>
                                    </div>
                                </div>

                                <div class="sha-question">
                                    <label class="sha-question-label" for="q8">I check in on my progress — using goals, lists, or simple tracking — so I know how I'm doing.</label>
                                    <div class="sha-slider-container">
                                        <div class="sha-slider-label">
                                            <span>Not Really</span>
                                            <span class="sha-slider-value" id="q8Value">5</span>
                                            <span>Absolutely!</span>
                                        </div>
                                        <input type="range" id="q8" min="1" max="10" value="5">
                                        <div class="sha-slider-legend"><span>1</span><span>5</span><span>10</span></div>
                                    </div>
                                </div>

                                <div class="sha-question">
                                    <label class="sha-question-label" for="q9">I use basic tools or routines (like a notes app, planner, or simple systems) to stay organized.</label>
                                    <div class="sha-slider-container">
                                        <div class="sha-slider-label">
                                            <span>Not Really</span>
                                            <span class="sha-slider-value" id="q9Value">5</span>
                                            <span>Absolutely!</span>
                                        </div>
                                        <input type="range" id="q9" min="1" max="10" value="5">
                                        <div class="sha-slider-legend"><span>1</span><span>5</span><span>10</span></div>
                                    </div>
                                </div>

                                <div class="sha-question">
                                    <label class="sha-question-label" for="q10">I know which actions help me move forward — and I try to take those steps each week, even if they're small.</label>
                                    <div class="sha-slider-container">
                                        <div class="sha-slider-label">
                                            <span>Not Really</span>
                                            <span class="sha-slider-value" id="q10Value">5</span>
                                            <span>Absolutely!</span>
                                        </div>
                                        <input type="range" id="q10" min="1" max="10" value="5">
                                        <div class="sha-slider-legend"><span>1</span><span>5</span><span>10</span></div>
                                    </div>
                                </div>
                            </div>

                            <div class="sha-form-section">
                                <h2 class="sha-section-title"><i class="fas fa-lightbulb"></i> Openness & Opportunity</h2>
                                <div class="sha-question">
                                    <label class="sha-question-label" for="q11">I'm open to exploring new opportunities — like learning a skill, starting a project, or trying out a hustle.</label>
                                    <div class="sha-slider-container">
                                        <div class="sha-slider-label">
                                            <span>Not Really</span>
                                            <span class="sha-slider-value" id="q11Value">5</span>
                                            <span>Absolutely!</span>
                                        </div>
                                        <input type="range" id="q11" min="1" max="10" value="5">
                                        <div class="sha-slider-legend"><span>1</span><span>5</span><span>10</span></div>
                                    </div>
                                </div>
                            </div>

                            <button type="submit" class="sha-submit-btn pulse">Get My Smart Hustler Score <i class="fas fa-arrow-right"></i></button>
                        </form>

                        <div id="result">
                            <div class="result-header">🎉 Your Results Are In!</div>
                            <div id="scoreDisplay" class="score-display">0</div>
                            <div id="categoryDisplay" class="category-display"></div>

                            <div class="result-message">
                                <p><i class="fas fa-envelope"></i> <strong>We'll email you resources, coaching opportunities, and micro-grant info soon!</strong></p>
                                <p><i class="fas fa-lightbulb"></i> Based on your score, we'll send personalized tips to help you level up your hustle!</p>
                            </div>

                            <div class="action-buttons" id="actionButtonsContainer">
                                <!-- Buttons will be dynamically populated based on score -->
                            </div>

                            <div class="footer-note">
                                <strong>Youth Innovation • Entrepreneurship • Empowerment</strong><br>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <script>
            // WordPress home URL for dynamic links
            const homeUrl = '<?php echo esc_js(home_url('/')); ?>';
            (function() {
                const sliders = [];
                for (let i = 1; i <= 11; i++) {
                    const slider = document.getElementById(`q${i}`);
                    const valueDisplay = document.getElementById(`q${i}Value`);
                    if (!slider || !valueDisplay) continue;
                    sliders.push(slider);
                    valueDisplay.textContent = slider.value;
                    valueDisplay.style.background = getScoreColor(slider.value);
                    slider.addEventListener('input', function() {
                        valueDisplay.textContent = this.value;
                        valueDisplay.style.background = getScoreColor(this.value);
                        updateProgressBar();
                    });
                }

                function getScoreColor(value) {
                    const num = parseInt(value, 10);
                    if (num <= 3) return '#FF6B35';
                    if (num <= 6) return '#FF9F1C';
                    return '#2ECC71';
                }

                function updateProgressBar() {
                    let total = 0;
                    sliders.forEach((slider) => { total += parseInt(slider.value, 10); });
                    const percentage = (total / 110) * 100;
                    const progressFill = document.getElementById('progressFill');
                    if (progressFill) {
                        progressFill.style.width = `${percentage}%`;
                        if (total <= 54) {
                            progressFill.style.background = 'linear-gradient(90deg, var(--curious), #9d4edd)';
                        } else if (total <= 93) {
                            progressFill.style.background = 'linear-gradient(90deg, var(--mover), #4895ef)';
                        } else {
                            progressFill.style.background = 'linear-gradient(90deg, var(--hustler), #70e000)';
                        }
                    }
                }

                updateProgressBar();

                const form = document.getElementById('hustlerForm');
                form && form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const firstName = document.getElementById('firstName').value.trim();
                    const email = document.getElementById('email').value.trim();
                    if (!firstName || !email) { alert('Please enter your first name and email address.'); return; }
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(email)) { alert('Please enter a valid email address.'); return; }

                    let total = 0;
                    for (let i = 1; i <= 11; i++) { total += parseInt(document.getElementById(`q${i}`).value, 10); }

                    let category = '';
                    let categoryClass = '';
                    if (total <= 54) { category = 'Curious Starter'; categoryClass = 'category-curious'; }
                    else if (total <= 93) { category = 'Motivated Mover'; categoryClass = 'category-mover'; }
                    else { category = 'Smart Hustler'; categoryClass = 'category-hustler'; }

                    this.style.display = 'none';
                    document.getElementById('result').scrollIntoView({ behavior: 'smooth' });

                    const scoreDisplay = document.getElementById('scoreDisplay');
                    let currentScore = 0;
                    const increment = total / 50;
                    const scoreInterval = setInterval(() => {
                        currentScore += increment;
                        if (currentScore >= total) {
                            currentScore = total;
                            clearInterval(scoreInterval);
                            setTimeout(() => { document.getElementById('result').style.display = 'block'; }, 100);
                        }
                        scoreDisplay.textContent = Math.round(currentScore);
                    }, 30);

                    const categoryDisplay = document.getElementById('categoryDisplay');
                    categoryDisplay.textContent = category;
                    categoryDisplay.className = `category-display ${categoryClass}`;

                    // Populate action buttons based on category
                    const actionContainer = document.getElementById('actionButtonsContainer');
                    let buttonsHTML = '';

                    if (total <= 54) {
                        // Curious Starter: Accelerator + Knowledge Hub
                        buttonsHTML = `
                            <a href="${homeUrl}landing" class="action-btn btn-primary"><i class="fas fa-rocket"></i> Take Accelerator Course</a>
                            <a href="${homeUrl}knowledge-hub" class="action-btn btn-secondary"><i class="fas fa-book"></i> Visit Knowledge Hub</a>
                        `;
                    } else if (total <= 93) {
                        // Motivated Mover: Accelerator + Knowledge Hub
                        buttonsHTML = `
                            <a href="${homeUrl}landing" class="action-btn btn-primary"><i class="fas fa-rocket"></i> Take Accelerator Course</a>
                            <a href="${homeUrl}knowledge-hub" class="action-btn btn-secondary"><i class="fas fa-book"></i> Visit Knowledge Hub</a>
                        `;
                    } else {
                        // Smart Hustler: All options including booking
                        buttonsHTML = `
                            <a href="${homeUrl}landing" class="action-btn btn-primary"><i class="fas fa-rocket"></i> Take Accelerator Course</a>
                            <a href="${homeUrl}knowledge-hub" class="action-btn btn-secondary"><i class="fas fa-book"></i> Visit Knowledge Hub</a>
                            <a href="${homeUrl}booking" class="action-btn btn-primary" style="background: var(--success);"><i class="fas fa-calendar-check"></i> Book Consultation</a>
                        `;
                    }

                    actionContainer.innerHTML = buttonsHTML;

                    sendToGoogleSheets(firstName, email, total, category);
                });

                function sendToGoogleSheets(firstName, email, score, category) {
                    const formData = {
                        firstName,
                        email,
                        score,
                        category,
                        timestamp: new Date().toISOString(),
                        source: 'Brothers_Code_Expo',
                        q1: document.getElementById('q1').value,
                        q2: document.getElementById('q2').value,
                        q3: document.getElementById('q3').value,
                        q4: document.getElementById('q4').value,
                        q5: document.getElementById('q5').value,
                        q6: document.getElementById('q6').value,
                        q7: document.getElementById('q7').value,
                        q8: document.getElementById('q8').value,
                        q9: document.getElementById('q9').value,
                        q10: document.getElementById('q10').value,
                        q11: document.getElementById('q11').value
                    };

                    const scriptURL = 'https://smart-hustler-2.onrender.com/api/submit';
                    const urlParams = new URLSearchParams();
                    Object.keys(formData).forEach((key) => urlParams.append(key, formData[key]));

                    fetch(scriptURL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: urlParams.toString()
                    })
                        .then((response) => response.text())
                        .then((text) => {
                            try {
                                const data = JSON.parse(text);
                                if (!data.success) {
                                    sendViaGet(formData);
                                } else {
                                    localStorage.setItem('lastSubmission', JSON.stringify({ ...formData, saved: true, time: new Date().toISOString() }));
                                }
                            } catch (e) {
                                localStorage.setItem('lastSubmission', JSON.stringify({ ...formData, saved: true, time: new Date().toISOString() }));
                            }
                        })
                        .catch(() => sendViaGet(formData));

                    localStorage.setItem('formBackup_' + Date.now(), JSON.stringify(formData));
                }

                function sendViaGet(formData) {
                    const scriptURL = 'https://smart-hustler-2.onrender.com/api/submit';
                    const params = new URLSearchParams();
                    Object.keys(formData).forEach((key) => params.append(key, formData[key]));
                    const getURL = `${scriptURL}?${params.toString()}`;

                    fetch(getURL)
                        .then((response) => response.text())
                        .then(() => {
                            formData.savedViaGet = true;
                            formData.getMethodTime = new Date().toISOString();
                            localStorage.setItem('getMethodSubmission', JSON.stringify(formData));
                        })
                        .catch(() => {
                            const img = new Image();
                            img.src = getURL;
                            img.style.display = 'none';
                            document.body.appendChild(img);
                            formData.savedViaImage = true;
                            formData.imageMethodTime = new Date().toISOString();
                            localStorage.setItem('imageMethodSubmission', JSON.stringify(formData));
                        });
                }

                const shareBtn = document.getElementById('shareBtn');
                shareBtn && shareBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    const score = document.getElementById('scoreDisplay').textContent;
                    const category = document.getElementById('categoryDisplay').textContent;
                    const firstName = document.getElementById('firstName').value || 'Friend';
                    const shareText = `🎯 ${firstName} just took the Smart Hustle Assessment! Scored ${score}/110 - I'm a ${category}! Take the 2-minute quiz to discover your entrepreneurial mindset! #SmartHustle #SriiConsulting #BrothersCodePhilly`;
                    const shareUrl = window.location.href;

                    if (navigator.share) {
                        navigator.share({ title: 'My Smart Hustler Score', text: shareText, url: shareUrl }).catch(() => fallbackShare(shareText, shareUrl));
                    } else {
                        fallbackShare(shareText, shareUrl);
                    }
                });

                function fallbackShare(text, url) {
                    const fullText = `${text} ${url}`;
                    navigator.clipboard.writeText(fullText)
                        .then(() => alert('✅ Results copied to clipboard! Paste and share with your friends!'))
                        .catch(() => {
                            const shareInput = document.createElement('input');
                            shareInput.value = fullText;
                            document.body.appendChild(shareInput);
                            shareInput.select();
                            shareInput.setSelectionRange(0, 99999);
                            try {
                                document.execCommand('copy');
                                alert('✅ Results copied to clipboard!');
                            } catch (e) {
                                prompt('📋 Copy this text to share:', fullText);
                            }
                            document.body.removeChild(shareInput);
                        });
                }

                window.addEventListener('load', function() {
                    const oneWeekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
                    const keysToRemove = [];
                    for (let i = 0; i < localStorage.length; i++) {
                        const key = localStorage.key(i);
                        if (key && key.startsWith('formBackup_')) {
                            const timestamp = parseInt(key.split('_')[1], 10);
                            if (timestamp && timestamp < oneWeekAgo) {
                                keysToRemove.push(key);
                            }
                        }
                    }
                    keysToRemove.forEach((key) => localStorage.removeItem(key));
                });
            })();
            </script>
        </div>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('smart-hustle-modal');
    const closeBtn = document.getElementById('close-smart-hustle');
    const openButtons = document.querySelectorAll('.open-smart-hustle');

    if (!modal || !closeBtn) {
        return;
    }

    function openModal(e) {
        if (e) {
            e.preventDefault();
        }
        modal.style.display = 'flex';
        document.body.classList.add('no-scroll');
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.classList.remove('no-scroll');
    }

    openButtons.forEach(function(btn) {
        btn.addEventListener('click', openModal);
    });
    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    });
});
</script>





<!-- Mission Section -->
<section class="mission-section" style="padding: 2.5rem 0; background: #ffffff;">
    <div class="container" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 3rem; align-items: center;">
        <div class="mission-image" style="text-align:center;">
            <div style="border-radius: 16px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.12); display: inline-block; max-width: 640px;">
                <img src="<?php echo esc_url( get_stylesheet_directory_uri() . '/images/sams.jpg' ); ?>" alt="SriiConsulting mission" width="640" height="480" loading="lazy" decoding="async" style="display:block; width:100%; height:auto;">
            </div>
        </div>
        <div class="mission-copy" style="max-width: 640px;">
            <h2 style="font-size: 2.4rem; font-weight: 800; line-height: 1.2; margin-bottom: 1rem; color: #111827;"> <span style="font-size: 1.9rem;">Where Purpose Meets Smart Hustle</span></h2>
            <p style="color: #374151; line-height: 1.25; margin-bottom: 1rem;">
                You’ve got vision. Maybe it’s a side hustle, a small business, or an idea that won’t leave you alone. You want to build something real? That’s where we come in.<br>
                <br>SriiiConsulting exists to help entrepreneurs like you turn passion into purpose-driven ventures. With the right strategy, tools, and support, we help you work smarter, not harder, and build a business that fits your life.
            </p>
            <p style="font-size: 1.3rem; font-weight: 800; line-height: 1.4; margin-bottom: 0.75rem; color: #111827; letter-spacing: 0.02em;">
                A Coach Who’s Walked the Walk
            </p>
            <p style="color: #374151; line-height: 1.65; margin-bottom: 1.25rem;">
                Coach Reed (Samuel Reed, III) started hustling early, from selling newspapers in Philly to launching a tech training company in Botswana after earning his MBA and serving in the U.S. Peace Corps. Back home, he merged his experience as an entrepreneur and educator to launch SriiiConsulting, a mission-driven practice helping others build smarter, with clarity and purpose.
            </p>
            <p style="font-size: 1.3rem; font-weight: 800; line-height: 1.2; margin-bottom: 1rem; color: #111827;">
                Why We Exist
            </p>
            <p style="color: #374151; line-height: 1.5; margin-bottom: 1.25rem;">
                Because you don’t need more hustle. You need focus, feedback, and a framework. You need someone in your corner. That’s what we’re here for.<br>
                This isn’t just coaching, it’s a movement to grow what matters and create space for generational wealth, joy, and freedom.
            </p>
            <!-- <div style="margin-top: 1.5rem; color: #111827; font-weight: 700;">Ready to start building smarter?<br>Take the Smarter Hustler Assessment
            </div> -->
            <!-- <div style="color: #6b7280;">Teacherpreneur &amp; Airbnb Superhost Ambassador</div> -->
        </div>
    </div>
</section>

<!-- Services Section (cards) -->
<section class="services-cards" style="padding: 4.5rem 0; background: linear-gradient(180deg, #f7f8fb 0%, #f1f4f9 100%);">
    <div class="container">
        <h2 style="text-align: center; font-size: 2.4rem; font-weight: 800; margin-bottom: 3rem; color: #111827;">Our Services</h2>

        <div class="services-grid" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; margin-bottom: 2.5rem;">
            <div class="services-card" style="background:#fff; border-radius:14px; padding:1.6rem; box-shadow:0 12px 30px rgba(0,0,0,0.06); border:1px solid #e5e7eb;">
                <div style="font-size:1.6rem; margin-bottom:1rem; color:#4c82ff;"></div>
                <h3 style="font-size:1.3rem; margin-bottom:0.6rem; color:#111827;">Business Coaching</h3>
                <p style="color:#4b5563; line-height:1.6; margin-bottom:1.2rem;">Personalized 1-on-1 guidance to refine your vision, overcome obstacles, and achieve your business goals.</p>
                <a href="<?php echo esc_url(home_url('/service#coaching')); ?>" class="services-link">Learn More <span>→</span></a>
            </div>

            <div class="services-card" style="background:#fff; border-radius:14px; padding:1.6rem; box-shadow:0 12px 30px rgba(0,0,0,0.06); border:1px solid #e5e7eb;">
                <div style="font-size:1.6rem; margin-bottom:1rem; color:#4c82ff;"></div>
                <h3 style="font-size:1.3rem; margin-bottom:0.6rem; color:#111827;">AirBnb Coaching</h3>
                <p style="color:#4b5563; line-height:1.6; margin-bottom:1.2rem;"><span style=" font-size:0.9rem;">Leverage your space. Build your brand.
                </span><br>As an Airbnb Superhost & Host Ambassador, we help new hosts launch and grow profitable rentals.
</p>
                <a href="<?php echo esc_url(home_url('/service#consulting')); ?>" class="services-link">Learn More <span>→</span></a>
            </div>

            <div class="services-card" style="background:#fff; border-radius:14px; padding:1.6rem; box-shadow:0 12px 30px rgba(0,0,0,0.06); border:1px solid #e5e7eb;">
                <div style="font-size:1.6rem; margin-bottom:1rem; color:#4c82ff;"></div>
                <h3 style="font-size:1.3rem; margin-bottom:0.6rem; color:#111827;">Training Programs</h3>
                <p style="color:#4b5563; line-height:1.6; margin-bottom:1.2rem;">Partner with us to deliver business and soft skills workshops that equip emerging entrepreneurs and young professionals with the tools to lead, launch, and grow.
</p>
                <a href="<?php echo esc_url(home_url('/knowledge-hub')); ?>" class="services-link">Learn More <span>→</span></a>
            </div>
        </div>

        <div style="margin: 1.5rem 0 1rem;">
            <div style="display: inline-block; padding: 0.45rem 0.9rem; border: 1px solid #d1d5db; border-radius: 10px; font-weight: 700; color: #1f2937; background:#fff;">Community Programs</div>
        </div>

        <div class="services-grid" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem;">
            <div class="services-card" style="background:#fff; border-radius:14px; padding:1.6rem; box-shadow:0 12px 30px rgba(0,0,0,0.06); border:1px solid #e5e7eb;">
                <div style="font-size:1.6rem; margin-bottom:1rem; color:#4c82ff;"></div>
                <h3 style="font-size:1.3rem; margin-bottom:0.6rem; color:#111827;">Side Hustle Accelerator</h3>
                <p style="color:#4b5563; line-height:1.6; margin-bottom:1.2rem;">Intensive program to launch and scale your side business into a sustainable venture.</p>
                <a href="<?php echo esc_url(home_url('/landing')); ?>" class="services-link">Learn More <span>→</span></a>
            </div>

            <div class="services-card" style="background:#fff; border-radius:14px; padding:1.6rem; box-shadow:0 12px 30px rgba(0,0,0,0.06); border:1px solid #e5e7eb;">
                <div style="font-size:1.6rem; margin-bottom:1rem; color:#4c82ff;"></div>
                <h3 style="font-size:1.3rem; margin-bottom:0.6rem; color:#111827;">Micro-grants</h3>
                <p style="color:#4b5563; line-height:1.6; margin-bottom:1.2rem;">Seed funding for young entrepreneurs building purpose-driven side hustles, aligned with our mission of economic equity and impact</p>
                <a href="<?php echo esc_url(home_url('/knowledge-hub#micro-grants')); ?>" class="services-link">Learn More <span>→</span></a>
            </div>

            <div class="services-card" style="background:#fff; border-radius:14px; padding:1.6rem; box-shadow:0 12px 30px rgba(0,0,0,0.06); border:1px solid #e5e7eb;">
                <div style="font-size:1.6rem; margin-bottom:1rem; color:#4c82ff;"></div>
                <h3 style="font-size:1.3rem; margin-bottom:0.6rem; color:#111827;">Crowdfunding</h3>
                <p style="color:#4b5563; line-height:1.6; margin-bottom:1.2rem;">We use crowdfunding, grants, and partner collaborations to offer free or low-cost programs that help youth launch and grow their ventures sustainably.</p>
                <a href="<?php echo esc_url(home_url('/knowledge-hub#crowdfunding')); ?>" class="services-link">Learn More <span>→</span></a>
            </div>
        </div>
    </div>
</section>

      


<!-- Testimonials Section -->
<section class="testimonials-section" style="padding: 5rem 0; background: var(--bg-light);">
    <div class="container">
        <div class="section-header">
            <h2>Hear From Our Successful Entrepreneurs</h2>
            <p>Real results from real businesses</p>
        </div>
        
        <div class="testimonials-slider" style="position: relative; margin-top: 3rem;">
            <div class="testimonials-track">
                <div class="testimonial-card testimonial-slide" data-index="0" style="background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.07); display: flex; flex-direction: column; align-items: center; text-align: center;">
                    <div style="display: flex; justify-content: center; margin-bottom: 1.5rem;">
                        <img src="/assets/images/Ashley-Lamb-Sinclair.jpg" alt="Ashley Lamb-Sinclair" width="80" height="80" loading="lazy" decoding="async" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary-color);">
                    </div>
                    <div style="color: var(--secondary-color); font-size: 2rem; margin-bottom: 1rem;">★★★★★</div>
                    <p style="font-style: italic; margin-bottom: 1.5rem;">"Sam Reed is an experienced, talented educator and entrepreneur. His insight, advice, intelligence, and unequivocal support will be essential to any organization or individual seeking a tireless influencer, thought leader, and advisor. His work speaks for himself and without him, I, nor my business, would be where it is. Hire him before someone else does first."</p>
                    <h4 style="margin-bottom: 0.25rem;">Ashley Lamb-Sinclair</h4>
                    <p style="color: var(--text-light); font-size: 0.875rem;">CEO, Lost Jewels LLC</p>
                </div>
                <div class="testimonial-card testimonial-slide" data-index="1" style="background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.07); display: none; flex-direction: column; align-items: center; text-align: center;">
                    <div style="display: flex; justify-content: center; margin-bottom: 1.5rem;">
                        <img src="/assets/images/kirk-head-shot.jpg" alt="Kirk Lorick" width="80" height="80" loading="lazy" decoding="async" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary-color);">
                    </div>
                    <div style="color: var(--secondary-color); font-size: 2rem; margin-bottom: 1rem;">★★★★★</div>
                    <p style="font-style: italic; margin-bottom: 1.5rem;">"Sam Reed has been an instrumental and resourceful advisor for my real estate and home health care business. He was also a go-to coach when I returned to college as a mature adult. His academic advice and personal financial education got me on the right path toward securing my retirement future. You will not go wrong if you work with him."</p>
                    <h4 style="margin-bottom: 0.25rem;">Kirk Lorick</h4>
                    <p style="color: var(--text-light); font-size: 0.875rem;">CEO, K G L Properties & Home Care</p>
                </div>
                <div class="testimonial-card testimonial-slide" data-index="2" style="background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.07); display: none; flex-direction: column; align-items: center; text-align: center;">
                    <div style="display: flex; justify-content: center; margin-bottom: 1.5rem;">
                        <img src="/assets/images/carla-cpa.jpg" alt="Carla Whittingham" width="80" height="80" loading="lazy" decoding="async" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary-color);">
                    </div>
                    <div style="color: var(--secondary-color); font-size: 2rem; margin-bottom: 1rem;">★★★★★</div>
                    <p style="font-style: italic; margin-bottom: 1.5rem;">"Reed's ability to captivate, engage and bring focus to your ideas, makes him an exceptional educator and coach. He's eager to share his knowledge; which makes him an asset to any organization or individual. If you are thinking of starting a business, need assistance with growing your business, or need help with grant writing; look no further than Sam Reed."</p>
                    <h4 style="margin-bottom: 0.25rem;">Carla Whittingham</h4>
                    <p style="color: var(--text-light); font-size: 0.875rem;">Founder, Whittingham Wealth & Associate</p>
                </div>
                <div class="testimonial-card testimonial-slide" data-index="3" style="background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.07); display: none; flex-direction: column; align-items: center; text-align: center;">
                    <div style="display: flex; justify-content: center; margin-bottom: 1.5rem;">
                        <img src="/assets/images/dazree.jpg" alt="Desiree Fernandez" width="80" height="80" loading="lazy" decoding="async" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary-color);">
                    </div>
                    <div style="color: var(--secondary-color); font-size: 2rem; margin-bottom: 1rem;">★★★★★</div>
                    <p style="font-style: italic; margin-bottom: 1.5rem;">"Everything in the course was straightforward. I recommend anyone to contact Sriiiconsulting."</p>
                    <h4 style="margin-bottom: 0.25rem;">Desiree Fernandez</h4>
                    <p style="color: var(--text-light); font-size: 0.875rem;">CEO & Designer, Tr3s Leches Street Wear Brand</p>
                </div>
                <div class="testimonial-card testimonial-slide" data-index="4" style="background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.07); display: none; flex-direction: column; align-items: center; text-align: center;">
                    <div style="display: flex; justify-content: center; margin-bottom: 1.5rem;">
                        <img src="/assets/images/delilah.jpg" alt="Delilah Herbin" width="80" height="80" loading="lazy" decoding="async" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary-color);">
                    </div>
                    <div style="color: var(--secondary-color); font-size: 2rem; margin-bottom: 1rem;">★★★★★</div>
                    <p style="font-style: italic; margin-bottom: 1.5rem;">"Excellent course, Reed provides all the information needed to start your own business and he breaks it down with examples while explaining each step in detail. He makes sure everyone has a clear understanding of the material before he moves on to the next portion of the training. He is an excellent instructor who truly cares about helping people. Please keep this course up and running to help guide future entrepreneurs on their journey to being their own boss."</p>
                    <h4 style="margin-bottom: 0.25rem;">Delilah Herbin</h4>
                    <p style="color: var(--text-light); font-size: 0.875rem;">CEO - D3 Mobile Notary</p>
                </div>
            </div>

            <div class="testimonial-controls" style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem;">
                <button type="button" class="testimonial-prev" aria-label="Previous testimonial" style="background: white; border: 1px solid #e5e7eb; border-radius: 50%; width: 44px; height: 44px; display: grid; place-items: center; box-shadow: 0 4px 10px rgba(0,0,0,0.08); cursor: pointer;">‹</button>
                <div class="testimonial-dots" style="display: flex; gap: 0.6rem; justify-content: center; flex: 1;"></div>
                <button type="button" class="testimonial-next" aria-label="Next testimonial" style="background: white; border: 1px solid #e5e7eb; border-radius: 50%; width: 44px; height: 44px; display: grid; place-items: center; box-shadow: 0 4px 10px rgba(0,0,0,0.08); cursor: pointer;">›</button>
            </div>
        </div>
    </div>

    <style>
        .testimonials-track { min-height: 470px; }
        .testimonial-dots button.active { background: #4c82ff; transform: scale(1.1); }
        .testimonial-dots button { background: #d1d5db; width: 10px; height: 10px; border-radius: 50%; border: none; padding: 0; cursor: pointer; transition: transform 0.2s ease, background 0.2s ease; }
        @media (min-width: 768px) {
            .testimonial-card { min-height: 320px; }
        }
        @media (max-width: 767px) {
            .testimonials-track { min-height: 620px; }
        }
    </style>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
            if (!slides.length) return;

            const dotsContainer = document.querySelector('.testimonial-dots');
            const prevBtn = document.querySelector('.testimonial-prev');
            const nextBtn = document.querySelector('.testimonial-next');
            let activeIndex = 0;
            let autoplayId = null;

            // Build dots
            slides.forEach((_, idx) => {
                const dot = document.createElement('button');
                dot.setAttribute('type', 'button');
                dot.setAttribute('aria-label', 'Go to testimonial ' + (idx + 1));
                dot.addEventListener('click', () => showSlide(idx, true));
                dotsContainer.appendChild(dot);
            });
            const dots = Array.from(dotsContainer.querySelectorAll('button'));

            function showSlide(index, pauseAutoplay = false) {
                activeIndex = (index + slides.length) % slides.length;
                slides.forEach((slide, idx) => {
                    slide.style.display = idx === activeIndex ? 'block' : 'none';
                });
                dots.forEach((dot, idx) => {
                    dot.classList.toggle('active', idx === activeIndex);
                });
                if (pauseAutoplay) restartAutoplay();
            }

            function nextSlide() { showSlide(activeIndex + 1); }
            function prevSlide() { showSlide(activeIndex - 1); }

            function restartAutoplay() {
                if (autoplayId) clearInterval(autoplayId);
            }

            prevBtn.addEventListener('click', () => showSlide(activeIndex - 1, true));
            nextBtn.addEventListener('click', () => showSlide(activeIndex + 1, true));

            // Init
            showSlide(0);
            restartAutoplay();
        });
    </script>
</section>

<!-- Newsletter Section (Home only) -->
<section id="newsletter" style="padding: 4rem 0; background: #ffffff;">
    <div class="container" style="max-width: 1100px; margin: 0 auto; text-align: center;">
        <div style="background:silver; border-radius:16px; padding:3.5rem 2rem; box-shadow:0 8px 30px rgba(0,0,0,0.05);">
            <h2 style="font-size:2.4rem; font-weight:800; color:#4a7bff; margin:0 0 1rem;">Ready to Ignite Your Entrepreneurial Journey?</h2>
            <p style="font-size:1.05rem; color:#5a6cae; margin:0 0 2rem;">Join our newsletter for exclusive insights, upcoming workshop announcements, and success stories.</p>
            <form class="newsletter-form" id="home-newsletter" style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">
                <input type="email" name="email" placeholder="Enter your email address" required 
                    style="padding:0.85rem 1rem; min-width:260px; border:1px solid #d5ddff; border-radius:8px; font-size:0.95rem; box-shadow:0 6px 14px rgba(0,0,0,0.04);">
                <button type="submit" style="padding:0.9rem 1.25rem; background:#4a7bff; color:white; border:none; border-radius:8px; font-weight:700; font-size:0.95rem; box-shadow:0 8px 18px rgba(74,123,255,0.25); cursor:pointer;">Subscribe Now</button>
            </form>
        </div>
    </div>
</section>

<!-- Events Slider Section -->
<section class="events-slider" style="padding: 4.5rem 0; background: #ffffff;">

    <style>
        @media (max-width: 768px) {
            .events-slider {
                padding: 2.5rem 0 !important;
            }
            .events-slider .container {
                padding: 0 1rem !important;
            }
            .events-slider h2 {
                font-size: 1.8rem !important;
            }
            .impact-card {
                min-width: 100% !important;
                padding: 1.2rem !important;
            }
            .impact-card h3 {
                font-size: 1.1rem !important;
            }
            #impact-prev,
            #impact-next {
                width: 36px !important;
                height: 36px !important;
                font-size: 1rem !important;
            }
        }
    </style>
    <div class="container" style="max-width:1200px; margin:0 auto; padding:0 20px; position:relative;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:1.5rem; flex-wrap: wrap; gap: 1rem;">
            <h2 style="font-size:2.4rem; font-weight:900; color:#1a237e; margin:0; letter-spacing:-1px; text-shadow:0 2px 12px rgba(26,35,126,0.07);">Impact in Action</h2>
            <div style="display:flex; gap:0.5rem;">
                <button id="impact-prev" aria-label="Previous" style="width:42px; height:42px; border-radius:50%; border:1px solid #d1d5db; background:#fff; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">←</button>
                <button id="impact-next" aria-label="Next" style="width:42px; height:42px; border-radius:50%; border:1px solid #d1d5db; background:#fff; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">→</button>
            </div>
        </div>
        <div style="margin-bottom:1.2rem; color:#374151; font-size:1.1rem; font-weight:600; text-align:center; max-width:700px; margin-left:auto; margin-right:auto;">Rooted in community. Scaling with clarity.<br>From West Philly to Botswana to the boardrooms of NYC, SriiiConsulting is building smarter systems, investing in people-powered change, and showing up where it matters.</div>
        <div style="overflow:hidden;">
            <div id="impact-track" style="display:flex; transition:transform 0.4s cubic-bezier(.77,0,.18,1); gap:1.5rem;">
                <!-- Local Leadership Slide -->
                <div class="impact-theme-slide" style="min-width:100%; display:flex; flex-direction:column; align-items:center;">
                    <h3 style="font-size:1.5rem; font-weight:800; color:#1a237e; margin-bottom:1.2rem; letter-spacing:-0.5px;">Local Leadership <span style='color:#3949ab;font-weight:400;font-size:1rem;'>| Powered by Philly</span></h3>
                    <div class="impact-theme-cards" style="display:flex; flex-wrap:wrap; gap:1.5rem; justify-content:center;">
                        <div class="impact-card" style="background:linear-gradient(135deg,#f8fafc 0%,#e3e9f7 100%); border:1px solid #e0e7ff; border-radius:18px; padding:1.5rem 1.2rem; min-width:270px; max-width:340px; box-shadow:0 8px 32px rgba(26,35,126,0.08);">
                            <strong style="color:#1a237e; font-size:1.08rem;">Illuminate the Arts Grant (3x Recipient)</strong>
                            <div style="color:#374151; margin-top:0.6rem;">Awarded for creative enterprise leadership and mentoring youth and founders through storytelling, coaching, and civic-centered business development.</div>
                            <a href="https://app.smore.com/n/g7j1p-we-did-it-again" target="_blank" rel="noopener noreferrer" style="color:#2563eb; font-weight:700; margin-top:0.8rem; display:inline-block; text-decoration:none;">Read more →</a>
                        </div>
                        <div class="impact-card" style="background:linear-gradient(135deg,#f8fafc 0%,#e3e9f7 100%); border:1px solid #e0e7ff; border-radius:18px; padding:1.5rem 1.2rem; min-width:270px; max-width:340px; box-shadow:0 8px 32px rgba(26,35,126,0.08);">
                            <strong style="color:#1a237e; font-size:1.08rem;">Philly Airbnb Host Brunch Meetup</strong>
                            <div style="color:#374151; margin-top:0.6rem;">Hosted a community event uniting local hosts to reflect, strategize, and prepare for Philly’s global spotlight in 2026.</div>
                            <a href="https://app.smore.com/n/vuybw-you-re-invited" target="_blank" rel="noopener noreferrer" style="color:#2563eb; font-weight:700; margin-top:0.8rem; display:inline-block; text-decoration:none;">Read more →</a>
                        </div>
                        <div class="impact-card" style="background:linear-gradient(135deg,#f8fafc 0%,#e3e9f7 100%); border:1px solid #e0e7ff; border-radius:18px; padding:1.5rem 1.2rem; min-width:270px; max-width:340px; box-shadow:0 8px 32px rgba(26,35,126,0.08);">
                            <strong style="color:#1a237e; font-size:1.08rem;">#PhillysGotHustle Campaign</strong>
                            <div style="color:#374151; margin-top:0.6rem;">Uplifting small businesses and side hustlers driving change one story, one block, one bold move at a time.</div>
                            <a href="https://app.smore.com/n/twp1k-botsgothustle-campaign-results" target="_blank" rel="noopener noreferrer" style="color:#2563eb; font-weight:700; margin-top:0.8rem; display:inline-block; text-decoration:none;">Read more →</a>
                        </div>
                    </div>
                </div>
                <!-- National Impact Slide -->
                <div class="impact-theme-slide" style="min-width:100%; display:none; flex-direction:column; align-items:center;">
                    <h3 style="font-size:1.5rem; font-weight:800; color:#1a237e; margin-bottom:1.2rem; letter-spacing:-0.5px;">National Impact <span style='color:#3949ab;font-weight:400;font-size:1rem;'>| Building with Partners</span></h3>
                    <div class="impact-theme-cards" style="display:flex; flex-wrap:wrap; gap:1.5rem; justify-content:center;">
                        <div class="impact-card" style="background:linear-gradient(135deg,#f8fafc 0%,#e3e9f7 100%); border:1px solid #e0e7ff; border-radius:18px; padding:1.5rem 1.2rem; min-width:270px; max-width:340px; box-shadow:0 8px 32px rgba(26,35,126,0.08);">
                            <strong style="color:#1a237e; font-size:1.08rem;">Empify Wealth Builders Weekend</strong>
                            <div style="color:#374151; margin-top:0.6rem;">Panelist on “Income in 2026,” sharing practical side hustle and business strategies, alongside experts in tech, HR, and entrepreneurship.</div>
                            <a href="https://app.smore.com/n/e5w79-work-smarter-not-harder" target="_blank" rel="noopener noreferrer" style="color:#2563eb; font-weight:700; margin-top:0.8rem; display:inline-block; text-decoration:none;">Read more →</a>
                        </div>
                        <div class="impact-card" style="background:linear-gradient(135deg,#f8fafc 0%,#e3e9f7 100%); border:1px solid #e0e7ff; border-radius:18px; padding:1.5rem 1.2rem; min-width:270px; max-width:340px; box-shadow:0 8px 32px rgba(26,35,126,0.08);">
                            <strong style="color:#1a237e; font-size:1.08rem;">Philadelphia Catalyst Fund Recipient</strong>
                            <div style="color:#374151; margin-top:0.6rem;">Recognized by the Department of Commerce for our scalable model supporting solopreneurs, creatives, and small business ecosystems.</div>
                            <a href="https://app.smore.com/n/sjq8k-sriiiconsulting-s-catalyst-moment" target="_blank" rel="noopener noreferrer" style="color:#2563eb; font-weight:700; margin-top:0.8rem; display:inline-block; text-decoration:none;">Read more →</a>
                        </div>
                        <div class="impact-card" style="background:linear-gradient(135deg,#f8fafc 0%,#e3e9f7 100%); border:1px solid #e0e7ff; border-radius:18px; padding:1.5rem 1.2rem; min-width:270px; max-width:340px; box-shadow:0 8px 32px rgba(26,35,126,0.08);">
                            <strong style="color:#1a237e; font-size:1.08rem;">NCTE Convention (Denver)</strong>
                            <div style="color:#374151; margin-top:0.6rem;">National panel on equity, ELA, and emerging AI, helping educators adapt with intention and impact.</div>
                        </div>
                        <div class="impact-card" style="background:linear-gradient(135deg,#f8fafc 0%,#e3e9f7 100%); border:1px solid #e0e7ff; border-radius:18px; padding:1.5rem 1.2rem; min-width:270px; max-width:340px; box-shadow:0 8px 32px rgba(26,35,126,0.08);">
                            <strong style="color:#1a237e; font-size:1.08rem;">NCTE ELA AI Framework Convening – February 2026</strong>
                            <div style="color:#374151; margin-top:0.6rem;">Invited participant contributing to a national framework project focused on guiding English Language Arts instruction in an AI-driven era.</div>
                        </div>
                    </div>
                </div>
                <!-- Global Exchange Slide -->
                <div class="impact-theme-slide" style="min-width:100%; display:none; flex-direction:column; align-items:center;">
                    <h3 style="font-size:1.5rem; font-weight:800; color:#1a237e; margin-bottom:1.2rem; letter-spacing:-0.5px;">Global Exchange <span style='color:#3949ab;font-weight:400;font-size:1rem;'>| Sharing What Works</span></h3>
                    <div class="impact-theme-cards" style="display:flex; flex-wrap:wrap; gap:1.5rem; justify-content:center;">
                        <div class="impact-card" style="background:linear-gradient(135deg,#f8fafc 0%,#e3e9f7 100%); border:1px solid #e0e7ff; border-radius:18px; padding:1.5rem 1.2rem; min-width:270px; max-width:340px; box-shadow:0 8px 32px rgba(26,35,126,0.08);">
                            <strong style="color:#1a237e; font-size:1.08rem;">BotsGotHustle Workshop Series</strong>
                            <div style="color:#374151; margin-top:0.6rem;">Led a 3-day entrepreneur bootcamp in Botswana, equipping youth with tools, mentorship, and access to funding pathways.</div>
                            <a href="https://app.smore.com/n/twp1k-botsgothustle-campaign-results" target="_blank" rel="noopener noreferrer" style="color:#2563eb; font-weight:700; margin-top:0.8rem; display:inline-block; text-decoration:none;">Read more →</a>
                        </div>
                        <div class="impact-card" style="background:linear-gradient(135deg,#f8fafc 0%,#e3e9f7 100%); border:1px solid #e0e7ff; border-radius:18px; padding:1.5rem 1.2rem; min-width:270px; max-width:340px; box-shadow:0 8px 32px rgba(26,35,126,0.08);">
                            <strong style="color:#1a237e; font-size:1.08rem;">Guest Lecturer – University of Botswana</strong>
                            <div style="color:#374151; margin-top:0.6rem;">Shared strategies for entrepreneurial growth and tackling youth unemployment through innovation and coaching.</div>
                        </div>
                        <div class="impact-card" style="background:linear-gradient(135deg,#f8fafc 0%,#e3e9f7 100%); border:1px solid #e0e7ff; border-radius:18px; padding:1.5rem 1.2rem; min-width:270px; max-width:340px; box-shadow:0 8px 32px rgba(26,35,126,0.08);">
                            <strong style="color:#1a237e; font-size:1.08rem;">Nareit REIT Week (NYC)</strong>
                            <div style="color:#374151; margin-top:0.6rem;">Selected by Empify as a scholarship panel ambassador, representing rising Black investors and advancing inclusive real estate education and visibility at one of the industry’s most influential conferences.</div>
                            <a href="https://app.smore.com/n/v9qrf-reits-wins-and-what-comes-next" target="_blank" rel="noopener noreferrer" style="color:#2563eb; font-weight:700; margin-top:0.8rem; display:inline-block; text-decoration:none;">Read more →</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<script>
document.addEventListener('DOMContentLoaded', function() {
    const track = document.getElementById('impact-track');
    const slides = Array.from(track.getElementsByClassName('impact-theme-slide'));
    const prev = document.getElementById('impact-prev');
    const next = document.getElementById('impact-next');
    let index = 0;

    function updateSlider() {
        slides.forEach((slide, i) => {
            slide.style.display = i === index ? 'flex' : 'none';
        });
    }

    prev.addEventListener('click', function() {
        index = (index - 1 + slides.length) % slides.length;
        updateSlider();
    });

    next.addEventListener('click', function() {
        index = (index + 1) % slides.length;
        updateSlider();
    });

    updateSlider();
});
</script>

<?php get_footer(); ?>
