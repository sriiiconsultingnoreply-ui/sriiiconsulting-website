<?php
/**
 * Template Name: Offering
 * Template Post Type: page
 * 
 * @package SRIII_Consulting
 */

get_header();
?>

<main id="main-content" class="site-main">

    <!-- Hero Section -->
    <section class="offering-hero" style="padding: 4rem 0; background: white;">
        <div class="container offering-hero-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; max-width: 1200px;">
            <!-- Left Content -->
            <div>
                <h1 style="font-size: 2.8rem; font-weight: 800; margin-bottom: 1.5rem; color: #4c82ff;">One-on-One Coaching</h1>
                <p style="font-size: 1.1rem; line-height: 1.8; color: #6b7280; margin-bottom: 2rem;">
                    Unlock your full potential with personalized guidance tailored to your entrepreneurial journey. Our coaching programs are designed to help Black women and youth entrepreneurs overcome challenges, set clear goals, and achieve sustainable growth.
                </p>

                <h2 style="font-size: 1.5rem; font-weight: 800; color: #111827; margin-bottom: 1.5rem;">What You'll Achieve</h2>
                <ul style="list-style: none; padding: 0; margin-bottom: 2rem;">
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Develop a robust business strategy and action plan.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Enhance leadership skills and decision-making abilities.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Improve financial literacy and management.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Build resilience and a strong entrepreneurial mindset.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Access exclusive network opportunities and resources.</span>
                    </li>
                </ul>
            </div>

            <!-- Right Sidebar -->
            <div style="display: flex; flex-direction: column; gap: 2rem;">
                <!-- Ready to Transform Card -->
                <div style="background: #dbeafe; border-radius: 12px; padding: 2.5rem; text-align: center;">
                    <h3 style="font-size: 1.5rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem;">Ready to Transform?</h3>
                    <p style="color: #6b7280; margin-bottom: 2rem; font-size: 0.95rem;">Book a personalized session with our experts today.</p>
                    <a href="<?php echo esc_url(home_url('/booking')); ?>" style="display: inline-block; background: #4c82ff; color: white; padding: 1rem 2rem; border-radius: 8px; text-decoration: none; font-weight: 700; width: 100%; text-align: center; box-sizing: border-box;">Book a Session</a>
                </div>

                <!-- Toolkit Card -->
                <div style="background: #dbeafe; border-radius: 12px; padding: 2.5rem;">
                    <h3 style="font-size: 1.3rem; font-weight: 800; color: #111827; margin-bottom: 1.5rem; text-align: center;">Exclusive Toolkit</h3>
                    <p style="color: #6b7280; margin-bottom: 1.5rem; text-align: center; font-size: 0.95rem;">Unlock essential resources for your entrepreneurial journey.</p>
                    <input type="email" placeholder="Your email address" style="width: 100%; padding: 0.75rem 1rem; border: 1px solid #90caf9; border-radius: 6px; font-size: 0.95rem; margin-bottom: 1rem; box-sizing: border-box;">
                    <button style="display: block; width: 100%; background: #4c82ff; color: white; padding: 0.75rem 1rem; border: none; border-radius: 6px; font-weight: 700; cursor: pointer; font-size: 0.95rem;">↓ Download Now</button>
                </div>
            </div>
        </div>

    </section>

    <!-- CTA Section -->
    <section style="padding: 5rem 0; background: #f9fafb;">
        <div class="container" style="max-width: 900px;">
            <div style="background: white; padding: 4rem; border-radius: 16px; text-align: center; border: 1px solid #e5e7eb;">
                <p style="font-size: 1.1rem; color: #6b7280; margin-bottom: 2rem; line-height: 1.8;">
                    Custom Business packages available. Contact us for a free consultation.
                </p>
                
                <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                    <a href="<?php echo esc_url(home_url('/booking')); ?>" style="display: inline-block; background: #4c82ff; color: white; padding: 1rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 700;">Book Coaching Session</a>
                    <a href="<?php echo esc_url(home_url('/contact')); ?>" style="display: inline-block; background: white; color: #4c82ff; padding: 1rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 700; border: 2px solid #4c82ff;">Inquire About Coaching</a>
                </div>
            </div>
        </div>
    </section>

</main>

<?php
get_footer();
