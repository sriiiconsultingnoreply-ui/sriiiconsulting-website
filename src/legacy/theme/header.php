<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">

    <?php
    // Tracking IDs can be set via wp-config.php constants or filters
    $sriii_gtm_id   = defined('SRIII_GTM_ID') ? SRIII_GTM_ID : '';
    $sriii_ga4_id   = defined('SRIII_GA4_ID') ? SRIII_GA4_ID : '';
    $sriii_pixel_id = defined('SRIII_META_PIXEL_ID') ? SRIII_META_PIXEL_ID : '';

    $sriii_page_template = basename(get_page_template_slug()) ?: 'default';
    $sriii_user_state    = is_user_logged_in() ? 'logged_in' : 'logged_out';
    ?>

    <script>
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            event: 'page_meta',
            pageTemplate: '<?php echo esc_js($sriii_page_template); ?>',
            pageType: '<?php echo esc_js(is_front_page() ? 'home' : (is_page() ? 'page' : (is_single() ? 'post' : 'other'))); ?>',
            loggedIn: '<?php echo esc_js($sriii_user_state); ?>'
        });
    </script>

    <?php if (!empty($sriii_gtm_id)) : ?>
    <script>
        (function(w,d,s,l,i){
            w[l]=w[l]||[];
            w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s), dl=l!='dataLayer'?'&l='+l:'';
            j.async=true; j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','<?php echo esc_js($sriii_gtm_id); ?>');
    </script>
    <?php endif; ?>

    <?php if (!empty($sriii_ga4_id)) : ?>

    <?php if (is_front_page()) : ?>
    <style>
        @media (max-width: 900px) {
            .home .menu-toggle { display: inline-flex; align-items: center; justify-content: center; padding: 0.4rem 0.5rem; font-size: 2.4rem !important; margin-left: auto !important; margin-right: 0 !important; }
            .home .main-navigation { display: none; }
            .home .cta-button { display: none; }
            .home .header-inner { gap: 0 !important; padding: 0 1rem; }
            .home .site-branding { flex: 0 0 auto !important; }
            .home .header-inner > div:last-child { display: none !important; }
        }
    </style>
    <?php endif; ?>
    <script async src="https://www.googletagmanager.com/gtag/js?id=<?php echo esc_attr($sriii_ga4_id); ?>"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '<?php echo esc_js($sriii_ga4_id); ?>');
    </script>
    <?php endif; ?>

    <style>
        @media (max-width: 768px) {
              .site-header .main-header { padding: 0.5rem 0; }
              .site-header .site-logo img { height: 68px; }
              .site-header .header-inner { gap: 0 !important; padding: 0 1rem; }
              .site-branding { flex: 0 0 auto !important; }
              .menu-toggle { display: inline-flex !important; font-size: 2.4rem !important; margin-left: auto !important; margin-right: 0 !important; padding: 0.4rem 0.5rem !important; }
              .main-navigation { display: none !important; }
              .cta-button { display: none !important; }
              .cta-airbnb { display: none !important; }
              .header-inner > div:last-child { display: none !important; }
        }
        .cta-airbnb {
            padding: 0.9rem 1.6rem;
            border-radius: 10px;
            text-decoration: none;
            font-weight: 700;
            white-space: nowrap;
            border: 2px solid #4c82ff;
            background: transparent;
            color: #4c82ff;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            transition: all 0.25s ease;
            position: relative;
            overflow: visible;
        }
        .cta-airbnb::before {
            content: '';
            position: absolute;
            inset: 0;
            border: 2px solid transparent;
            border-radius: 10px;
            background: 
                linear-gradient(90deg, #4c82ff 0%, #4c82ff 30%, transparent 70%, transparent 100%) no-repeat,
                linear-gradient(90deg, transparent 0%, transparent 30%, transparent 70%, transparent 100%) no-repeat;
            background-size: 20px 2px;
            background-position: 0 0;
            animation: dashRotate 3s linear infinite;
            pointer-events: none;
            box-shadow: inset 0 0 0 2px #4c82ff;
        }
        @keyframes dashRotate {
            0% { 
                background-position: 0 0, 0 0;
                box-shadow: inset 0 0 0 2px #4c82ff, inset 8px 0 0 -7px #4c82ff;
            }
            25% { 
                box-shadow: inset 0 0 0 2px #4c82ff, inset 0 8px 0 -7px #4c82ff;
            }
            50% { 
                box-shadow: inset 0 0 0 2px #4c82ff, inset -8px 0 0 -7px #4c82ff;
            }
            75% { 
                box-shadow: inset 0 0 0 2px #4c82ff, inset 0 -8px 0 -7px #4c82ff;
            }
            100% { 
                background-position: 0 0, 0 0;
                box-shadow: inset 0 0 0 2px #4c82ff, inset 8px 0 0 -7px #4c82ff;
            }
        }
        .cta-airbnb:hover {
            background: #4c82ff;
            color: white;
            transform: translateY(-2px);
        }
        .cta-airbnb:hover::before {
            animation: none;
            box-shadow: inset 0 0 0 2px transparent;
        }
    </style>

    <?php if (!empty($sriii_pixel_id)) : ?>
    <script>
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '<?php echo esc_js($sriii_pixel_id); ?>');
        fbq('track', 'PageView');
    </script>
    <?php endif; ?>

    <?php wp_head(); ?>

    <script>
        // Localize AJAX URL for all theme scripts
        window.sriiiAjax = {
            ajaxurl: '<?php echo esc_url(admin_url('admin-ajax.php')); ?>',
            nonce: '<?php echo wp_create_nonce('sriii-nonce'); ?>'
        };
    </script>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<?php if (!empty($sriii_gtm_id)) : ?>
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=<?php echo esc_attr($sriii_gtm_id); ?>" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<?php endif; ?>

<?php if (!empty($sriii_pixel_id)) : ?>
<noscript><img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=<?php echo esc_attr($sriii_pixel_id); ?>&ev=PageView&noscript=1" /></noscript>
<?php endif; ?>

<header class="site-header" style="background: #ffffff;">
    <!-- Top Utility Bar (hidden for clean nav) -->
    <div class="top-bar" style="display: none;"></div>

    <!-- Main Header -->
    <div class="main-header" style="background: #ffffff; border-bottom: 1px solid #e5e7eb; padding: 0.6rem 0; position: sticky; top: 0; z-index: 1000;">
        <div class="container">
            <div class="header-inner" style="display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; width: 100%;">
                <div class="site-branding" style="display:flex; flex-direction:column; align-items:flex-start; gap:0.15rem;">
                    <div style="display:flex; align-items:center; gap:0.6rem;">
                        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="display: flex; align-items: center; text-decoration: none;">
                        <?php
                        if (has_custom_logo()) {
                            the_custom_logo();
                            // Slogan only for custom logo
                            echo '<span style="font-size:1.1rem; font-weight:800; color:#3B82F6; display:block; margin-top:0.1rem;">Work Smarter, Not Harder</span>';
                        } else {
                            // Fallback logo: place your logo file at /wp-content/themes/sriii-consulting/images/logo.png
                            $logo_url = get_stylesheet_directory_uri() . '/images/logo.png';
                            ?>
                            <img src="<?php echo esc_url($logo_url); ?>" alt="SRIII Consulting" width="224" height="56" loading="eager" decoding="async" style="height:56px; width:auto; display:block;">
                            <span style="display:flex; flex-direction:column; align-items:flex-start; gap:0; line-height:1;">
                                <span style="font-size:1.4rem; font-weight:800; color:#3B82F6; margin:0; padding:0; line-height:1;">SriiiConsulting</span>
                                <span style="font-size:0.5rem; font-weight:500; color:#000; display:block; margin:0; padding:0; line-height:1;">Hustle Smarter</span>
                                <span style="font-size:0.5rem; font-weight:500; color:#000; display:block; margin:0; padding:0; line-height:1;">Work Smarter, Not Harder</span>
                            </span>
                            <?php
                        }
                        ?>
                        </a>
                    </div>
                </div>

                    <button class="menu-toggle" aria-label="Toggle Menu" style="display: none; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-dark); margin-right: 0; margin-left: auto;">
                    <span>☰</span>
                </button>

                <nav class="main-navigation" style="flex: 1; display: flex; justify-content: center;">
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'primary',
                        'menu_class' => 'primary-menu',
                        'container' => false,
                        'fallback_cb' => function() {
                            echo '<ul class="primary-menu" style="list-style: none; display: flex; gap: 1.65rem; margin: 0; padding: 0; align-items: center; font-weight: 600;">
                                <li><a href="' . home_url() . '" style="text-decoration: none; color: #1f2937; transition: var(--transition);">Home</a></li>
                                <li class="menu-item-has-children" style="position:relative;">
                                    <a href="javascript:void(0)" style="text-decoration: none; color: #1f2937; transition: var(--transition); display:flex; align-items:center; gap:0.35rem; cursor:pointer;">Services<span aria-hidden="true">▾</span></a>
                                    <ul class="sub-menu">
                                        <li style="margin:0;"><a href="' . home_url('/service') . '" style="display:block; padding:0.6rem 1rem; color:#1f2937; text-decoration:none;">Offerings</a></li>
                                        <li style="margin:0;"><a href="' . home_url('/shorty-business-action-plan') . '" style="display:block; padding:0.6rem 1rem; color:#1f2937; text-decoration:none;">Shorty Business Action Plan</a></li>
                                        <li style="margin:0;"><a href="' . home_url('/landing') . '" style="display:block; padding:0.6rem 1rem; color:#1f2937; text-decoration:none;">Accelerator Course</a></li>
                                        <li style="margin:0;"><a href="' . home_url('/events') . '" style="display:block; padding:0.6rem 1rem; color:#1f2937; text-decoration:none;">Impacts</a></li>
                                    </ul>
                                </li>
                                <li><a href="' . home_url('/knowledge-hub') . '" style="text-decoration: none; color: #1f2937; transition: var(--transition);">Knowledge Hub</a></li>
                                <li><a href="' . home_url('/contact') . '" style="text-decoration: none; color: #1f2937; transition: var(--transition);">Contact</a></li>
                            </ul>';
                        }
                    ));
                    ?>
                </nav>

                <div style="display:flex; align-items:center; gap: 0.65rem;">
                    <a href="<?php echo esc_url(home_url('/booking')); ?>" class="cta-button" style="padding: 0.9rem 1.6rem; background: #4c82ff; color: white; border-radius: 10px; text-decoration: none; font-weight: 700; transition: var(--transition); white-space: nowrap; display:inline-flex; align-items:center; gap:0.35rem;">Book a Session <span style="font-size:1rem;">→</span></a>
                    <a href="<?php echo esc_url(home_url('/fifa-airbnb-referral')); ?>" class="cta-airbnb">Airbnb Referral<span aria-hidden="true"></span></a>
                </div>
            </div>
        </div>
    </div>

    <!-- Mobile Menu (hidden by default) -->
    <div id="mobile-menu" style="display: none; background: white; border-top: 1px solid #e5e7eb; padding: 1rem; z-index: 999;">
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 1rem; margin: 0; padding: 0; font-weight: 600;">
            <li><a href="<?php echo home_url(); ?>" style="text-decoration: none; color: #1f2937; display: block; padding: 0.5rem 0;">Home</a></li>
            <li>
                <details style="padding: 0.25rem 0;">
                    <summary style="list-style:none; cursor:pointer; font-weight:600; color:#1f2937;">Services</summary>
                    <ul style="list-style:none; padding:0.5rem 0 0.25rem 0; margin:0; display:flex; flex-direction:column; gap:0.35rem;">
                        <li><a href="<?php echo home_url('/service'); ?>" style="text-decoration: none; color: #1f2937; display: block; padding: 0.35rem 0;">Offerings</a></li>
                        <li><a href="<?php echo home_url('/shorty-business-action-plan'); ?>" style="text-decoration: none; color: #1f2937; display: block; padding: 0.35rem 0;">Shorty Business Action Plan</a></li>
                        <li><a href="<?php echo home_url('/landing'); ?>" style="text-decoration: none; color: #1f2937; display: block; padding: 0.35rem 0;">Accelerator Course</a></li>
                        <li><a href="<?php echo home_url('/events'); ?>" style="text-decoration: none; color: #1f2937; display: block; padding: 0.35rem 0;">Impacts</a></li>
                        
                    </ul>
                </details>
            </li>
            <li><a href="<?php echo home_url('/knowledge-hub'); ?>" style="text-decoration: none; color: #1f2937; display: block; padding: 0.5rem 0;">Knowledge Hub</a></li>
            <li><a href="<?php echo home_url('/contact'); ?>" style="text-decoration: none; color: #1f2937; display: block; padding: 0.5rem 0;">Contact</a></li>
            <li><a href="<?php echo esc_url(home_url('/booking')); ?>" style="text-decoration: none; color: white; background: #4c82ff; padding: 0.75rem 1rem; border-radius: 8px; display: block; text-align: center; font-weight: 700;">Book a Session</a></li>
            <li><a href="<?php echo esc_url(home_url('/fifa-airbnb-referral')); ?>" style="text-decoration: none; color: #4c82ff; background: transparent; border: 2px solid #4c82ff; padding: 0.75rem 1rem; border-radius: 8px; display: block; text-align: center; font-weight: 700;">Airbnb Referral</a></li>
        </ul>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const menuToggle = document.querySelector('.menu-toggle');
            const mobileMenu = document.getElementById('mobile-menu');
            
            if (menuToggle && mobileMenu) {
                menuToggle.addEventListener('click', function(e) {
                    e.preventDefault();
                    if (mobileMenu.style.display === 'none' || mobileMenu.style.display === '') {
                        mobileMenu.style.display = 'block';
                        menuToggle.innerHTML = '<span>✕</span>';
                    } else {
                        mobileMenu.style.display = 'none';
                        menuToggle.innerHTML = '<span>☰</span>';
                    }
                });

                // Close menu when a link is clicked
                const menuLinks = mobileMenu.querySelectorAll('a');
                menuLinks.forEach(link => {
                    link.addEventListener('click', function() {
                        mobileMenu.style.display = 'none';
                        menuToggle.innerHTML = '<span>☰</span>';
                    });
                });
            }
        });
    </script>
</header>

<!-- Mobile Sticky CTA Bar -->
<div id="mobile-sticky-cta" style="display: none; position: fixed; bottom: 0; left: 0; right: 0; background: white; box-shadow: 0 -4px 20px rgba(0,0,0,0.15); padding: 1rem; z-index: 999;">
    <div class="container" style="display: flex; gap: 0.75rem;">
        <a href="<?php echo esc_url(home_url('/booking')); ?>" style="flex: 1; padding: 1rem; background: var(--primary-color); color: white; text-align: center; border-radius: 8px; text-decoration: none; font-weight: 600;">Book Free Call</a>
        <button id="open-mobile-modal" style="flex: 1; padding: 1rem; background: var(--secondary-color); color: white; text-align: center; border-radius: 8px; border: none; font-weight: 600; cursor: pointer;">Get Toolkit</button>
    </div>
</div>

<!-- Mobile Modal Signup -->
<div id="mobile-modal" style="display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); z-index: 9999; align-items: center; justify-content: center; padding: 1rem;">
    <div style="background: white; padding: 2rem; border-radius: 15px; max-width: 400px; width: 100%; position: relative;">
        <button id="close-mobile-modal" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-light);">✕</button>
        
        <h3 style="font-size: 1.5rem; margin-bottom: 1rem; text-align: center;">Get Your Free Toolkit</h3>
        <p style="text-align: center; color: var(--text-medium); margin-bottom: 1.5rem; font-size: 0.938rem;">Enter your email to download instantly</p>
        
        <form id="mobile-toolkit-form">
            <div style="margin-bottom: 1rem;">
                <input type="email" name="email" placeholder="Your Email" required style="width: 100%; padding: 0.875rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
            </div>
            <button type="submit" style="width: 100%; padding: 1rem; background: var(--primary-color); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 1.125rem;">Download Free</button>
        </form>
    </div>
</div>

<main id="main-content" class="site-main">
    <?php
    if ( have_posts() ) :
        while ( have_posts() ) : the_post();
            the_content(); 
        endwhile;
    endif;
    ?>
</main>

