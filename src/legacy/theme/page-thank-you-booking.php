<?php
/**
 * Template Name: Thank You - Booking
 * Template Post Type: page
 * 
 * @package SRIII_Consulting
 */

get_header();
?>

<main id="main-content" class="site-main">

    <!-- Thank You Section -->
    <section style="padding: 6rem 2rem; background: linear-gradient(135deg, #e6f0ff 0%, #f5f7ff 100%); text-align: center;">
        <div class="container" style="max-width: 700px;">
            
            <!-- Success Icon -->
            <div style="margin-bottom: 2rem;">
                <div style="
                    width: 100px;
                    height: 100px;
                    margin: 0 auto 2rem;
                    background: #4c82ff;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 3rem;
                ">
                    ✓
                </div>
            </div>

            <!-- Heading -->
            <h1 style="
                font-size: 2.5rem;
                font-weight: 800;
                color: #3B82F6;
                margin-bottom: 1rem;
            ">
                Request Received!
            </h1>

            <!-- Main Message -->
            <p style="
                font-size: 1.25rem;
                color: #6b7280;
                line-height: 1.8;
                margin-bottom: 2rem;
            ">
                Thank you for reaching out. We'll review your request and be in touch with next steps and the best way to work together.
            </p>

            <!-- Reference ID -->
            <?php
            $booking_id = isset($_GET['booking_id']) ? sanitize_text_field($_GET['booking_id']) : '';
            if ($booking_id) {
                echo '<div style="
                    background: white;
                    padding: 1.5rem;
                    border-radius: 12px;
                    margin-bottom: 2rem;
                    border-left: 4px solid #4c82ff;
                ">';
                echo '<p style="color: #6b7280; margin-bottom: 0.5rem;">Reference ID:</p>';
                echo '<p style="font-size: 1.5rem; font-weight: 700; color: #111827; margin: 0;">' . esc_html($booking_id) . '</p>';
                echo '</div>';
            }
            ?>

            <!-- Next Steps -->
            <div style="
                background: white;
                padding: 2rem;
                border-radius: 12px;
                margin-bottom: 2rem;
                text-align: left;
            ">
                <h3 style="
                    font-size: 1.3rem;
                    font-weight: 800;
                    color: #111827;
                    margin-bottom: 1.5rem;
                ">
                    What Happens Next:
                </h3>
                <ul style="list-style: none; padding: 0; margin: 0;">
                    <li style="
                        margin-bottom: 1rem;
                        display: flex;
                        align-items: flex-start;
                    ">
                        <span style="
                            color: #4c82ff;
                            font-weight: 800;
                            margin-right: 1rem;
                            font-size: 1.2rem;
                        ">✓</span>
                        <span style="color: #374151;">
                            <strong>We'll Review Your Request:</strong> Our team will review your submission and ensure the best fit.
                        </span>
                    </li>
                    <li style="
                        margin-bottom: 1rem;
                        display: flex;
                        align-items: flex-start;
                    ">
                        <span style="
                            color: #4c82ff;
                            font-weight: 800;
                            margin-right: 1rem;
                            font-size: 1.2rem;
                        ">✓</span>
                        <span style="color: #374151;">
                            <strong>Personalized Scheduling Link:</strong> Qualified applicants will receive a link to book a time that works for you.
                        </span>
                    </li>
                    <li style="
                        margin-bottom: 1rem;
                        display: flex;
                        align-items: flex-start;
                    ">
                        <span style="
                            color: #4c82ff;
                            font-weight: 800;
                            margin-right: 1rem;
                            font-size: 1.2rem;
                        ">✓</span>
                        <span style="color: #374151;">
                            <strong>Follow-Up:</strong> We'll reach out with next steps and how we can best support you.
                        </span>
                    </li>
                </ul>
            </div>

            <!-- Questions -->
            <p style="
                font-size: 1rem;
                color: #6b7280;
                margin-bottom: 2rem;
            ">
                Have questions? <a href="<?php echo esc_url(home_url('/contact')); ?>" style="color: #4c82ff; font-weight: 700; text-decoration: none;">Contact us anytime</a>
            </p>

            <!-- CTA Buttons -->
            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <a href="<?php echo esc_url(home_url('/')); ?>" style="
                    display: inline-block;
                    background: #4c82ff;
                    color: white;
                    padding: 1rem 2rem;
                    border-radius: 8px;
                    text-decoration: none;
                    font-weight: 700;
                ">
                    Back to Home
                </a>
                <a href="<?php echo esc_url(home_url('/knowledge-hub')); ?>" style="
                    display: inline-block;
                    background: white;
                    color: #4c82ff;
                    padding: 1rem 2rem;
                    border-radius: 8px;
                    text-decoration: none;
                    font-weight: 700;
                    border: 2px solid #4c82ff;
                ">
                    Explore Resources
                </a>
            </div>

        </div>
    </section>

</main>

<?php
get_footer();
