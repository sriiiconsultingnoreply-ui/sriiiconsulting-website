<?php
/**
 * SRIII Consulting Theme Functions
 * 
 * @package SRIII_Consulting
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

// ============================================
// Include modular theme files
// ============================================
require_once get_template_directory() . '/inc/validation.php';
require_once get_template_directory() . '/inc/database-tables.php';
require_once get_template_directory() . '/inc/email-system.php';
require_once get_template_directory() . '/inc/email-templates-fs.php';
require_once get_template_directory() . '/inc/ajax-handlers.php';
require_once get_template_directory() . '/inc/caching.php';
require_once get_template_directory() . '/inc/admin-settings.php';
require_once get_template_directory() . '/inc/hooks-documentation.php';
require_once get_template_directory() . '/inc/funnel-crud.php';
require_once get_template_directory() . '/inc/lead-scoring-enhanced.php';
require_once get_template_directory() . '/inc/blog-system.php';
require_once get_template_directory() . '/inc/faq-knowledge-base.php';
require_once get_template_directory() . '/inc/knowledge-hub-manager.php';
require_once get_template_directory() . '/inc/events-manager.php';
require_once get_template_directory() . '/inc/sbap.php';
require_once get_template_directory() . '/inc/home-airbnb-popup.php';

// Include admin booking manager
require_once get_template_directory() . '/admin-booking-manager.php';

// Theme Setup
function sriii_consulting_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    add_theme_support('customize-selective-refresh-widgets');
    add_theme_support('responsive-embeds');
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'sriii-consulting'),
        'footer' => __('Footer Menu', 'sriii-consulting'),
    ));
    
    // Set content width
    $GLOBALS['content_width'] = 1200;
}
add_action('after_setup_theme', 'sriii_consulting_setup');

/**
 * Lightweight SEO meta + structured data
 * (Skips output if common SEO plugins are active.)
 */
function sriii_output_seo_meta() {
    // Avoid duplicate tags if major SEO plugins are present
    if (defined('WPSEO_VERSION') || defined('RANK_MATH_VERSION') || defined('AIOSEO_VERSION')) {
        return;
    }

    $site_name = get_bloginfo('name');
    $site_desc = get_bloginfo('description');

    $title     = wp_get_document_title();
    $url       = (is_singular() || is_front_page() || is_home()) ? get_permalink() : home_url(add_query_arg(array(), $_SERVER['REQUEST_URI'] ?? ''));

    $description = '';
    if (is_front_page() || is_home()) {
        $description = 'Business coaching in Philadelphia for entrepreneurs and side hustlers. Get startup strategy, accountability, and practical support from SRIII Consulting.';
    } elseif (is_singular()) {
        $excerpt = get_the_excerpt();
        if (!empty($excerpt)) {
            $description = wp_strip_all_tags($excerpt);
        } else {
            $content = get_post_field('post_content', get_the_ID());
            $description = wp_trim_words(wp_strip_all_tags($content), 32, '...');
        }
    } elseif (is_category() || is_tag() || is_tax()) {
        $term = get_queried_object();
        if (!empty($term->description)) {
            $description = wp_strip_all_tags($term->description);
        } else {
            $description = $site_desc;
        }
    } else {
        $description = $site_desc;
    }

    // Fallback / trim for description length (SEO-friendly ~155 chars)
    $description = trim($description);
    if (strlen($description) > 180) {
        $description = mb_substr($description, 0, 177) . '...';
    }

    // Social image
    $image = '';
    if (is_singular() && has_post_thumbnail()) {
        $image = get_the_post_thumbnail_url(null, 'large');
    }
    if (!$image) {
        $logo_id = get_theme_mod('custom_logo');
        if ($logo_id) {
            $image = wp_get_attachment_image_url($logo_id, 'full');
        }
    }
    if (!$image) {
        $image = get_template_directory_uri() . '/images/logo.png';
    }

    // Canonical URL
    $canonical = $url;

    // Robots (noindex search/404)
    $robots = 'index,follow';
    if (is_search() || is_404()) {
        $robots = 'noindex,nofollow';
    }

    $og_type = is_singular('post') ? 'article' : 'website';

    ?>
    <!-- SRIII SEO Meta -->
    <meta name="description" content="<?php echo esc_attr($description); ?>" />
    <meta name="robots" content="<?php echo esc_attr($robots); ?>" />
    <link rel="canonical" href="<?php echo esc_url($canonical); ?>" />

    <!-- Open Graph -->
    <meta property="og:title" content="<?php echo esc_attr($title); ?>" />
    <meta property="og:description" content="<?php echo esc_attr($description); ?>" />
    <meta property="og:type" content="<?php echo esc_attr($og_type); ?>" />
    <meta property="og:url" content="<?php echo esc_url($url); ?>" />
    <meta property="og:site_name" content="<?php echo esc_attr($site_name); ?>" />
    <?php if (!empty($image)) : ?>
        <meta property="og:image" content="<?php echo esc_url($image); ?>" />
    <?php endif; ?>

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="<?php echo esc_attr($title); ?>" />
    <meta name="twitter:description" content="<?php echo esc_attr($description); ?>" />
    <?php if (!empty($image)) : ?>
        <meta name="twitter:image" content="<?php echo esc_url($image); ?>" />
    <?php endif; ?>

    <?php
    // Base Organization + Website schema
    $org_logo = $image;
    $org      = array(
        '@context' => 'https://schema.org',
        '@type'    => 'Organization',
        'name'     => $site_name,
        'url'      => home_url('/'),
        'logo'     => $org_logo,
    );

    $website = array(
        '@context'        => 'https://schema.org',
        '@type'           => 'WebSite',
        'name'            => $site_name,
        'url'             => home_url('/'),
        'potentialAction' => array(
            '@type'       => 'SearchAction',
            'target'      => home_url('/?s={search_term_string}'),
            'query-input' => 'required name=search_term_string',
        ),
    );

    $graph = array($org, $website);

    // FIFA campaign page: add rich WebPage + FAQ schema for heavy SEO
    if (is_page_template('page-fifa-airbnb-referral.php')) {
        $faq = array(
            '@context'   => 'https://schema.org',
            '@type'      => 'FAQPage',
            'mainEntity' => array(
                array(
                    '@type'          => 'Question',
                    'name'           => 'How do I start hosting for the FIFA World Cup 2026 in Philly?',
                    'acceptedAnswer' => array(
                        '@type' => 'Answer',
                        'text'  => 'Use the Start Hosting link on this page to begin your Airbnb host setup, then follow the checklist and toolkit to get guest-ready for FIFA World Cup 2026 in Philadelphia.',
                    ),
                ),
                array(
                    '@type'          => 'Question',
                    'name'           => 'Do you work for or represent Airbnb?',
                    'acceptedAnswer' => array(
                        '@type' => 'Answer',
                        'text'  => 'No. This is a community-led host education campaign by SriiiConsulting and is not sponsored by or affiliated with Airbnb. Airbnb handles referral rewards directly according to their terms.',
                    ),
                ),
                array(
                    '@type'          => 'Question',
                    'name'           => 'What do I get when I use your FIFA hosting referral link?',
                    'acceptedAnswer' => array(
                        '@type' => 'Answer',
                        'text'  => 'When you start your listing using the referral link on this page, Airbnb tracks your sign-up and may issue eligible referral rewards based on their rules, while SriiiConsulting sends you the World Cup Host Starter Guide and prep toolkit.',
                    ),
                ),
            ),
        );

        $page_schema = array(
            '@context'    => 'https://schema.org',
            '@type'       => 'WebPage',
            'name'        => $title,
            'url'         => $url,
            'description' => $description,
        );

        $graph[] = $page_schema;
        $graph[] = $faq;
    }

    ?>
    <script type="application/ld+json">
        <?php echo wp_json_encode($graph, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE); ?>
    </script>
    <!-- /SRIII SEO Meta -->
    <?php
}
add_action('wp_head', 'sriii_output_seo_meta', 5);

/**
 * Keep homepage title concise and aligned with visible content.
 */
function sriii_front_page_title_parts($parts) {
    if (is_front_page()) {
        $parts['title'] = 'Business Coaching Philadelphia';
        $parts['tagline'] = 'SRIII Consulting';
    }
    return $parts;
}
add_filter('document_title_parts', 'sriii_front_page_title_parts', 20);

// Create required pages on theme activation
function sriii_create_pages() {
    $pages = array(
        array(
            'post_title' => 'Offering',
            'post_name' => 'offering',
            'post_type' => 'page',
            'post_status' => 'publish',
            'meta_input' => array('_wp_page_template' => 'page-offering.php')
        ),
        array(
            'post_title' => 'Services',
            'post_name' => 'service',
            'post_type' => 'page',
            'post_status' => 'publish',
            'meta_input' => array('_wp_page_template' => 'page-service.php')
        ),
        array(
            'post_title' => 'Knowledge Hub',
            'post_name' => 'knowledge-hub',
            'post_type' => 'page',
            'post_status' => 'publish',
            'meta_input' => array('_wp_page_template' => 'page-knowledge-hub.php')
        ),
        array(
            'post_title' => 'Contact',
            'post_name' => 'contact',
            'post_type' => 'page',
            'post_status' => 'publish',
            'meta_input' => array('_wp_page_template' => 'page-contact.php')
        ),
        array(
            'post_title' => 'Booking',
            'post_name' => 'booking',
            'post_type' => 'page',
            'post_status' => 'publish',
            'meta_input' => array('_wp_page_template' => 'page-booking.php')
        ),
        array(
            'post_title' => 'Thank You',
            'post_name' => 'thank-you',
            'post_type' => 'page',
            'post_status' => 'publish',
            'meta_input' => array('_wp_page_template' => 'page-thank-you.php')
        ),
        array(
            'post_title' => 'Thank You - Booking',
            'post_name' => 'thank-you-booking',
            'post_type' => 'page',
            'post_status' => 'publish',
            'meta_input' => array('_wp_page_template' => 'page-thank-you-booking.php')
        ),
        array(
            'post_title' => 'Landing',
            'post_name' => 'landing',
            'post_type' => 'page',
            'post_status' => 'publish',
            'meta_input' => array('_wp_page_template' => 'page-landing.php')
        ),
        array(
            'post_title' => 'Schedule Your Session',
            'post_name' => 'ca-booking',
            'post_type' => 'page',
            'post_status' => 'publish',
            'meta_input' => array('_wp_page_template' => 'page-ca-booking.php')
        ),
        array(
            'post_title' => 'FIFA Airbnb Referral Sprint',
            'post_name' => 'fifa-airbnb-referral',
            'post_type' => 'page',
            'post_status' => 'publish',
            'meta_input' => array('_wp_page_template' => 'page-fifa-airbnb-referral.php')
        ),
        array(
            'post_title' => 'Shorty Business Action Plan',
            'post_name' => 'shorty-business-action-plan',
            'post_type' => 'page',
            'post_status' => 'publish',
            'meta_input' => array('_wp_page_template' => 'page-shorty-business-action-plan.php')
        )
    );

    foreach ($pages as $page_data) {
        $existing = get_page_by_path($page_data['post_name']);
        if (!$existing) {
            $page_id = wp_insert_post($page_data);
            if ($page_id && isset($page_data['meta_input']['_wp_page_template'])) {
                update_post_meta($page_id, '_wp_page_template', $page_data['meta_input']['_wp_page_template']);
            }
        }
    }
}
// Create pages only on theme activation – NOT on every init (major perf fix)
add_action('after_switch_theme', 'sriii_create_pages');

// Resource hints for faster external resource loading
function sriii_resource_hints($urls, $relation_type) {
    if ('preconnect' === $relation_type) {
        $urls[] = array('href' => 'https://fonts.googleapis.com', 'crossorigin');
        $urls[] = array('href' => 'https://fonts.gstatic.com', 'crossorigin');
    }
    return $urls;
}
add_filter('wp_resource_hints', 'sriii_resource_hints', 10, 2);

// Enqueue scripts and styles
function sriii_consulting_scripts() {
    // Google Fonts – display=swap prevents FOIT, async loading
    wp_enqueue_style(
        'sriii-google-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap',
        array(),
        null
    );
    
    // Theme stylesheet
    wp_enqueue_style('sriii-consulting-style', get_stylesheet_uri(), array(), '1.0.2');
    
    // Custom JavaScript (only load if the file exists to avoid extra 404 requests).
    $main_js_path = get_template_directory() . '/js/main.js';
    if (file_exists($main_js_path)) {
        wp_enqueue_script(
            'sriii-consulting-main',
            get_template_directory_uri() . '/js/main.js',
            array(),
            '1.0.2',
            true
        );

        // Add AJAX URL for forms
        wp_localize_script('sriii-consulting-main', 'sriiiAjax', array(
            'ajax_url' => admin_url('admin-ajax.php'),
            'ajaxurl' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('sriii-ajax-nonce'),
            'toolkit_url' => get_template_directory_uri() . '/docs/toolkit.pdf'
        ));
    }
}
add_action('wp_enqueue_scripts', 'sriii_consulting_scripts');

// Defer theme JS for faster initial paint (non-critical)
add_filter('script_loader_tag', function($tag, $handle) {
    if ('sriii-consulting-main' === $handle) {
        return str_replace(' src=', ' defer src=', $tag);
    }
    return $tag;
}, 10, 2);

// Enqueue custom mobile fix for Home page
add_action('wp_enqueue_scripts', function() {
    if (is_front_page() || is_home()) {
        wp_enqueue_style('home-mobile-fix', get_template_directory_uri() . '/home-mobile-fix.css', [], '1.0');
    }
});

// Register widget areas
function sriii_consulting_widgets_init() {
    register_sidebar(array(
        'name'          => __('Footer Column 1', 'sriii-consulting'),
        'id'            => 'footer-1',
        'description'   => __('Add widgets here to appear in footer.', 'sriii-consulting'),
        'before_widget' => '<div class="footer-widget">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3>',
        'after_title'   => '</h3>',
    ));
    
    register_sidebar(array(
        'name'          => __('Footer Column 2', 'sriii-consulting'),
        'id'            => 'footer-2',
        'description'   => __('Add widgets here to appear in footer.', 'sriii-consulting'),
        'before_widget' => '<div class="footer-widget">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3>',
        'after_title'   => '</h3>',
    ));
    
    register_sidebar(array(
        'name'          => __('Footer Column 3', 'sriii-consulting'),
        'id'            => 'footer-3',
        'description'   => __('Add widgets here to appear in footer.', 'sriii-consulting'),
        'before_widget' => '<div class="footer-widget">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3>',
        'after_title'   => '</h3>',
    ));
    
    register_sidebar(array(
        'name'          => __('Footer Column 4', 'sriii-consulting'),
        'id'            => 'footer-4',
        'description'   => __('Add widgets here to appear in footer.', 'sriii-consulting'),
        'before_widget' => '<div class="footer-widget">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3>',
        'after_title'   => '</h3>',
    ));
}
add_action('widgets_init', 'sriii_consulting_widgets_init');

// Register Custom Post Types
function sriii_register_post_types() {
    // Services Post Type
    register_post_type('service', array(
        'labels' => array(
            'name' => __('Services', 'sriii-consulting'),
            'singular_name' => __('Service', 'sriii-consulting'),
            'add_new' => __('Add New Service', 'sriii-consulting'),
            'add_new_item' => __('Add New Service', 'sriii-consulting'),
            'edit_item' => __('Edit Service', 'sriii-consulting'),
            'view_item' => __('View Service', 'sriii-consulting'),
        ),
        'public' => true,
        'has_archive' => true,
        'rewrite' => array('slug' => 'services'),
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'),
        'menu_icon' => 'dashicons-portfolio',
        'show_in_rest' => true,
    ));
    
    // Testimonials Post Type
    register_post_type('testimonial', array(
        'labels' => array(
            'name' => __('Testimonials', 'sriii-consulting'),
            'singular_name' => __('Testimonial', 'sriii-consulting'),
        ),
        'public' => true,
        'supports' => array('title', 'editor', 'thumbnail'),
        'menu_icon' => 'dashicons-star-filled',
        'show_in_rest' => true,
    ));
    
    // Team Members Post Type
    register_post_type('team', array(
        'labels' => array(
            'name' => __('Team Members', 'sriii-consulting'),
            'singular_name' => __('Team Member', 'sriii-consulting'),
        ),
        'public' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'menu_icon' => 'dashicons-groups',
        'show_in_rest' => true,
    ));
}
add_action('init', 'sriii_register_post_types');

// Add custom fields metabox for services
function sriii_service_meta_boxes() {
    add_meta_box(
        'service_details',
        __('Service Details', 'sriii-consulting'),
        'sriii_service_meta_callback',
        'service',
        'normal',
        'high'
    );
}
add_action('add_meta_boxes', 'sriii_service_meta_boxes');

function sriii_service_meta_callback($post) {
    wp_nonce_field('sriii_service_meta', 'sriii_service_meta_nonce');
    
    $icon = get_post_meta($post->ID, '_service_icon', true);
    $features = get_post_meta($post->ID, '_service_features', true);
    $price = get_post_meta($post->ID, '_service_price', true);
    
    ?>
    <p>
        <label for="service_icon"><?php _e('Service Icon (Font Awesome class)', 'sriii-consulting'); ?></label><br>
        <input type="text" id="service_icon" name="service_icon" value="<?php echo esc_attr($icon); ?>" 
               placeholder="fas fa-chart-line" style="width: 100%;">
    </p>
    <p>
        <label for="service_features"><?php _e('Key Features (one per line)', 'sriii-consulting'); ?></label><br>
        <textarea id="service_features" name="service_features" rows="5" style="width: 100%;"><?php echo esc_textarea($features); ?></textarea>
    </p>
    <p>
        <label for="service_price"><?php _e('Starting Price', 'sriii-consulting'); ?></label><br>
        <input type="text" id="service_price" name="service_price" value="<?php echo esc_attr($price); ?>" 
               placeholder="Starting at $X/month" style="width: 100%;">
    </p>
    <?php
}

function sriii_save_service_meta($post_id) {
    if (!isset($_POST['sriii_service_meta_nonce']) || 
        !wp_verify_nonce($_POST['sriii_service_meta_nonce'], 'sriii_service_meta')) {
        return;
    }
    
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    
    if (isset($_POST['service_icon'])) {
        update_post_meta($post_id, '_service_icon', sanitize_text_field($_POST['service_icon']));
    }
    
    if (isset($_POST['service_features'])) {
        update_post_meta($post_id, '_service_features', sanitize_textarea_field($_POST['service_features']));
    }
    
    if (isset($_POST['service_price'])) {
        update_post_meta($post_id, '_service_price', sanitize_text_field($_POST['service_price']));
    }
}
add_action('save_post_service', 'sriii_save_service_meta');

function sriii_get_course_payment_links() {
    $standard = get_option('sriii_course_payment_link', getenv('SRIII_COURSE_PAYMENT_LINK') ?: '');
    $coupon = get_option('sriii_course_payment_link_coupon', getenv('SRIII_COURSE_PAYMENT_LINK_COUPON') ?: '');
    if (empty($coupon)) {
        $coupon = $standard;
    }
    return array('standard' => $standard, 'coupon' => $coupon);
}

// Customizer settings
function sriii_customize_register($wp_customize) {
    // Hero Section
    $wp_customize->add_section('sriii_hero', array(
        'title' => __('Hero Section', 'sriii-consulting'),
        'priority' => 30,
    ));
    
    $wp_customize->add_setting('hero_title', array('default' => 'Transform Your Business'));
    $wp_customize->add_control('hero_title', array(
        'label' => __('Hero Title', 'sriii-consulting'),
        'section' => 'sriii_hero',
        'type' => 'text',
    ));
    
    $wp_customize->add_setting('hero_subtitle', array('default' => 'Professional consulting services'));
    $wp_customize->add_control('hero_subtitle', array(
        'label' => __('Hero Subtitle', 'sriii-consulting'),
        'section' => 'sriii_hero',
        'type' => 'textarea',
    ));
    
    $wp_customize->add_setting('hero_button_text', array('default' => 'Get Started'));
    $wp_customize->add_control('hero_button_text', array(
        'label' => __('Button Text', 'sriii-consulting'),
        'section' => 'sriii_hero',
        'type' => 'text',
    ));
    
    $wp_customize->add_setting('hero_button_url', array('default' => '#contact'));
    $wp_customize->add_control('hero_button_url', array(
        'label' => __('Button URL', 'sriii-consulting'),
        'section' => 'sriii_hero',
        'type' => 'text',
    ));
}
add_action('customize_register', 'sriii_customize_register');

// Helper function to display breadcrumbs
function sriii_breadcrumbs() {
    if (is_front_page()) return;
    
    echo '<div class="breadcrumbs"><div class="container">';
    echo '<a href="' . home_url() . '">Home</a> <span class="separator">/</span> ';
    
    if (is_category() || is_single()) {
        the_category(' <span class="separator">/</span> ');
        if (is_single()) {
            echo ' <span class="separator">/</span> ';
            the_title();
        }
    } elseif (is_page()) {
        echo the_title();
    }
    
    echo '</div></div>';
}

// Admin Funnel Dashboard
// Funnel Dashboard menus are registered in inc/funnel-crud.php
// Do not duplicate here

// CSV export for funnel data
add_action('wp_ajax_sriii_export_funnel', 'sriii_export_funnel');
function sriii_export_funnel() {
    if (!current_user_can('manage_options')) {
        wp_die('Unauthorized');
    }
    check_admin_referer('sriii-export');

    global $wpdb;
    $type = sanitize_text_field($_GET['type'] ?? '');

    $map = array(
        'newsletters' => array('table' => $wpdb->prefix . 'newsletter_subscriptions', 'fields' => array('id','email','source','status','subscribed_at')),
        'contacts' => array('table' => $wpdb->prefix . 'contact_submissions', 'fields' => array('id','name','email','phone','message','submitted_at')),
        'leads' => array('table' => $wpdb->prefix . 'lead_submissions', 'fields' => array('id','first_name','email','phone','company','business_type','funnel_type','notes','submitted_at')),
        'bookings' => array('table' => $wpdb->prefix . 'booking_submissions', 'fields' => array('id','service_name','booking_date','booking_time','full_name','email','phone','price','status','metadata','submitted_at')),
        'events' => array('table' => $wpdb->prefix . 'event_registrations', 'fields' => array('id','event_id','name','email','phone','questions','status','submitted_at')),
        'fifa_clicks' => array('table' => $wpdb->prefix . 'fifa_referral_clicks', 'fields' => array('id','click_type','source','referer','ip_address','clicked_at')),
    );

    if (!isset($map[$type])) {
        wp_die('Invalid export type');
    }

    $table = $map[$type]['table'];
    $fields = $map[$type]['fields'];
    $order_col = ($type === 'fifa_clicks') ? 'clicked_at' : 'submitted_at';
    $where = '';
    if ($type === 'fifa_clicks') {
        $click_type = sanitize_text_field($_GET['click_type'] ?? '');
        if (in_array($click_type, array('start_hosting', 'create_listing'), true)) {
            $where = $wpdb->prepare(' WHERE click_type = %s', $click_type);
        }
    }
    $rows = $wpdb->get_results("SELECT " . implode(',', $fields) . " FROM $table" . $where . " ORDER BY $order_col DESC", ARRAY_A);

    header('Content-Type: text/csv');
    header('Content-Disposition: attachment; filename="' . $type . '-export.csv"');

    $out = fopen('php://output', 'w');
    fputcsv($out, $fields);
    foreach ($rows as $row) {
        $line = array();
        foreach ($fields as $f) {
            $line[] = $row[$f] ?? '';
        }
        fputcsv($out, $line);
    }
    fclose($out);
    exit;
}


/**
 * Sync WordPress booking submissions to Next.js funnel (Supabase funnel_events).
 * In wp-config.php set:
 *   define('SRIII_FUNNEL_INGEST_URL', 'https://YOUR-DOMAIN.com/api/funnel/ingest');
 *   define('SRIII_FUNNEL_INGEST_SECRET', 'same value as FUNNEL_INGEST_SECRET in Next .env');
 */
if (!defined('SRIII_FUNNEL_INGEST_URL')) {
    define('SRIII_FUNNEL_INGEST_URL', '');
}
if (!defined('SRIII_FUNNEL_INGEST_SECRET')) {
    define('SRIII_FUNNEL_INGEST_SECRET', '');
}

/**
 * @param array<string,mixed> $payload
 */
function sriii_funnel_ingest_booking_payload($payload) {
    if (!SRIII_FUNNEL_INGEST_URL || !SRIII_FUNNEL_INGEST_SECRET) {
        return;
    }
    $url = SRIII_FUNNEL_INGEST_URL;
    $body = wp_json_encode(array(
        'eventName' => 'booking_submit',
        'page' => '/booking',
        'sessionId' => isset($payload['booking_id']) ? 'wp-booking-' . (string) $payload['booking_id'] : 'wp-booking',
        'referrer' => wp_get_referer() ? wp_get_referer() : '',
        'userAgent' => isset($_SERVER['HTTP_USER_AGENT']) ? sanitize_text_field(wp_unslash($_SERVER['HTTP_USER_AGENT'])) : '',
        'payload' => $payload,
    ));
    $args = array(
        'timeout' => 6,
        'blocking' => false,
        'headers' => array(
            'Content-Type' => 'application/json',
            'Authorization' => 'Bearer ' . SRIII_FUNNEL_INGEST_SECRET,
        ),
        'body' => $body,
    );
    $response = wp_remote_post($url, $args);
    if (is_wp_error($response)) {
        error_log('[SRIII] funnel ingest: ' . $response->get_error_message());
    }
}

// Handle Booking Submission
add_action('wp_ajax_sriii_handle_booking', 'sriii_handle_booking');
add_action('wp_ajax_nopriv_sriii_handle_booking', 'sriii_handle_booking');
// Local action alias to avoid plugin conflict
add_action('wp_ajax_sriii_handle_booking_local', 'sriii_handle_booking');
add_action('wp_ajax_nopriv_sriii_handle_booking_local', 'sriii_handle_booking');

function sriii_handle_booking() {
    // Verify nonce for security
    $nonce = $_POST['nonce'] ?? '';
    if (!$nonce || !wp_verify_nonce($nonce, 'sriii-ajax-nonce')) {
        wp_send_json_error(array('message' => 'Security check failed. Please refresh and try again.'));
    }
    
    $email = sanitize_email($_POST['email'] ?? '');
    if (empty($email) || !is_email($email)) {
        wp_send_json_error(array('message' => 'Valid email required'));
    }

    $full_name = sanitize_text_field($_POST['full_name'] ?? '');
    if (empty($full_name)) {
        $full_name = trim(sanitize_text_field(($_POST['first_name'] ?? '') . ' ' . ($_POST['last_name'] ?? '')));
    }
    $phone = sanitize_text_field($_POST['phone'] ?? '');
    $service_slug = sanitize_text_field($_POST['service'] ?? 'inquiry');
    if (empty($service_slug)) $service_slug = 'inquiry';
    $service_name = sanitize_text_field($_POST['serviceName'] ?? ($_POST['service_name'] ?? 'Session Request')); // front-end uses serviceName
    $duration = intval($_POST['duration'] ?? 0);
    $price = floatval($_POST['price'] ?? 0);
    $date = sanitize_text_field($_POST['date'] ?? '');
    $time = sanitize_text_field($_POST['time'] ?? '');
    
    // Capture ALL intake form responses (supports both legacy and inquiry-based flow)
    $metadata = wp_json_encode(array(
        'top_wins' => sanitize_textarea_field($_POST['top_wins'] ?? ''),
        'outlook' => sanitize_text_field($_POST['outlook'] ?? ''),
        'excited_about' => sanitize_textarea_field($_POST['excited_about'] ?? ''),
        'avoiding' => sanitize_textarea_field($_POST['avoiding'] ?? ''),
        'already_tried' => sanitize_textarea_field($_POST['already_tried'] ?? ''),
        'coaching_objections' => sanitize_textarea_field($_POST['coaching_objections'] ?? ''),
        'must_discuss' => sanitize_textarea_field($_POST['must_discuss'] ?? ''),
        'business_project' => sanitize_textarea_field($_POST['business_project'] ?? ''),
        'referral_source' => sanitize_text_field($_POST['referral_source'] ?? ''),
        'goals' => sanitize_textarea_field($_POST['goals'] ?? ''),
        'challenges' => sanitize_textarea_field($_POST['challenges'] ?? ''),
        'business_name' => sanitize_text_field($_POST['business_name'] ?? ''),
        'stage' => sanitize_text_field($_POST['stage'] ?? ''),
        'anything_else' => sanitize_textarea_field($_POST['anything_else'] ?? ''),
    ));

    global $wpdb;
    $table = $wpdb->prefix . 'booking_submissions';

    // Ensure table exists
    $table_exists = $wpdb->get_var("SHOW TABLES LIKE '$table'") === $table;
    if (!$table_exists) {
        error_log('[Booking] Table not found: ' . $table);
        wp_send_json_error(array('message' => 'Database table not found. Please contact support.'));
    }

    $duplicate_window_minutes = apply_filters('sriii_booking_duplicate_window_minutes', 10);
    $threshold_time = date_i18n('Y-m-d H:i:s', strtotime('-' . intval($duplicate_window_minutes) . ' minutes', strtotime(current_time('mysql'))));
    $recent_duplicate = $wpdb->get_row($wpdb->prepare(
        "SELECT id FROM $table WHERE email = %s AND service_slug = %s AND submitted_at >= %s ORDER BY submitted_at DESC LIMIT 1",
        $email,
        $service_slug,
        $threshold_time
    ));

    if ($recent_duplicate) {
        wp_send_json_success(array(
            'booking_id' => $recent_duplicate->id,
            'duplicate' => true,
            'message' => 'We already received your request and are reviewing it. Redirecting to your confirmation.'
        ));
    }

    $result = $wpdb->insert(
        $table,
        array(
            'service_slug' => $service_slug,
            'service_name' => $service_name,
            'duration_minutes' => $duration,
            'price' => $price,
            'booking_date' => $date ?: null,
            'booking_time' => $time,
            'full_name' => $full_name ?: 'Guest',
            'email' => $email,
            'phone' => $phone,
            'status' => 'new',
            'metadata' => $metadata,
            'submitted_at' => current_time('mysql'),
        ),
        array('%s','%s','%d','%f','%s','%s','%s','%s','%s','%s','%s','%s')
    );

    if ($result === false) {
        $error = $wpdb->last_error ?: 'Unknown database error';
        error_log('[Booking] Insert failed: ' . $error);
        wp_send_json_error(array('message' => 'Booking could not be saved: ' . $error));
    }

    $booking_id = $wpdb->insert_id;

    $meta_arr = json_decode($metadata, true);
    if (!is_array($meta_arr)) {
        $meta_arr = array();
    }
    sriii_funnel_ingest_booking_payload(array(
        'booking_id' => $booking_id,
        'source' => 'wordpress',
        'email' => $email,
        'full_name' => $full_name,
        'phone' => $phone,
        'service_slug' => $service_slug,
        'service_name' => $service_name,
        'duration_minutes' => $duration,
        'price' => $price,
        'booking_date' => $date,
        'booking_time' => $time,
        'metadata' => $meta_arr,
    ));
    
    // Clear cache
    do_action('sriii_booking_inserted', $booking_id);
    
    // Create/update lead for this booking
    $lead_table = $wpdb->prefix . 'lead_submissions';
    
    // Check if email already exists in leads
    $existing_lead = $wpdb->get_row($wpdb->prepare(
        "SELECT id FROM $lead_table WHERE email = %s",
        $email
    ));
    
    if (!$existing_lead) {
        // Create new lead for booking
        $wpdb->insert(
            $lead_table,
            array(
                'first_name' => $full_name,
                'email' => $email,
                'funnel_type' => 'booking',
                'submitted_at' => current_time('mysql')
            ),
            array('%s', '%s', '%s', '%s')
        );
        $lead_id = $wpdb->insert_id;
    } else {
        $lead_id = $existing_lead->id;
        // Update existing lead with booking
        $wpdb->update(
            $lead_table,
            array('funnel_type' => 'booking'),
            array('id' => $lead_id)
        );
    }
    
    // Trigger automation for booking
    if (function_exists('sriii_send_lead_automation_email')) {
        sriii_send_lead_automation_email($lead_id);
    }
    
    // Calculate lead score
    if (function_exists('sriii_calculate_lead_score')) {
        sriii_calculate_lead_score($lead_id);
    }
    
    // Send reservation confirmation (not the final booking confirmation)
    // Auto-send booking confirmation if enabled
    if (get_option('sriii_auto_send_booking_confirmation', '1') === '1') {
        sriii_send_template_email('booking_confirmation', $email, array(
            'full_name' => $full_name,
            'email' => $email,
            'service_name' => $service_name,
            'booking_date' => $date,
            'booking_time' => $time
        ));
    }
    
    $successMessage = 'Booking confirmed! We will be in touch within 24 hours.';
    wp_send_json_success(array(
        'booking_id' => $booking_id,
        'message' => $successMessage,
        'duplicate' => false
    ));
}

// Handle Event Registration
add_action('wp_ajax_sriii_handle_event_registration', 'sriii_handle_event_registration');
add_action('wp_ajax_nopriv_sriii_handle_event_registration', 'sriii_handle_event_registration');

function sriii_handle_event_registration() {
    // Verify nonce for security
    $nonce = $_POST['nonce'] ?? '';
    if (!$nonce || !wp_verify_nonce($nonce, 'sriii-ajax-nonce')) {
        wp_send_json_error(array('message' => 'Security check failed. Please refresh and try again.'));
    }
    
    // Get form data
    $name = sanitize_text_field($_POST['name'] ?? '');
    $email = sanitize_email($_POST['email'] ?? '');
    $phone = sanitize_text_field($_POST['phone'] ?? '');
    $questions = sanitize_textarea_field($_POST['questions'] ?? '');
    $event_id = sanitize_text_field($_POST['event_id'] ?? '');
    
    // Validate required fields
    if (empty($name) || empty($email) || !is_email($email)) {
        wp_send_json_error(array('message' => 'Name and valid email required'));
        return;
    }
    
    if (empty($event_id)) {
        wp_send_json_error(array('message' => 'Event ID is required'));
        return;
    }

    global $wpdb;
    $table = $wpdb->prefix . 'event_registrations';
    
    // Check if table exists
    $table_exists = $wpdb->get_var("SHOW TABLES LIKE '$table'") === $table;
    if (!$table_exists) {
        error_log('Event registrations table does not exist: ' . $table);
        wp_send_json_error(array('message' => 'Database table not found. Please contact support.'));
        return;
    }
    
    // Insert registration
    $result = $wpdb->insert(
        $table,
        array(
            'event_id' => $event_id,
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'questions' => $questions,
            'status' => 'new',
            'submitted_at' => current_time('mysql')
        ),
        array('%s','%s','%s','%s','%s','%s','%s')
    );
    
    // Check if insert was successful
    if ($result === false) {
        error_log('Event registration insert failed: ' . $wpdb->last_error);
        wp_send_json_error(array('message' => 'Failed to save registration. Please try again.'));
        return;
    }

    $reg_id = $wpdb->insert_id;
    do_action('sriii_event_registered', $reg_id);
    
    // Also create a lead record for this event registrant
    $lead_table = $wpdb->prefix . 'lead_submissions';
    $wpdb->insert(
        $lead_table,
        array(
            'first_name' => $name,
            'email' => $email,
            'phone' => $phone,
            'funnel_type' => 'event',
            'notes' => 'Event: ' . $event_id,
            'submitted_at' => current_time('mysql')
        ),
        array('%s', '%s', '%s', '%s', '%s', '%s')
    );
    
    do_action('sriii_lead_inserted', $wpdb->insert_id);
    
    // Auto-send event confirmation if enabled
    if (get_option('sriii_auto_send_event_confirmation', '1') === '1') {
        sriii_send_template_email('event_confirmation', $email, array(
            'name' => $name,
            'email' => $email,
            'event_id' => $event_id
        ));
    }
    
    wp_send_json_success(array(
        'message' => 'Registration successful!',
        'registration_id' => $reg_id
    ));
}

// Handle Course Enrollment (logs lead + returns payment link)
add_action('wp_ajax_sriii_handle_course_enroll', 'sriii_handle_course_enroll');
add_action('wp_ajax_nopriv_sriii_handle_course_enroll', 'sriii_handle_course_enroll');

function sriii_handle_course_enroll() {
    $nonce = sanitize_text_field($_POST['nonce'] ?? '');
    if (!wp_verify_nonce($nonce, 'sriii-course') && !wp_verify_nonce($nonce, 'sriii-ajax-nonce')) {
        wp_send_json_error(array('message' => 'Security verification failed'));
    }

    $email = sanitize_email($_POST['email'] ?? '');
    $first_name = sanitize_text_field($_POST['firstname'] ?? '');
    $last_name = sanitize_text_field($_POST['lastname'] ?? '');
    $country = sanitize_text_field($_POST['country'] ?? '');
    $coupon = strtoupper(sanitize_text_field($_POST['coupon'] ?? ''));
    $payment_method = sanitize_text_field($_POST['payment_method'] ?? 'card');
    $is_gift = !empty($_POST['is_gift']) ? 'yes' : 'no';
    $price = floatval($_POST['price'] ?? 0);

    if (empty($email) || !is_email($email) || empty($first_name) || empty($last_name) || empty($country)) {
        wp_send_json_error(array('message' => 'Missing required fields'));
    }

    $funnel_type = 'course_purchase';
    if ($coupon === 'HUSTLE100' || $price <= 0.01) {
        $funnel_type = 'course_coupon';
    }

    global $wpdb;
    $table = $wpdb->prefix . 'lead_submissions';
    $wpdb->insert(
        $table,
        array(
            'first_name' => trim($first_name . ' ' . $last_name),
            'email' => $email,
            'business_type' => $country,
            'funnel_type' => $funnel_type,
            'notes' => wp_json_encode(array(
                'coupon' => $coupon,
                'payment_method' => $payment_method,
                'is_gift' => $is_gift,
                'price' => $price,
            )),
            'submitted_at' => current_time('mysql')
        )
    );

    $links = sriii_get_course_payment_links();
    $redirect = ($funnel_type === 'course_coupon') ? $links['coupon'] : $links['standard'];

    wp_send_json_success(array(
        'redirect' => $redirect,
        'enrollment_id' => $wpdb->insert_id
    ));
}

// Email Templates Admin Page
function sriii_render_email_templates_page() {
    if (!current_user_can('manage_options')) {
        return;
    }

    // Handle form submissions
    if (isset($_POST['sriii_save_template'])) {
        check_admin_referer('sriii-template-action');
        
        global $wpdb;
        $table = $wpdb->prefix . 'email_templates';
        
        $data = array(
            'name' => sanitize_text_field($_POST['template_name']),
            'slug' => sanitize_title($_POST['template_slug']),
            'subject' => sanitize_text_field($_POST['template_subject']),
            'body' => sanitize_textarea_field($_POST['template_body']),
            'placeholders' => sanitize_text_field($_POST['template_placeholders']),
            'active' => isset($_POST['template_active']) ? 1 : 0
        );
        
        if (!empty($_POST['template_id'])) {
            $wpdb->update($table, $data, array('id' => intval($_POST['template_id'])));
            echo '<div class="notice notice-success"><p>Template updated successfully!</p></div>';
        } else {
            $wpdb->insert($table, $data);
            echo '<div class="notice notice-success"><p>Template created successfully!</p></div>';
        }
    }
    
    if (isset($_GET['delete']) && check_admin_referer('sriii-delete-template-' . $_GET['delete'])) {
        global $wpdb;
        $wpdb->delete($wpdb->prefix . 'email_templates', array('id' => intval($_GET['delete'])));
        echo '<div class="notice notice-success"><p>Template deleted!</p></div>';
    }

    global $wpdb;
    $templates = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}email_templates ORDER BY name ASC", ARRAY_A);
    
    $edit_template = null;
    if (isset($_GET['edit'])) {
        $edit_template = $wpdb->get_row($wpdb->prepare("SELECT * FROM {$wpdb->prefix}email_templates WHERE id = %d", intval($_GET['edit'])), ARRAY_A);
    }

    ?>
    <div class="wrap">
        <h1>Email Templates</h1>
        
        <div style="display:grid; grid-template-columns: 1fr 2fr; gap:20px; margin-top:20px;">
            <!-- Template List -->
            <div style="background:#fff; padding:15px; border:1px solid #e5e7eb; border-radius:8px;">
                <h2 style="margin-top:0;">Templates</h2>
                <div>
                    <?php foreach ($templates as $tpl): ?>
                        <div style="padding:10px; border-bottom:1px solid #f0f0f0; display:flex; justify-content:space-between; align-items:center;">
                            <div>
                                <strong><?php echo esc_html($tpl['name']); ?></strong>
                                <br><small style="color:#666;"><?php echo esc_html($tpl['slug']); ?></small>
                            </div>
                            <div>
                                <a href="<?php echo esc_url(add_query_arg('edit', $tpl['id'])); ?>" class="button button-small">Edit</a>
                                <a href="<?php echo esc_url(wp_nonce_url(add_query_arg('delete', $tpl['id']), 'sriii-delete-template-' . $tpl['id'])); ?>" 
                                   onclick="return confirm('Delete this template?');" class="button button-small">Delete</a>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
                <p style="margin-top:15px;">
                    <a href="<?php echo esc_url(remove_query_arg('edit')); ?>" class="button">+ New Template</a>
                </p>
            </div>
            
            <!-- Template Editor -->
            <div style="background:#fff; padding:20px; border:1px solid #e5e7eb; border-radius:8px;">
                <h2 style="margin-top:0;"><?php echo $edit_template ? 'Edit Template' : 'New Template'; ?></h2>
                
                <form method="post">
                    <?php wp_nonce_field('sriii-template-action'); ?>
                    <?php if ($edit_template): ?>
                        <input type="hidden" name="template_id" value="<?php echo esc_attr($edit_template['id']); ?>">
                    <?php endif; ?>
                    
                    <table class="form-table">
                        <tr>
                            <th><label for="template_name">Template Name</label></th>
                            <td><input type="text" id="template_name" name="template_name" class="regular-text" 
                                value="<?php echo esc_attr($edit_template['name'] ?? ''); ?>" required></td>
                        </tr>
                        <tr>
                            <th><label for="template_slug">Slug</label></th>
                            <td><input type="text" id="template_slug" name="template_slug" class="regular-text" 
                                value="<?php echo esc_attr($edit_template['slug'] ?? ''); ?>" required>
                                <p class="description">Unique identifier (e.g., welcome_email)</p>
                            </td>
                        </tr>
                        <tr>
                            <th><label for="template_subject">Email Subject</label></th>
                            <td><input type="text" id="template_subject" name="template_subject" class="regular-text" 
                                value="<?php echo esc_attr($edit_template['subject'] ?? ''); ?>" required></td>
                        </tr>
                        <tr>
                            <th><label for="template_body">Email Body</label></th>
                            <td><textarea id="template_body" name="template_body" rows="12" class="large-text" required><?php 
                                echo esc_textarea($edit_template['body'] ?? ''); 
                            ?></textarea>
                            <p class="description">Use placeholders like {{first_name}}, {{email}}, etc.</p>
                            </td>
                        </tr>
                        <tr>
                            <th><label for="template_placeholders">Available Placeholders</label></th>
                            <td><input type="text" id="template_placeholders" name="template_placeholders" class="regular-text" 
                                value="<?php echo esc_attr($edit_template['placeholders'] ?? ''); ?>">
                                <p class="description">Comma-separated (e.g., first_name, email, phone)</p>
                            </td>
                        </tr>
                        <tr>
                            <th><label for="template_active">Active</label></th>
                            <td>
                                <label>
                                    <input type="checkbox" id="template_active" name="template_active" value="1" 
                                        <?php checked(!empty($edit_template['active']) ? $edit_template['active'] : 1, 1); ?>>
                                    Enable this template
                                </label>
                            </td>
                        </tr>
                    </table>
                    
                    <p class="submit">
                        <button type="submit" name="sriii_save_template" class="button button-primary">Save Template</button>
                        <?php if ($edit_template): ?>
                            <a href="<?php echo esc_url(remove_query_arg('edit')); ?>" class="button">Cancel</a>
                        <?php endif; ?>
                    </p>
                </form>
            </div>
        </div>
    </div>
    <?php
}

// AJAX: Send email from dashboard
add_action('wp_ajax_sriii_dashboard_send_email', 'sriii_dashboard_send_email');
function sriii_dashboard_send_email() {
    check_ajax_referer('sriii-dashboard-email', 'nonce');
    
    if (!current_user_can('manage_options')) {
        wp_send_json_error(array('message' => 'Unauthorized'));
    }
    
    $template_id = intval($_POST['template_id'] ?? 0);
    $recipient = sanitize_email($_POST['recipient'] ?? '');
    $placeholders = json_decode(stripslashes($_POST['placeholders'] ?? '{}'), true);
    
    if (empty($template_id) || empty($recipient)) {
        wp_send_json_error(array('message' => 'Missing required fields'));
    }
    
    global $wpdb;
    $template = $wpdb->get_row(
        $wpdb->prepare(
            "SELECT * FROM {$wpdb->prefix}email_templates WHERE id = %d AND active = 1",
            $template_id
        ),
        ARRAY_A
    );
    
    if (!$template) {
        wp_send_json_error(array('message' => 'Template not found'));
    }
    
    $subject = $template['subject'];
    $body = $template['body'];
    
    foreach ($placeholders as $key => $value) {
        $subject = str_replace('{{' . $key . '}}', $value, $subject);
        $body = str_replace('{{' . $key . '}}', $value, $body);
    }
    
    $headers = array(
        'Content-Type: text/plain; charset=UTF-8',
        'From: SRIII Consulting <sriiiconsulting.no.reply@gmail.com>'
    );
    
    $result = wp_mail($recipient, $subject, $body, $headers);
    
    $wpdb->insert(
        $wpdb->prefix . 'email_logs',
        array(
            'recipient_email' => $recipient,
            'template_id' => $template_id,
            'subject' => $subject,
            'status' => $result ? 'sent' : 'failed',
            'error_message' => $result ? null : 'wp_mail returned false',
            'sent_at' => current_time('mysql')
        )
    );
    
    if ($result) {
        wp_send_json_success(array('message' => 'Email sent successfully!'));
    } else {
        wp_send_json_error(array('message' => 'Failed to send email. Check email configuration.'));
    }
}

// AJAX: Bulk send emails
add_action('wp_ajax_sriii_bulk_send_email', 'sriii_bulk_send_email');
function sriii_bulk_send_email() {
    check_ajax_referer('sriii-dashboard-email', 'nonce');
    
    if (!current_user_can('manage_options')) {
        wp_send_json_error(array('message' => 'Unauthorized'));
    }
    
    $template_id = intval($_POST['template_id'] ?? 0);
    $recipients = json_decode(stripslashes($_POST['recipients'] ?? '[]'), true);
    
    if (empty($template_id) || empty($recipients) || !is_array($recipients)) {
        wp_send_json_error(array('message' => 'Missing required fields'));
    }
    
    global $wpdb;
    $template = $wpdb->get_row(
        $wpdb->prepare(
            "SELECT * FROM {$wpdb->prefix}email_templates WHERE id = %d AND active = 1",
            $template_id
        ),
        ARRAY_A
    );
    
    if (!$template) {
        wp_send_json_error(array('message' => 'Template not found'));
    }
    
    $sent = 0;
    $failed = 0;
    
    foreach ($recipients as $recipient) {
        $email = sanitize_email($recipient);
        if (!is_email($email)) {
            $failed++;
            continue;
        }
        
        $subject = $template['subject'];
        $body = $template['body'];
        
        $subject = str_replace('{{email}}', $email, $subject);
        $body = str_replace('{{email}}', $email, $body);
        $body = str_replace('{{first_name}}', 'Subscriber', $body);
        
        $headers = array(
            'Content-Type: text/plain; charset=UTF-8',
            'From: SRIII Consulting <sriiiconsulting.no.reply@gmail.com>'
        );
        
        $result = wp_mail($email, $subject, $body, $headers);
        
        $wpdb->insert(
            $wpdb->prefix . 'email_logs',
            array(
                'recipient_email' => $email,
                'template_id' => $template_id,
                'subject' => $subject,
                'status' => $result ? 'sent' : 'failed',
                'error_message' => $result ? null : 'wp_mail returned false',
                'sent_at' => current_time('mysql')
            )
        );
        
        if ($result) {
            $sent++;
        } else {
            $failed++;
        }
        
        usleep(100000);
    }
    
    wp_send_json_success(array(
        'message' => "Sent {$sent} emails successfully. {$failed} failed.",
        'sent' => $sent,
        'failed' => $failed
    ));
}

/**
 * LEAD SCORING SYSTEM
 * Score leads based on engagement and funnel type
 */

function sriii_calculate_lead_score($lead_id) {
    global $wpdb;
    $lead_table = $wpdb->prefix . 'lead_submissions';
    $booking_table = $wpdb->prefix . 'booking_submissions';
    
    $lead = $wpdb->get_row($wpdb->prepare("SELECT * FROM $lead_table WHERE id = %d", $lead_id));
    if (!$lead) return 0;
    
    $score = 0;
    
    // Base score by funnel type
    $funnel_scores = array(
        'toolkit' => 10,
        'consultation' => 25,
        'booking' => 50,
        'newsletter' => 5,
        'fifa_guide' => 10,
        'contact' => 15
    );
    
    $score += isset($funnel_scores[$lead->funnel_type]) ? $funnel_scores[$lead->funnel_type] : 5;
    
    // Email engagement
    if ($lead->email_opened) $score += 10;
    if ($lead->email_sent) $score += 5;
    
    // Check if lead has a booking
    $booking = $wpdb->get_var($wpdb->prepare(
        "SELECT id FROM $booking_table WHERE email = %s LIMIT 1",
        $lead->email
    ));
    if ($booking) $score += 30;
    
    // Check if phone is provided (shows higher intent)
    if (!empty($lead->phone)) $score += 5;
    
    // Check if company is provided (B2B intent)
    if (!empty($lead->company)) $score += 5;
    
    // Recency bonus (last 7 days)
    $submitted_time = strtotime($lead->submitted_at);
    $days_old = (time() - $submitted_time) / 86400;
    if ($days_old < 7) $score += 10;
    elseif ($days_old < 30) $score += 5;
    
    // Update lead score
    $wpdb->update(
        $lead_table,
        array('lead_score' => $score),
        array('id' => $lead_id)
    );
    
    return $score;
}

// Hook into lead creation to calculate score
add_action('sriii_lead_created', 'sriii_calculate_lead_score');
/**
 * LEAD SCORING ADMIN PAGE
 */

function sriii_render_lead_scoring_page() {
    if (!current_user_can('manage_options')) {
        return;
    }

    global $wpdb;
    $lead_table = $wpdb->prefix . 'lead_submissions';
    
    // Get top leads by score
    $top_leads = $wpdb->get_results("
        SELECT id, first_name, email, funnel_type, lead_score, email_sent, email_opened, submitted_at
        FROM $lead_table
        ORDER BY lead_score DESC
        LIMIT 20
    ");
    
    // Get scoring breakdown
    $scoring_stats = $wpdb->get_results("
        SELECT 
            funnel_type,
            COUNT(*) as total,
            AVG(lead_score) as avg_score,
            MAX(lead_score) as max_score,
            MIN(lead_score) as min_score
        FROM $lead_table
        GROUP BY funnel_type
    ");
    
    // Calculate total stats
    $total_leads = $wpdb->get_var("SELECT COUNT(*) FROM $lead_table");
    $avg_score = $wpdb->get_var("SELECT AVG(lead_score) FROM $lead_table");
    $hot_leads = $wpdb->get_var("SELECT COUNT(*) FROM $lead_table WHERE lead_score >= 40");
    $warm_leads = $wpdb->get_var("SELECT COUNT(*) FROM $lead_table WHERE lead_score >= 20 AND lead_score < 40");
    $cold_leads = $wpdb->get_var("SELECT COUNT(*) FROM $lead_table WHERE lead_score < 20");
    
    ?>
    <div class="wrap">
        <h1>Lead Scoring Dashboard</h1>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin: 20px 0;">
            <div style="background: white; padding: 20px; border-radius: 5px; box-shadow: 0 1px 1px rgba(0,0,0,0.1);">
                <div style="font-size: 14px; color: #666;">Total Leads</div>
                <div style="font-size: 32px; font-weight: bold; color: #333;"><?php echo $total_leads; ?></div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 5px; box-shadow: 0 1px 1px rgba(0,0,0,0.1);">
                <div style="font-size: 14px; color: #666;">Average Score</div>
                <div style="font-size: 32px; font-weight: bold; color: #333;"><?php echo round($avg_score, 1); ?></div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 5px; box-shadow: 0 1px 1px rgba(0,0,0,0.1);">
                <div style="font-size: 14px; color: #666;">🔥 Hot Leads (40+)</div>
                <div style="font-size: 32px; font-weight: bold; color: #d32f2f;"><?php echo $hot_leads; ?></div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 5px; box-shadow: 0 1px 1px rgba(0,0,0,0.1);">
                <div style="font-size: 14px; color: #666;">🟡 Warm Leads (20-39)</div>
                <div style="font-size: 32px; font-weight: bold; color: #f57c00;"><?php echo $warm_leads; ?></div>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 5px; box-shadow: 0 1px 1px rgba(0,0,0,0.1);">
                <div style="font-size: 14px; color: #666;">❄️ Cold Leads (<20)</div>
                <div style="font-size: 32px; font-weight: bold; color: #1976d2;"><?php echo $cold_leads; ?></div>
            </div>
        </div>
        
        <h2>Score Breakdown by Funnel Type</h2>
        <table class="widefat">
            <thead>
                <tr>
                    <th>Funnel Type</th>
                    <th>Total Leads</th>
                    <th>Avg Score</th>
                    <th>Max Score</th>
                    <th>Min Score</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($scoring_stats as $stat): ?>
                <tr>
                    <td><?php echo ucfirst($stat->funnel_type); ?></td>
                    <td><?php echo $stat->total; ?></td>
                    <td><?php echo round($stat->avg_score, 1); ?></td>
                    <td><?php echo $stat->max_score; ?></td>
                    <td><?php echo $stat->min_score; ?></td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
        
        <h2>Top 20 Leads by Score</h2>
        <table class="widefat">
            <thead>
                <tr>
                    <th>Score</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Funnel Type</th>
                    <th>Email Sent</th>
                    <th>Opened</th>
                    <th>Submitted</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($top_leads as $lead): ?>
                <tr style="<?php echo $lead->lead_score >= 40 ? 'background: #ffebee;' : ($lead->lead_score >= 20 ? 'background: #fff3e0;' : ''); ?>">
                    <td>
                        <strong style="
                            padding: 5px 10px;
                            border-radius: 20px;
                            background: <?php echo $lead->lead_score >= 40 ? '#d32f2f' : ($lead->lead_score >= 20 ? '#f57c00' : '#1976d2'); ?>;
                            color: white;
                        "><?php echo $lead->lead_score; ?></strong>
                    </td>
                    <td><?php echo esc_html($lead->first_name); ?></td>
                    <td><?php echo esc_html($lead->email); ?></td>
                    <td><span style="background: #e8f5e9; padding: 3px 8px; border-radius: 3px;"><?php echo ucfirst($lead->funnel_type); ?></span></td>
                    <td><?php echo $lead->email_sent ? '✓' : '✗'; ?></td>
                    <td><?php echo $lead->email_opened ? '✓' : '✗'; ?></td>
                    <td><?php echo date('M d, Y', strtotime($lead->submitted_at)); ?></td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
        
        <h3>Scoring System Explanation</h3>
        <ul style="background: white; padding: 20px; border-radius: 5px; margin-top: 20px;">
            <li><strong>Toolkit Download:</strong> +10 points base</li>
            <li><strong>Consultation Request:</strong> +25 points base</li>
            <li><strong>Booking:</strong> +50 points base</li>
            <li><strong>Newsletter:</strong> +5 points base</li>
            <li><strong>Email Opened:</strong> +10 points</li>
            <li><strong>Email Sent:</strong> +5 points</li>
            <li><strong>Has Booking:</strong> +30 points</li>
            <li><strong>Has Phone Number:</strong> +5 points</li>
            <li><strong>Has Company:</strong> +5 points</li>
            <li><strong>Submitted Last 7 Days:</strong> +10 points</li>
            <li><strong>Submitted 7-30 Days Ago:</strong> +5 points</li>
        </ul>
    </div>
    <?php
}

/**
 * CHAT WIDGET INTEGRATION
 * Real-time chat support for visitors
 */

function sriii_render_chat_widget_page() {
    if (!current_user_can('manage_options')) {
        return;
    }

    // Handle form submission
    if (isset($_POST['sriii_save_chat_settings'])) {
        check_admin_referer('sriii_chat_widget_nonce');
        
        $widget_enabled = isset($_POST['sriii_chat_enabled']) ? 1 : 0;
        $widget_type = sanitize_text_field($_POST['sriii_chat_type'] ?? 'tidio');
        $widget_id = sanitize_text_field($_POST['sriii_chat_id'] ?? '');
        
        update_option('sriii_chat_enabled', $widget_enabled);
        update_option('sriii_chat_type', $widget_type);
        update_option('sriii_chat_id', $widget_id);
        
        echo '<div class="notice notice-success"><p>Chat widget settings saved!</p></div>';
    }

    $chat_enabled = get_option('sriii_chat_enabled', 0);
    $chat_type = get_option('sriii_chat_type', 'tidio');
    $chat_id = get_option('sriii_chat_id', '');
    ?>
    <div class="wrap">
        <h1>Chat Widget Setup</h1>
        
        <div style="background: white; padding: 20px; border-radius: 5px; max-width: 800px; margin-top: 20px;">
            <h2>Real-Time Chat Support</h2>
            <p>Add a live chat widget to your site for real-time visitor support.</p>
            
            <form method="POST">
                <?php wp_nonce_field('sriii_chat_widget_nonce'); ?>
                
                <table class="form-table">
                    <tr>
                        <th><label for="sriii_chat_enabled">Enable Chat Widget</label></th>
                        <td>
                            <input type="checkbox" id="sriii_chat_enabled" name="sriii_chat_enabled" value="1" <?php checked($chat_enabled, 1); ?> />
                            <p class="description">Check to enable live chat on your site</p>
                        </td>
                    </tr>
                    
                    <tr>
                        <th><label for="sriii_chat_type">Chat Widget Type</label></th>
                        <td>
                            <select id="sriii_chat_type" name="sriii_chat_type">
                                <option value="custom" <?php selected($chat_type, 'custom'); ?>>Custom Script (Recommended)</option>
                                <option value="tidio" <?php selected($chat_type, 'tidio'); ?>>Tidio (Paid)</option>
                                <option value="drift" <?php selected($chat_type, 'drift'); ?>>Drift (Paid)</option>
                                <option value="intercom" <?php selected($chat_type, 'intercom'); ?>>Intercom (Paid)</option>
                            </select>
                            <p class="description">Choose your chat widget provider</p>
                        </td>
                    </tr>
                    
                    <tr>
                        <th><label for="sriii_chat_id">Widget Script / Code</label></th>
                        <td>
                            <textarea id="sriii_chat_id" name="sriii_chat_id" rows="8" style="width: 100%; max-width: 600px; font-family: monospace; font-size: 12px;"><?php echo esc_textarea($chat_id); ?></textarea>
                            <p class="description">
                                <strong>For Custom Script:</strong> Paste your complete chat widget code here (including &lt;script&gt; tags)<br>
                                <strong>For Tidio/Drift/Intercom:</strong> Enter just the Widget ID/API key
                            </p>
                        </td>
                    </tr>
                </table>
                
                <p><?php submit_button('Save Chat Settings'); ?></p>
            </form>
        </div>
        
        <div style="background: #f0f5ff; padding: 20px; border-radius: 5px; max-width: 800px; margin-top: 20px;">
            <h3>How to Set Up Each Provider</h3>
            
            <details open style="margin-bottom: 15px;">
                <summary style="cursor: pointer; font-weight: bold; color: #0052CC;">✓ Custom Script (Recommended - Free)</summary>
                <div style="padding: 10px 0; border-top: 1px solid #ddd; margin-top: 10px;">
                    <p><strong>Use any free or custom chat widget:</strong></p>
                    <ol>
                        <li>Choose a free chat service like:
                            <ul>
                                <li><strong>Tawk.to</strong> (100% free forever) - <a href="https://tawk.to" target="_blank">tawk.to</a></li>
                                <li><strong>Crisp</strong> (free basic plan) - <a href="https://crisp.chat" target="_blank">crisp.chat</a></li>
                                <li><strong>JivoChat</strong> (free for 5 agents) - <a href="https://jivochat.com" target="_blank">jivochat.com</a></li>
                            </ul>
                        </li>
                        <li>Sign up and get your widget code</li>
                        <li>Copy the entire <code>&lt;script&gt;</code> tag</li>
                        <li>Paste it in the "Widget Script / Code" field above</li>
                        <li>Enable widget and save</li>
                    </ol>
                    <p style="background: #e8f5e9; padding: 10px; border-radius: 5px; margin-top: 10px;">
                        <strong>Example:</strong> Tawk.to gives you code like:<br>
                        <code>&lt;script type="text/javascript"&gt;<br>
                        var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();<br>
                        (function(){...<br>
                        })();<br>
                        &lt;/script&gt;</code>
                    </p>
                </div>
            </details>
            
            <details style="margin-bottom: 15px;">
                <summary style="cursor: pointer; font-weight: bold;">Tidio (Paid - $19/mo)</summary>
                <div style="padding: 10px 0; border-top: 1px solid #ddd; margin-top: 10px;">
                    <ol>
                        <li>Go to <a href="https://tidio.com" target="_blank">tidio.com</a></li>
                        <li>Sign up for account (free trial, then $19/mo)</li>
                        <li>Add your website domain</li>
                        <li>In Tidio dashboard, go to Settings → Channels</li>
                        <li>Copy your Chat Widget ID (looks like: <code>XXXXXXXXXXXXXXXXXXXXXXXX</code>)</li>
                        <li>Paste ID in field above and enable widget</li>
                    </ol>
                </div>
            </details>
            
            <details style="margin-bottom: 15px;">
                <summary style="cursor: pointer; font-weight: bold;">Drift (Paid - $2,500/mo)</summary>
                <div style="padding: 10px 0; border-top: 1px solid #ddd; margin-top: 10px;">
                    <ol>
                        <li>Sign up at <a href="https://drift.com" target="_blank">drift.com</a></li>
                        <li>Go to Settings → Installation</li>
                        <li>Copy your Organization ID</li>
                        <li>Paste ID above and enable widget</li>
                    </ol>
                </div>
            </details>
            
            <details style="margin-bottom: 15px;">
                <summary style="cursor: pointer; font-weight: bold;">Intercom (Paid - $74/mo)</summary>
                <div style="padding: 10px 0; border-top: 1px solid #ddd; margin-top: 10px;">
                    <ol>
                        <li>Sign up at <a href="https://intercom.com" target="_blank">intercom.com</a></li>
                        <li>Go to Settings → Installation</li>
                        <li>Copy your App ID</li>
                        <li>Paste ID above and enable widget</li>
                    </ol>
                </div>
            </details>
        </div>
        
        <div style="background: #f5fff5; padding: 20px; border-radius: 5px; max-width: 800px; margin-top: 20px;">
            <h3>✓ Benefits of Live Chat</h3>
            <ul>
                <li>Instant visitor support (increases conversions)</li>
                <li>Real-time lead qualification</li>
                <li>Answer questions before booking</li>
                <li>Capture emails from chat conversations</li>
                <li>Build relationships with prospects</li>
                <li>Track chat analytics and ROI</li>
            </ul>
        </div>
    </div>
    <?php
}

// Load chat widget on frontend
add_action('wp_footer', function() {
    $chat_enabled = get_option('sriii_chat_enabled', 0);
    $chat_type = get_option('sriii_chat_type', 'tidio');
    $chat_id = get_option('sriii_chat_id', '');
    
    if (!$chat_enabled || empty($chat_id)) {
        return;
    }
    
    switch ($chat_type) {
        case 'tidio':
            ?>
            <!-- Tidio Chat Widget -->
            <script src="//code.tidio.co/<?php echo esc_attr($chat_id); ?>.js"></script>
            <?php
            break;
            
        case 'drift':
            ?>
            <!-- Drift Chat Widget -->
            <script>
              "use strict";
              !function() {
                var t = window.driftt = window.drift = window.drift || [];
                if (!t.init) {
                  if (t.invoked) return void (window.console && console.error && console.error("Drift snippet included twice."));
                  t.invoked = !0;
                  var e = {
                    loadScript: function(t, e) {
                      var r = document.createElement("script");
                      r.type = "text/javascript";
                      r.async = !0;
                      r.src = t;
                      var a = document.getElementsByTagName("script")[0];
                      a.parentNode.insertBefore(r, a);
                    },
                    invoked: !1,
                    methods: ["identify", "config", "track", "reset", "ready", "remove", "showMessage", "openChat", "closeChat"],
                    factory: function(e) {
                      return function() {
                        var r = Array.prototype.slice.call(arguments);
                        return r.unshift(e), t.push(r), t;
                      };
                    }
                  };
                  for (var r = 0; r < e.methods.length; r++) {
                    var a = e.methods[r];
                    e[a] = e.factory(a);
                  }
                  e.loadScript("https://js.driftt.com/include/<?php echo esc_attr($chat_id); ?>.js");
                  var i = document.createElement("div");
                  i.id = "drift-frame-controller";
                  document.body.appendChild(i);
                  t.ready = function(t) {
                    t();
                  };
                  t.removeExternalMessages = function() {};
                  t.showMessage = function(t) {};
                  t.config = function(t) {
                    this.invoked = !0;
                  };
                  t.init = function() {
                    e.loadScript("https://js.driftt.com/include/<?php echo esc_attr($chat_id); ?>.js");
                  };
                }
              }();
            </script>
            <?php
            break;
            
        case 'intercom':
            ?>
            <!-- Intercom Chat Widget -->
            <script>
              window.intercomSettings = {
                api_base: "https://api-iam.intercom.io",
                app_id: "<?php echo esc_attr($chat_id); ?>"
              };
            </script>
            <script>
              (function(){var w=window;var ic=w.Intercom;if(typeof ic==="function"){ic('reattach_activator');ic('update',w.intercomSettings);}else{var d=document;var i=function(){i.c(arguments);};i.q=[];i.c=function(args){i.q.push(args);};w.Intercom=i;function l(){var s=d.createElement('script');s.type='text/javascript';s.async=true;s.src='https://widget.intercom.io/widget/' + "<?php echo esc_attr($chat_id); ?>";var x=d.getElementsByTagName('script')[0];x.parentNode.insertBefore(s,x);}if(w.attachEvent){w.attachEvent('onload',l);}else{w.addEventListener('load',l,false);}}})();
            </script>
            <?php
            break;
            
        case 'custom':
            // Output custom script
            echo $chat_id;
            break;
    }
});
