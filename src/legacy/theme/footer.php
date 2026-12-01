<main id="main-content" class="site-main">
    <?php
    if ( have_posts() ) :
        while ( have_posts() ) : the_post();
            the_content(); 
        endwhile;
    endif;
    ?>
</main>


<footer class="site-footer" style="background:#fafbff; border-top:1px solid #e5e7eb; padding: 3.5rem 0 2.5rem; color:#111827;">
    <div class="container" style="max-width:1200px; margin:0 auto; padding:0 20px;">

        <?php
        /**
         * Elementor Editable Footer
         * Page slug: footer-builder (cached to avoid DB query on every request)
         */
        $footer_page = sriii_get_cached('sriii_footer_page', function() {
            return get_page_by_path('footer-builder');
        }, 3600);

        if ($footer_page) {

            // Display Elementor editable footer
            echo apply_filters('the_content', $footer_page->post_content);

        } else {
            // YOUR ORIGINAL FOOTER CONTENT (DEFAULT)
        ?>

        <div class="footer-grid" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:2.5rem; align-items:start;">

            <div class="footer-brand" style="max-width:260px;">
                <div style="display:flex; align-items:center; gap:0.6rem; margin-bottom:0.9rem;">
                    <?php $footer_logo = get_stylesheet_directory_uri() . '/images/logo.png'; ?>
                    <a href="<?php echo esc_url(home_url('/')); ?>" style="display:flex; align-items:center; gap:0.6rem; text-decoration:none;">
                        <img src="<?php echo esc_url($footer_logo); ?>" alt="SRIII Consulting" width="256" height="64" loading="lazy" decoding="async" style="height:64px; width:auto; display:block;">
                        <span style="font-size:1.2rem; font-weight:800; color:#3B82F6;">SriiiConsulting</span>
                    </a>
                </div>

                <p style="color:#4b5563; line-height:1.7; margin-bottom:1rem;">
                    Start and grow your side hustle or small business through coaching, training, and without burning out.
                </p>

                <div class="footer-social" style="display:flex; gap:1rem; align-items:center;">
                    <a href="https://www.facebook.com/sriii2000/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" style="display:inline-flex; align-items:center;">
                        <img src="https://cdn.simpleicons.org/facebook/4c82ff" alt="Facebook" width="24" height="24" style="display:block;" />
                    </a>
                    <a href="https://x.com/sriii2000" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" title="X (Twitter)" style="display:inline-flex; align-items:center;">
                        <img src="https://cdn.simpleicons.org/x/4c82ff" alt="X (Twitter)" width="24" height="24" style="display:block;" />
                    </a>
                    <a href="https://www.instagram.com/sriii2000/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" style="display:inline-flex; align-items:center;">
                        <img src="https://cdn.simpleicons.org/instagram/4c82ff" alt="Instagram" width="24" height="24" style="display:block;" />
                    </a>
                    <a href="https://www.linkedin.com/in/sriiiconsulting/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" style="display:inline-flex; align-items:center;">
                        <svg width="24" height="24" viewBox="0 0 24 24" role="img" aria-hidden="true" focusable="false" style="display:block;">
                            <path fill="#4c82ff" d="M22.225 0H1.771C.792 0 0 .77 0 1.724v20.552C0 23.23.792 24 1.771 24H22.23C23.2 24 24 23.23 24 22.276V1.724C24 .77 23.2 0 22.225 0zM7.917 20.452H4.755V9h3.162v11.452zM6.336 7.433A1.812 1.812 0 1 1 6.337 3.81a1.812 1.812 0 0 1 0 3.623zM20.447 20.452H17.21V14.8c0-1.345-.026-3.078-1.877-3.078-1.88 0-2.169 1.463-2.169 2.975v5.755H9.004V9h3.113v1.561h.045c.435-.823 1.498-1.692 3.077-1.692 3.293 0 3.899 2.168 3.899 4.994v6.589z"/>
                        </svg>
                    </a>
                    <a href="https://nextdoor.com/profile/01TpmJcSL2qwZLZZ4" target="_blank" rel="noopener noreferrer" aria-label="Nextdoor" title="Nextdoor" style="display:inline-flex; align-items:center;">
                        <img src="https://cdn.simpleicons.org/nextdoor/4c82ff" alt="Nextdoor" width="24" height="24" style="display:block;" />
                    </a>
                </div>
                <p style="margin-top:0.85rem; margin-bottom:0; font-size:0.9rem;">
                    <a href="<?php echo esc_url( home_url( '/booking' ) ); ?>" style="color:#2563eb; font-weight:600; text-decoration:none;">Book a session →</a>
                </p>
            </div>

            <div class="footer-col">
                <h4 style="font-weight:700; margin-bottom:0.9rem;">Company</h4>
                <ul style="list-style:none; padding:0; margin:0; display:grid; gap:0.55rem; color:#4b5563;">
                    <li><a href="<?php echo home_url('/about-us'); ?>" style="color:#4b5563; text-decoration:none; cursor:pointer;">About Us</a></li>
                    <li><a href="<?php echo home_url('/privacy-policy'); ?>" style="color:#4b5563; text-decoration:none;">Privacy Policy</a></li>
                    <li><a href="<?php echo home_url('/contact'); ?>" style="color:#4b5563; text-decoration:none;">Contact Us</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h4 style="font-weight:700; margin-bottom:0.9rem;">Services</h4>
                <ul style="list-style:none; padding:0; margin:0; display:grid; gap:0.55rem; color:#4b5563;">
                    <li><a href="<?php echo home_url('/service'); ?>" style="color:#4b5563; text-decoration:none;">Coaching</a></li>
                    <li><a href="<?php echo home_url('/knowledge-hub'); ?>" style="color:#4b5563; text-decoration:none;">Training Programs</a></li>
                    <li><a href="<?php echo home_url('/landing'); ?>" style="color:#4b5563; text-decoration:none;">Side Hustle Accelerator</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h4 style="font-weight:700; margin-bottom:0.9rem;">Resources</h4>
                <ul style="list-style:none; padding:0; margin:0; display:grid; gap:0.55rem; color:#4b5563;">
                    <li><a href="<?php echo home_url('/knowledge-hub'); ?>" style="color:#4b5563; text-decoration:none;">Knowledge Hub</a></li>
                    <li><a href="<?php echo home_url('/knowledge-hub'); ?>" style="color:#4b5563; text-decoration:none;">Success Stories</a></li>
                    <li><a href="<?php echo home_url('/knowledge-hub'); ?>" style="color:#4b5563; text-decoration:none;">Toolkits</a></li>
                    <li><a href="<?php echo home_url('/knowledge-hub'); ?>" style="color:#4b5563; text-decoration:none;">Grants</a></li>
                </ul>
            </div>

            <div class="footer-col" style="max-width:260px;">
                <h4 style="font-weight:700; margin-bottom:0.9rem;">Newsletter</h4>
                <p style="color:#4b5563; line-height:1.6; margin-bottom:0.9rem;">Stay updated with our latest insights and offerings.</p>
                <form class="newsletter-form footer-newsletter" id="footer-newsletter" style="display:grid; gap:0.6rem;">
                    <input type="email" name="email" placeholder="Enter your email" required style="padding:0.75rem 0.9rem; border:1px solid #d1d5db; border-radius:8px; font-size:0.95rem;">
                    <button type="submit" style="padding:0.8rem; background:#4c82ff; color:white; border:none; border-radius:8px; font-weight:700; cursor:pointer;">Subscribe</button>
                </form>
            </div>

        </div>

        <?php } // end fallback ?>

        <div class="footer-bottom" style="margin-top:2.5rem; border-top:1px solid #e5e7eb; padding-top:1.4rem; text-align:center; color:#6b7280; font-size:0.95rem;">
            <p style="margin:0;">&copy; <?php echo date("Y"); ?> SriiiConsulting. All rights reserved.</p>
        </div>

    </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
