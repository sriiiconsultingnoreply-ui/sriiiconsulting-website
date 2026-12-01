<?php
/**
 * Thank You Page Template
 *
 * @package SRIII_Consulting
 */

get_header();
?>

<main id="main-content" class="site-main">
    <!-- Success Section -->
    <section style="padding: 6rem 0; background: linear-gradient(135deg, #f0fdf4 0%, #f0fef4 100%); text-align: center; min-height: 80vh; display: flex; align-items: center;">
        <div class="container" style="max-width: 700px;">
            <div style="font-size: 4rem; margin-bottom: 1.5rem;">✓</div>
            <h1 style="font-size: 2.8rem; font-weight: 800; margin-bottom: 1rem; color: #15803d;">Thank You!</h1>
            <p style="font-size: 1.2rem; color: #4b5563; margin-bottom: 2rem; line-height: 1.8;">
                We've received your message and we're excited to connect with you. Our team will review your information and get back to you within 24 hours.
            </p>
            
            <div style="background: white; border-radius: 12px; padding: 2rem; margin-bottom: 2rem; border-left: 4px solid #22c55e;">
                <h3 style="color: #111827; margin-bottom: 1rem;">What Happens Next?</h3>
                <ol style="text-align: left; color: #6b7280; line-height: 2;">
                    <li>We'll review your details and match you with the right coach</li>
                    <li>You'll receive an email with available appointment times</li>
                    <li>Book your time slot and prepare for your consultation</li>
                    <li>Connect with your coach and start your journey!</li>
                </ol>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 3rem;">
                <a href="<?php echo esc_url(home_url('/')); ?>" style="display: block; background: #4c82ff; color: white; padding: 1rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 700; transition: all 0.3s;">
                    Back to Home
                </a>
                <a href="<?php echo esc_url(home_url('/knowledge-hub')); ?>" style="display: block; background: white; color: #4c82ff; padding: 1rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 700; border: 2px solid #4c82ff; transition: all 0.3s;">
                    Explore Resources
                </a>
            </div>

            <p style="color: #6b7280; font-size: 0.95rem;">
                In the meantime, check out our <a href="<?php echo esc_url(home_url('/knowledge-hub')); ?>" style="color: #4c82ff; text-decoration: none; font-weight: 600;">Knowledge Hub</a> for free resources and insights.
            </p>
        </div>
    </section>

    <!-- Contact Info -->
    <section style="padding: 4rem 0; background: #f9fafb;">
        <div class="container" style="max-width: 600px; text-align: center;">
            <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 2rem; color: #111827;">Questions?</h2>
            <p style="color: #6b7280; margin-bottom: 1.5rem;">Feel free to reach out directly:</p>
            <div style="background: white; border-radius: 12px; padding: 2rem; border: 1px solid #e5e7eb;">
                <p style="margin: 1rem 0;">
                    <strong style="color: #111827;">Email:</strong><br>
                    <a href="mailto:hello@sriiiconsulting.com" style="color: #4c82ff; text-decoration: none;">hello@sriiiconsulting.com</a>
                </p>
                <p style="margin: 1rem 0;">
                    <strong style="color: #111827;">Phone:</strong><br>
                    <a href="tel:+1234567890" style="color: #4c82ff; text-decoration: none;">+1 (234) 567-8900</a>
                </p>
                <p style="margin: 1rem 0;">
                    <strong style="color: #111827;">Hours:</strong><br>
                    Mon-Fri: 9AM - 6PM | Sat: 10AM - 4PM
                </p>
            </div>
        </div>
    </section>
</main>

<?php
get_footer();
