<?php
/**
 * Template Name: Knowledge Hub
 *
 * Resource center with search, filters, featured, and downloads
 *
 * @package SRIII_Consulting
 */

get_header();
?>

<!-- Page Header -->
<section class="page-header knowledge-hub-header" style="background: #ffffff; padding: 4rem 0;">
    <div class="container" style="text-align: center;">

        <!-- Center Card Wrapper -->
        <div class="knowledge-hub-header-card" style="
            max-width: 1000px;
            margin: 0 auto;
            background: linear-gradient(180deg, #ffffffff 0%, #c8cacdff 100%);
            padding: 4rem 2rem;
            border-radius: 20px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.05);
        ">

            <h1 style="
                font-size: 3rem;
                margin-bottom: 1rem;
                font-weight: 800;
                color: #3B82F6;
            ">
                SriiiConsulting Knowledge Hub
            </h1>

            <p style="
                font-size: 1.25rem;
                opacity: 0.9;
                max-width: 700px;
                margin: 0 auto;
                color: #374151;
            ">
                Tools to help entrepreneurs focus, grow, and build without burnout.
            </p>

        </div>

    </div>
</section>

<!-- Filters -->
<section style="padding: 2rem 0; background: white; border-bottom: 1px solid var(--border-color);">
    <div class="container">
        <div class="hub-filters" style="display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; align-items: center;">
            <span style="font-weight: 600; color: var(--text-medium);">Filter by:</span>
            <button class="filter-btn active" data-filter="all" style="padding: 0.5rem 1.5rem; border: 2px solid var(--primary-color); background: var(--primary-color); color: white; border-radius: 50px; cursor: pointer; transition: var(--transition);">All Resources</button>
            <button class="filter-btn" data-filter="toolkit" style="padding: 0.5rem 1.5rem; border: 2px solid var(--border-color); background: white; color: var(--text-dark); border-radius: 50px; cursor: pointer; transition: var(--transition);">Toolkits</button>
            <button class="filter-btn" data-filter="guide" style="padding: 0.5rem 1.5rem; border: 2px solid var(--border-color); background: white; color: var(--text-dark); border-radius: 50px; cursor: pointer; transition: var(--transition);">Guides</button>
            <button class="filter-btn" data-filter="template" style="padding: 0.5rem 1.5rem; border: 2px solid var(--border-color); background: white; color: var(--text-dark); border-radius: 50px; cursor: pointer; transition: var(--transition);">Templates</button>
            <button class="filter-btn" data-filter="checklist" style="padding: 0.5rem 1.5rem; border: 2px solid var(--border-color); background: white; color: var(--text-dark); border-radius: 50px; cursor: pointer; transition: var(--transition);">Checklists</button>
            <button class="filter-btn" data-filter="grant" style="padding: 0.5rem 1.5rem; border: 2px solid var(--border-color); background: white; color: var(--text-dark); border-radius: 50px; cursor: pointer; transition: var(--transition);">Grant Resources</button>
            <button class="filter-btn" data-filter="success-story" style="padding: 0.5rem 1.5rem; border: 2px solid var(--border-color); background: white; color: var(--text-dark); border-radius: 50px; cursor: pointer; transition: var(--transition);">Success Stories</button>
        </div>
    </div>
</section>

<?php
// Featured resources (curated list — each card has its own distinct image)
$docs_base = get_stylesheet_directory_uri() . '/docs/';
$img_base = get_stylesheet_directory_uri() . '/images/knowledge-hub/';
// 3 local images from images/knowledge-hub
$kh_img1 = $img_base . '5D0A1715 (3).JPG';
$kh_img2 = $img_base . '5D0A1707 (2).JPG';
$kh_img3 = $img_base . 'Screenshot 2025-11-04 143533.png';
// 4 Unsplash images — Black entrepreneurs & professionals (wocintechchat, etc.)
$splash1 = 'https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=1200&q=80'; // Office, Black women in business (wocintechchat)
$splash2 = 'https://images.unsplash.com/photo-1573164574144-649081e9421a?auto=format&fit=crop&w=1200&q=80'; // Woman of colour, entrepreneur, UX designer (wocintechchat)
$splash3 = 'https://images.unsplash.com/photo-1573164574397-dd250bc8a598?auto=format&fit=crop&w=1200&q=80'; // Black professional (wocintechchat)
$splash4 = 'https://images.unsplash.com/photo-1573164713619-24c711fe7878?auto=format&fit=crop&w=1200&q=80'; // Black professional in tech (wocintechchat)
$featured_resources_static = array(
    array(
        'title' => 'Hustle Smarter in 2025 Toolkit',
        'type' => 'Template + Guide',
        'author' => 'Samuel Reed, III',
        'description' => 'Get focused with this annual planning tool — built for side hustlers and entrepreneurs who want aligned, sustainable growth.',
        'cta' => 'Download Toolkit',
        // Map to existing toolkit PDF to avoid 404s
        'link' => $docs_base . 'toolkit.pdf',
        'external' => false,
        'image' => $kh_img1,
        'filter' => 'toolkit',
    ),
    array(
        'title' => 'Shorty Business Action Plan',
        'type' => 'Action Template',
        'author' => 'SriiiConsulting Team',
        'description' => 'A lean, fast-start template to help you clarify your goals, identify your offer, and take action — whether you\'re starting out or scaling up.',
        'cta' => 'Download Now',
        'link' => $docs_base . 'SriiiConsulting Shorty Bus Action Plan.pdf',
        'external' => false,
        'image' => $kh_img2,
        'filter' => 'template',
    ),
    array(
        'title' => 'Smart Hustler Assessment',
        'type' => 'Interactive Tool',
        'author' => 'SriiiConsulting',
        'description' => 'Are you aligned or just busy? Reflect on your habits, structure, and mindset — and get a personalized Hustler Score to help you grow without burnout.',
        'cta' => 'Take the Free Assessment',
        'link' => 'https://smart-hustler.vercel.app',
        'external' => true,
        'image' => $kh_img3,
        'filter' => 'template',
    ),
    array(
        'title' => 'Grant Strategy One-Pager',
        'type' => 'PDF Resource',
        'author' => 'SriiiConsulting Grant Support',
        'description' => 'Get grant-ready. Use this guide to clarify your impact, align with funder goals, and write stronger grant applications for your business or organization.',
        'cta' => 'Download One-Pager',
        // Match actual filename in /docs to avoid broken link
        'link' => $docs_base . 'Grants one pager  (1).pdf',
        'external' => false,
        'image' => $splash1,
        'filter' => 'grant',
    ),
    array(
        'title' => '10 Financial Tips You Can Actually Use',
        'type' => 'Quick Read',
        'author' => 'SriiiConsulting Financial Readiness Series',
        'description' => 'From tracking to pricing, these real-world financial tips will help you tighten up your money game without overwhelm.',
        'cta' => 'Download Now',
        // Temporarily point to existing toolkit PDF so this CTA works
        'link' => $docs_base . 'toolkit.pdf',
        'external' => false,
        'image' => $splash2,
        'filter' => 'guide',
    ),
    array(
        'title' => 'Business Coaching Toolkit (Full Focus Certified)',
        'type' => 'Strategy One-Pager',
        'author' => 'Coach Reed',
        'description' => 'From vision to action steps, this tool supports solopreneurs and founders using the Full Focus system. Great for time audits, goals, and weekly wins.',
        'cta' => 'Grab the One-Pager',
        // Map to existing capabilities one-pager to avoid 404s
        'link' => $docs_base . 'Copy of sriiiconsulting one pager capabilities  2025.pdf',
        'external' => false,
        'image' => $splash3,
        'filter' => 'template',
    ),
    array(
        'title' => 'Case Study: People\'s Choice Home Care',
        'type' => 'Client Example / Shorty B Plan',
        'author' => 'SriiiConsulting Sample Client Work',
        'description' => 'See how one founder translated vision into a clear, compelling one-page business plan using our tools and coaching support.',
        'cta' => 'Read Case Study',
        // Point to existing Shorty plan PDF until dedicated case study asset is added
        'link' => $docs_base . 'SriiiConsulting Shorty Bus Action Plan.pdf',
        'external' => false,
        'image' => $splash4,
        'filter' => 'success-story',
    ),
);
?>
<!-- Featured Resources (curated — layout and style preserved) -->
<main class="knowledge-hub-page">
    <section class="knowledge-section knowledge-section--featured">
        <div class="container">
            <h2 class="knowledge-heading">Featured Resources</h2>
            <p class="knowledge-subhead" style="text-align: center; font-size: 1.2rem; color: var(--text-medium); max-width: 700px; margin: -1rem auto 2.5rem;">Tools to help entrepreneurs focus, grow, and build without burnout.</p>

            <div class="knowledge-featured-grid">
                <article class="kh-card is-featured resource-card" data-type="toolkit">
                    <div class="kh-card__image">
                        <img src="/assets/images/knowledge-hub/5D0A1715%20(3).JPG"
                             alt="Hustle Smarter in 2025 Toolkit"
                             loading="lazy"
                             decoding="async">
                    </div>
                    <div class="kh-card__body">
                        <div class="kh-card__meta">
                            <span class="kh-pill">Template + Guide</span>
                            <span class="kh-meta-author">Samuel Reed, III</span>
                        </div>
                        <h3 class="kh-card__title">Hustle Smarter in 2025 Toolkit</h3>
                        <p class="kh-card__description">Get focused with this annual planning tool - built for side hustlers and entrepreneurs who want aligned, sustainable growth.</p>
                        <a href="/assets/docs/toolkit.pdf" download class="kh-cta-btn" style="display: inline-flex; align-items: center; gap: 0.5rem; background-color: transparent; border: 2px solid var(--primary-color); color: var(--primary-color); padding: 0.75rem 1.5rem; border-radius: 50px; font-weight: 600; font-size: 1rem; text-decoration: none; transition: all 0.3s ease; cursor: pointer;">Download Toolkit <span aria-hidden="true">↓</span></a>
                    </div>
                </article>
                <article class="kh-card is-featured resource-card" data-type="template">
                    <div class="kh-card__image"><img src="/assets/images/knowledge-hub/5D0A1707%20(2).JPG" alt="Shorty Business Action Plan" loading="lazy" decoding="async"></div>
                    <div class="kh-card__body"><div class="kh-card__meta"><span class="kh-pill">Action Template</span><span class="kh-meta-author">SriiiConsulting Team</span></div><h3 class="kh-card__title">Shorty Business Action Plan</h3><p class="kh-card__description">A lean, fast-start template to help you clarify your goals, identify your offer, and take action - whether you're starting out or scaling up.</p><a href="/assets/docs/SriiiConsulting%20Shorty%20Bus%20Action%20Plan.pdf" download class="kh-cta-btn" style="display: inline-flex; align-items: center; gap: 0.5rem; background-color: transparent; border: 2px solid var(--primary-color); color: var(--primary-color); padding: 0.75rem 1.5rem; border-radius: 50px; font-weight: 600; font-size: 1rem; text-decoration: none; transition: all 0.3s ease; cursor: pointer;">Download Now <span aria-hidden="true">↓</span></a></div>
                </article>
                <article class="kh-card is-featured resource-card" data-type="template">
                    <div class="kh-card__image"><img src="/assets/images/knowledge-hub/Screenshot%202025-11-04%20143533.png" alt="Smart Hustler Assessment" loading="lazy" decoding="async"></div>
                    <div class="kh-card__body"><div class="kh-card__meta"><span class="kh-pill">Interactive Tool</span><span class="kh-meta-author">SriiiConsulting</span></div><h3 class="kh-card__title">Smart Hustler Assessment</h3><p class="kh-card__description">Are you aligned or just busy? Reflect on your habits, structure, and mindset - and get a personalized Hustler Score to help you grow without burnout.</p><a href="https://smart-hustler.vercel.app" target="_blank" rel="noopener noreferrer" class="kh-cta-btn" style="display: inline-flex; align-items: center; gap: 0.5rem; background-color: transparent; border: 2px solid var(--primary-color); color: var(--primary-color); padding: 0.75rem 1.5rem; border-radius: 50px; font-weight: 600; font-size: 1rem; text-decoration: none; transition: all 0.3s ease; cursor: pointer;">Take the Free Assessment <span aria-hidden="true">→</span></a></div>
                </article>
                <article class="kh-card is-featured resource-card" data-type="grant">
                    <div class="kh-card__image"><img src="https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=1200&q=80" alt="Grant Strategy One-Pager" loading="lazy" decoding="async"></div>
                    <div class="kh-card__body"><div class="kh-card__meta"><span class="kh-pill">PDF Resource</span><span class="kh-meta-author">SriiiConsulting Grant Support</span></div><h3 class="kh-card__title">Grant Strategy One-Pager</h3><p class="kh-card__description">Get grant-ready. Use this guide to clarify your impact, align with funder goals, and write stronger grant applications for your business or organization.</p><a href="/assets/docs/Grants%20one%20pager%20%20(1).pdf" download class="kh-cta-btn" style="display: inline-flex; align-items: center; gap: 0.5rem; background-color: transparent; border: 2px solid var(--primary-color); color: var(--primary-color); padding: 0.75rem 1.5rem; border-radius: 50px; font-weight: 600; font-size: 1rem; text-decoration: none; transition: all 0.3s ease; cursor: pointer;">Download One-Pager <span aria-hidden="true">↓</span></a></div>
                </article>
                <article class="kh-card is-featured resource-card" data-type="guide">
                    <div class="kh-card__image"><img src="https://images.unsplash.com/photo-1573164574144-649081e9421a?auto=format&fit=crop&w=1200&q=80" alt="10 Financial Tips You Can Actually Use" loading="lazy" decoding="async"></div>
                    <div class="kh-card__body"><div class="kh-card__meta"><span class="kh-pill">Quick Read</span><span class="kh-meta-author">SriiiConsulting Financial Readiness Series</span></div><h3 class="kh-card__title">10 Financial Tips You Can Actually Use</h3><p class="kh-card__description">From tracking to pricing, these real-world financial tips will help you tighten up your money game without overwhelm.</p><a href="/assets/docs/toolkit.pdf" download class="kh-cta-btn" style="display: inline-flex; align-items: center; gap: 0.5rem; background-color: transparent; border: 2px solid var(--primary-color); color: var(--primary-color); padding: 0.75rem 1.5rem; border-radius: 50px; font-weight: 600; font-size: 1rem; text-decoration: none; transition: all 0.3s ease; cursor: pointer;">Download Now <span aria-hidden="true">↓</span></a></div>
                </article>
                <article class="kh-card is-featured resource-card" data-type="template">
                    <div class="kh-card__image"><img src="https://images.unsplash.com/photo-1573164574397-dd250bc8a598?auto=format&fit=crop&w=1200&q=80" alt="Business Coaching Toolkit (Full Focus Certified)" loading="lazy" decoding="async"></div>
                    <div class="kh-card__body"><div class="kh-card__meta"><span class="kh-pill">Strategy One-Pager</span><span class="kh-meta-author">Coach Reed</span></div><h3 class="kh-card__title">Business Coaching Toolkit (Full Focus Certified)</h3><p class="kh-card__description">From vision to action steps, this tool supports solopreneurs and founders using the Full Focus system. Great for time audits, goals, and weekly wins.</p><a href="/assets/docs/Copy%20of%20sriiiconsulting%20one%20pager%20capabilities%20%202025.pdf" download class="kh-cta-btn" style="display: inline-flex; align-items: center; gap: 0.5rem; background-color: transparent; border: 2px solid var(--primary-color); color: var(--primary-color); padding: 0.75rem 1.5rem; border-radius: 50px; font-weight: 600; font-size: 1rem; text-decoration: none; transition: all 0.3s ease; cursor: pointer;">Grab the One-Pager <span aria-hidden="true">↓</span></a></div>
                </article>
                <article class="kh-card is-featured resource-card" data-type="success-story">
                    <div class="kh-card__image"><img src="https://images.unsplash.com/photo-1573164713619-24c711fe7878?auto=format&fit=crop&w=1200&q=80" alt="Case Study: People's Choice Home Care" loading="lazy" decoding="async"></div>
                    <div class="kh-card__body"><div class="kh-card__meta"><span class="kh-pill">Client Example / Shorty B Plan</span><span class="kh-meta-author">SriiiConsulting Sample Client Work</span></div><h3 class="kh-card__title">Case Study: People's Choice Home Care</h3><p class="kh-card__description">See how one founder translated vision into a clear, compelling one-page business plan using our tools and coaching support.</p><a href="/assets/docs/SriiiConsulting%20Shorty%20Bus%20Action%20Plan.pdf" download class="kh-cta-btn" style="display: inline-flex; align-items: center; gap: 0.5rem; background-color: transparent; border: 2px solid var(--primary-color); color: var(--primary-color); padding: 0.75rem 1.5rem; border-radius: 50px; font-weight: 600; font-size: 1rem; text-decoration: none; transition: all 0.3s ease; cursor: pointer;">Read Case Study <span aria-hidden="true">↓</span></a></div>
                </article>
            </div>
        </div>
    </section>

    <!-- Shorty Business Action Plan CTA -->
    <section style="padding: 3rem 0; background: #f7f8fb;">
        <div class="container">
            <div class="cta-card" style="background: #b8b9beff; border-radius: 16px; padding: 2.5rem; box-shadow: 0 4px 20px rgba(0,0,0,0.06); display: flex; align-items: center; justify-content: space-between; gap: 2rem; flex-wrap: wrap;">
                <div style="flex: 1; min-width: 300px;">
                    <h3 style="font-size: 1.75rem; font-weight: 800; color: #3B82F6; margin-bottom: 0.75rem;">Shorty Business Action Plan</h3>
                    <p style="font-size: 1rem; color: #6b7280; line-height: 1.6;">
                        A lean, fast-start template to help you clarify your goals, identify your offer, and take action. Whether you’re starting out or scaling up.
                    </p>
                </div>
                <div style="flex-shrink: 0;">
                    <a href="/assets/docs/SriiiConsulting%20Shorty%20Bus%20Action%20Plan.pdf" download class="cta-download-link" style="background: #4c82ff; color: white; border: none; padding: 1rem 1.75rem; border-radius: 10px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 0.5rem; white-space: nowrap; box-shadow: 0 4px 12px rgba(76,130,255,0.28); transition: var(--transition); text-decoration: none;">
                        Download Now <span aria-hidden="true">↓</span>
                    </a>
                </div>
            </div>
        </div>
    </section>

</main>

<!-- Subscribe CTA -->
<section style="padding: 5rem 0; background: linear-gradient(135deg, #c7c9ceff 0%, #e6e6e8ff 100%); color: black; text-align: center;">
    <div class="container">
        <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">Get New Resources Delivered to Your Inbox</h2>
        <p style="font-size: 1.25rem; margin-bottom: 2.5rem; opacity: 0.95; max-width: 600px; margin-left: auto; margin-right: auto;">
            Subscribe to receive new toolkits, guides, and exclusive resources every week
        </p>
        
        <form class="newsletter-subscribe" style="max-width: 500px; margin: 0 auto; display: flex; gap: 0.75rem;">
            <input type="email" name="email" placeholder="Your email address" required style="flex: 1; padding: 1rem 1.5rem; border: none; border-radius: 50px; font-size: 1rem;">
            <button type="submit" class="btn btn-light" style="padding: 1rem 2rem; border-radius: 50px; white-space: nowrap; background: white; color: var(--primary-color); border: none; font-weight: 600; cursor: pointer;">Subscribe</button>
        </form>
        
        <div style="margin-top: 2rem;">
            <a href="/impacts" style="color: blue; text-decoration: underline; opacity: 0.9;">Or join our upcoming workshops and events →</a>
        </div>
    </div>
</section>

<!-- Supabase-managed resources -->
<section style="padding: 3rem 0; background: #fff;">
    <div class="container">
        <h2 style="font-size: 2rem; font-weight: 800; margin-bottom: 1rem; color: #111827;">Latest Resources (Admin Managed)</h2>
        <div id="supabase-resources-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem;"></div>
    </div>
</section>

<!-- Download Modal (Hidden by default) -->
<div id="download-modal" style="display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); z-index: 9999; align-items: center; justify-content: center;">
    <div style="background: white; padding: 3rem; border-radius: 15px; max-width: 500px; width: 90%; position: relative;">
        <button id="close-modal" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-light);">✕</button>
        
        <h3 style="font-size: 1.75rem; margin-bottom: 1rem; text-align: center;">Get Your Free Resource</h3>
        <p style="text-align: center; color: var(--text-medium); margin-bottom: 2rem;">Enter your email to download instantly</p>
        
        <form id="download-form">
            <input type="hidden" name="resource_id" id="resource-id">
            <div style="margin-bottom: 1rem;">
                <input type="text" name="name" placeholder="Your Name" required style="width: 100%; padding: 0.875rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
            </div>
            <div style="margin-bottom: 1.5rem;">
                <input type="email" name="email" placeholder="Your Email" required style="width: 100%; padding: 0.875rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.125rem;">Download Now</button>
        </form>
    </div>
</div>

<!-- Modal for Resource Details -->
<div id="resource-details-modal" style="display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); z-index: 9999; align-items: center; justify-content: center;">
    <div style="background: white; padding: 2rem; border-radius: 15px; max-width: 600px; width: 90%; position: relative; max-height: 90%; overflow-y: auto;">
        <button id="close-resource-details" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; cursor: pointer;">✕</button>
        <div id="resource-details-content">
            <!-- Dynamic content will be injected here -->
        </div>
    </div>
</div>

<script>
jQuery(document).ready(function($) {
    // Fallbacks for AJAX, nonce, and toolkit URL to ensure reliability
    const ajaxUrl = (window.sriiiAjax && (sriiiAjax.ajax_url || sriiiAjax.ajaxurl)) || '/api/ajax';
    // Use the same nonce action as the centralized AJAX handlers (`sriii-ajax-nonce`)
    const nonce = (window.sriiiAjax && sriiiAjax.nonce) || 'next-local-nonce';
    const toolkitUrl = (window.sriiiAjax && sriiiAjax.toolkit_url) || '/assets/docs/toolkit.pdf';

    // Filter functionality for original resource cards
    $('.filter-btn').on('click', function() {
        $('.filter-btn').removeClass('active').css({'background': 'white', 'color': 'var(--text-dark)', 'border-color': 'var(--border-color)'});
        $(this).addClass('active').css({'background': 'var(--primary-color)', 'color': 'white', 'border-color': 'var(--primary-color)'});
        
        const filter = $(this).data('filter');
        
        if (filter === 'all') {
            $('.resource-card').show();
        } else {
            $('.resource-card').hide();
            $(`.resource-card[data-type="${filter}"]`).show();
        }
    });
    
    // Download modal
    $('.download-resource').on('click', function() {
        const resourceId = $(this).data('resource');
        $('#resource-id').val(resourceId);
        $('#download-modal').css('display', 'flex');

        if (window.sriiiTrackEvent) {
            window.sriiiTrackEvent('lead_magnet_start', {
                resource_id: resourceId,
                placement: 'knowledge_hub'
            });
        }
    });
    
    $('#close-modal').on('click', function() {
        $('#download-modal').hide();
    });
    
    // Download form submission (use existing lead magnet handler)
    $('#download-form').on('submit', function(e) {
        e.preventDefault();
        
        const firstName = $('#download-form [name="name"]').val().trim();
        const email = $('#download-form [name="email"]').val().trim();
        const resourceId = $('#download-form #resource-id').val();
        const $submitBtn = $('#download-form button[type="submit"]');
        $submitBtn.prop('disabled', true).text('Submitting...');

        // Client-side validation to avoid server errors
        if (!firstName || !email) {
            alert('Please fill in all required fields.');
            $submitBtn.prop('disabled', false).text('Download Now');
            return;
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('Please enter a valid email address.');
            $submitBtn.prop('disabled', false).text('Download Now');
            return;
        }
        
        const formData = {
            action: 'sriii_lead_magnet',
            nonce: nonce,
            // Send both variations to match server expectations
            name: firstName,
            first_name: firstName,
            email: email,
            business_type: '',
            resource_id: resourceId,
            source: 'knowledge_hub:' + resourceId
        };
        
        $.ajax({
            url: ajaxUrl,
            type: 'POST',
            dataType: 'json',
            data: formData,
            success: function(response) {
                if (response && response.success) {
                    if (window.sriiiTrackEvent) {
                        window.sriiiTrackEvent('lead_magnet_submit', {
                            resource_id: resourceId,
                            placement: 'knowledge_hub_modal'
                        });
                    }
                    $('#download-modal').hide();
                    // Trigger toolkit PDF download reliably across browsers
                    try {
                        const a = document.createElement('a');
                        a.href = toolkitUrl;
                        a.download = '';
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                    } catch (e) {
                        window.open(toolkitUrl, '_blank');
                    }
                } else {
                    const message = (response && response.data && (response.data.message || response.data)) || 'Submission failed. Please try again.';
                    alert(message);
                }
            },
            error: function(xhr) {
                const msg = xhr && xhr.responseText ? xhr.responseText : 'Network or server error. Please try again.';
                alert(msg);
            },
            complete: function() {
                $submitBtn.prop('disabled', false).text('Download Now');
            }
        });
    });
    
    // Handle "Read More" button click for featured resources
    $('.kh-read-more-btn').on('click', function() {
        const title = $(this).data('title');
        const category = $(this).data('category');
        const author = $(this).data('author');
        const description = $(this).data('description');
        const image = $(this).data('image');

        const htmlContent = `
            <h2 style="margin-bottom: 1rem;">${title}</h2>
            <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                <img src="${image}" alt="${title}" style="width: 150px; height: auto; border-radius: 8px;">
                <div>
                    <p><strong>Category:</strong> ${category}</p>
                    <p><strong>Author:</strong> ${author}</p>
                </div>
            </div>
            <p>${description}</p>
        `;

        $('#resource-details-content').html(htmlContent);
        $('#resource-details-modal').css('display', 'flex');

        // Optional: Track event
        if (window.sriiiTrackEvent) {
            window.sriiiTrackEvent('resource_read_more', {
                title: title,
                placement: 'knowledge_hub_featured'
            });
        }
    });

    $('#close-resource-details').on('click', function() {
        $('#resource-details-modal').hide();
    });

    // Supabase-backed resources
    fetch('/api/content/resources')
      .then(function(r){ return r.json(); })
      .then(function(data){
        if (!data || !data.ok || !Array.isArray(data.items) || !data.items.length) return;
        var grid = document.getElementById('supabase-resources-grid');
        if (!grid) return;
        data.items.slice(0, 12).forEach(function(item){
          var card = document.createElement('article');
          card.className = 'kh-resource-card resource-card';
          card.setAttribute('data-type', item.filter || 'resource');
          card.style.background = '#fff';
          card.style.border = '1px solid #e5e7eb';
          card.style.borderRadius = '12px';
          card.style.padding = '1rem';
          card.style.display = 'flex';
          card.style.flexDirection = 'column';
          card.style.gap = '0.65rem';
          var imgHtml = '';
          if (item.image_url) {
            imgHtml = '<div style="border-radius:10px;overflow:hidden;max-height:160px;"><img src="' + item.image_url + '" alt="" style="width:100%;height:auto;display:block;object-fit:cover;" loading="lazy" /></div>';
          }
          card.innerHTML = imgHtml
            + '<h3 style="font-size:1.1rem; font-weight:700; margin:0;">' + (item.title || 'Resource') + '</h3>'
            + '<p style="color:#6b7280; margin:0; flex:1; line-height:1.5;">' + (item.description || '') + '</p>'
            + '<a href="' + (item.href || '#') + '" ' + (item.is_external ? 'target="_blank" rel="noopener"' : '') + ' style="color:#2563eb; font-weight:700; text-decoration:none;">' + (item.cta_label || 'Read more') + ' →</a>';
          grid.appendChild(card);
        });
      }).catch(function(){});
});
</script>

<?php get_footer(); ?>