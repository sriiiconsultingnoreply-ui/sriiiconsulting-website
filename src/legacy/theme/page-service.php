<?php
/**
 * Template Name: Service
 * Template Post Type: page
 * 
 * @package SRIII_Consulting
 */

get_header();
?>

<main id="main-content" class="site-main service-page">

    <!-- Hero Section -->
    <section style="padding: 4rem 0; background: white;">
        <div class="container services-hero" style="max-width: 1200px;">
            <!-- Left Content -->
            <div>
                <h1 style="font-size: 2.8rem; font-weight: 800; margin-bottom: 1.5rem; color: #4c82ff;">One-on-One Coaching</h1>
                <p style="font-size: 1.1rem; line-height: 1.8; color: #6b7280; margin-bottom: 2rem;">
                    Gain clarity, confidence, and traction with personalized coaching rooted in the proven 
                    <a 
                        href="https://fullfocusstore.com?aff=1079&utm_source=partner" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style="color: #1a329e; font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px;text-underline-offset: 3px;"
                        onmouseover="this.style.opacity='0.8'"
                        onmouseout="this.style.opacity='1'"
                    >
                        Full Focus
                    </a>
                    methodology. As a Certified Full Focus Business Coach, Coach Reed brings structured tools, real-world experience, and cultural insight to support purpose-driven entrepreneurs.
                    </p>
                <p style="font-size: 1rem; line-height: 1.7; color: #6b7280; margin-bottom: 2rem;">
                    Our mission is to help founders, side hustlers, and community-driven leaders build sustainable businesses with strategy, accountability, and practical support they can use right away.
                </p>


                <h2 style="font-size: 1.5rem; font-weight: 800; color: #111827; margin-bottom: 1.5rem;">What You'll Achieve</h2>
                <ul style="list-style: none; padding: 0; margin-bottom: 2rem;">
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Create a focused business strategy and Shorty Business Action Plan.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Build systems to protect your time and energy.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Strengthen leadership, mindset, and decision-making.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Improve financial confidence and business acumen.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Tap into trusted networks and resources that get results.</span>
                    </li>
                </ul>

                <!-- CTA Buttons -->
                <div class="service-cta-box" style="background: white; padding: 2rem; border-radius: 12px; margin-bottom: 2rem;">
                    <p style="font-size: 1rem; color: #6b7280; margin-bottom: 1.5rem; text-align: center;">Custom coaching packages available.</p>
                    <div class="hero-ctas">
                        <a href="<?php echo esc_url(home_url('/booking')); ?>" style="display: inline-block; background: #4c82ff; color: white; padding: 1.2rem 2rem; border-radius: 8px; text-decoration: none; font-weight: 700; white-space: nowrap;">Book Coaching Session</a>
                        <a href="<?php echo esc_url(home_url('/contact')); ?>" style="display: inline-block; background: white; color: #4c82ff; padding: 1.2rem 2rem; border-radius: 8px; text-decoration: none; font-weight: 700; border: 2px solid #4c82ff; white-space: nowrap;">Book Free Discovery Call</a>
                    </div>
                </div>
            </div>

            <!-- Right Sidebar -->
            <div class="service-hero-sidebar" style="background: #acbee0ff; border-radius: 12px; padding: 2.5rem; display: flex; flex-direction: column; gap: 0;">
                <!-- Ready to Transform Card -->
                <div style="text-align: center; padding-bottom: 2rem; border-bottom: 1px solid #7e8184ff; margin-bottom: 2rem;">
                    <h3 style="font-size: 1.5rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem;">Ready to Transform?</h3>
                    <p style="color: #484e5aff; margin-bottom: 2rem; font-size: 0.95rem;">Book a personalized session with our experts today.</p>
                    <a href="<?php echo esc_url(home_url('/booking')); ?>" style="display: block; background: #4c82ff; color: white; padding: 1rem 2rem; border-radius: 8px; text-decoration: none; font-weight: 700; text-align: center;">Book a Session</a>
                </div>

                <!-- Toolkit Card -->
                <div style="text-align: center;">
                    <h3 style="font-size: 1.3rem; font-weight: 800; color: #111827; margin-bottom: 1.5rem;">Smart Hustler Toolkit</h3>
                    <p style="color: #484e5aff; margin-bottom: 1.5rem; font-size: 0.95rem;">Unlock essential resources for your entrepreneurial journey.</p>
                    <input id="toolkit-email" type="email" placeholder="Your email address" style="width: 100%; padding: 0.75rem 1rem; border: 2px solid #90caf9; border-radius: 6px; font-size: 0.95rem; margin-bottom: 1rem; box-sizing: border-box; background: white; color: #111827;">
                    <button id="download-btn" style="display: block; width: 100%; background: #cccccc; color: white; padding: 0.75rem 1rem; border: none; border-radius: 6px; font-weight: 700; cursor: not-allowed; font-size: 0.95rem;">↓ Download Now</button>
                </div>
            </div>
        </div>

        <!-- Responsive Styles -->
        <style>
            .service-page .services-hero {
                display: grid;
                grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
                gap: 2rem;
                align-items: start;
            }

            .service-page .hero-ctas,
            .service-page .service-cta-row {
                display: flex;
                gap: 1rem;
                flex-wrap: wrap;
            }

            @media (max-width: 980px) {
                .service-page .services-hero {
                    grid-template-columns: 1fr !important;
                    gap: 1.5rem !important;
                }

                .service-page .service-hero-sidebar {
                    padding: 1.5rem !important;
                }
            }

            @media (max-width: 768px) {
                .service-page section {
                    padding: 2.5rem 0 !important;
                }

                .service-page h1 {
                    font-size: 2rem !important;
                    line-height: 1.2 !important;
                }

                .service-page h2 {
                    font-size: 1.75rem !important;
                    line-height: 1.25 !important;
                }

                .service-page h3 {
                    font-size: 1.25rem !important;
                    line-height: 1.3 !important;
                }

                .service-page p,
                .service-page li span {
                    font-size: 1rem !important;
                    line-height: 1.65 !important;
                }

                .service-page .hero-ctas,
                .service-page .service-cta-row {
                    flex-direction: column !important;
                }

                .service-page .hero-ctas a,
                .service-page .service-cta-row a {
                    width: 100% !important;
                    text-align: center !important;
                    white-space: normal !important;
                    box-sizing: border-box !important;
                }

                #referral-link-modal > div {
                    width: min(92vw, 420px) !important;
                    padding: 1.5rem !important;
                }
            }

            @media (max-width: 480px) {
                .service-page h1 {
                    font-size: 1.75rem !important;
                }

                .service-page h2 {
                    font-size: 1.5rem !important;
                }

                .service-page .container {
                    padding-left: 1rem !important;
                    padding-right: 1rem !important;
                }
            }
        </style>

        <script>
            document.addEventListener('DOMContentLoaded', function() {
                const emailInput = document.getElementById('toolkit-email');
                const downloadBtn = document.getElementById('download-btn');
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                // Fallbacks matching Knowledge Hub behavior
                const ajaxUrl = (window.sriiiAjax && (sriiiAjax.ajax_url || sriiiAjax.ajaxurl)) || '<?php echo admin_url('admin-ajax.php'); ?>';
                const nonce = (window.sriiiAjax && sriiiAjax.nonce) || '<?php echo wp_create_nonce('sriii_ajax_nonce'); ?>';
                const toolkitUrl = (window.sriiiAjax && sriiiAjax.toolkit_url) || '<?php echo esc_url(get_stylesheet_directory_uri() . '/docs/toolkit.pdf'); ?>';

                function validateEmail() {
                    const email = emailInput.value.trim();
                    const isValid = emailPattern.test(email);

                    if (isValid) {
                        downloadBtn.style.background = '#4c82ff';
                        downloadBtn.style.cursor = 'pointer';
                        downloadBtn.disabled = false;
                    } else {
                        downloadBtn.style.background = '#cccccc';
                        downloadBtn.style.cursor = 'not-allowed';
                        downloadBtn.disabled = true;
                    }
                }

                emailInput.addEventListener('input', validateEmail);
                validateEmail(); // Initial check

                // Handle download: save lead then download toolkit
                downloadBtn.addEventListener('click', function() {
                    if (downloadBtn.disabled) return;
                    const email = emailInput.value.trim();
                    if (!emailPattern.test(email)) {
                        alert('Please enter a valid email address.');
                        return;
                    }

                    downloadBtn.disabled = true;
                    downloadBtn.textContent = 'Submitting...';

                    const payload = new URLSearchParams({
                        action: 'sriii_lead_magnet',
                        nonce: nonce,
                        name: '',
                        first_name: '',
                        email: email,
                        business_type: '',
                        resource_id: 'exclusive-toolkit',
                        source: 'service_page:exclusive_toolkit'
                    });

                    fetch(ajaxUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
                        body: payload.toString()
                    })
                    .then(res => res.json())
                    .then(response => {
                        if (response && response.success) {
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
                    })
                    .catch(() => {
                        alert('Network or server error. Please try again.');
                    })
                    .finally(() => {
                        downloadBtn.disabled = false;
                        downloadBtn.textContent = '↓ Download Now';
                        validateEmail();
                    });
                });
            });
        </script>
    </section>

    <!-- Business AirBnb Services Section -->
    <section style="padding: 4rem 0; background: white; border-top: 1px solid #e5e7eb;">
        <div class="container" style="max-width: 1200px;">
            <div>
                <h2 style="font-size: 2.8rem; font-weight: 800; margin-bottom: 1.5rem; color: #4c82ff;">Airbnb Hosting Strategy</h2>
                <p style="font-size: 1.1rem; line-height: 1.8; color: #6b7280; margin-bottom: 1rem;">Leverage your space. Build your brand.</p>
                <p style="font-size: 1.1rem; line-height: 1.8; color: #6b7280; margin-bottom: 2rem;">
                    As an Airbnb Superhost & Host Ambassador, we help new and aspiring hosts turn their homes into income-generating assets, without burnout. Whether you're just getting started or looking to optimize your listing, our coaching blends personal experience, platform strategy, and real-world hospitality insights.
                </p>

                <h3 style="font-size: 1.5rem; font-weight: 800; color: #111827; margin-bottom: 1.5rem;">What You'll Gain</h3>
                <ul style="list-style: none; padding: 0; margin-bottom: 2rem;">
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">A personalized roadmap to launch or grow your short-term rental.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Support with Airbnb setup, pricing, listing strategy, and guest experience.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Insight into local compliance, tools, and scalable systems.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Guidance tailored to your lifestyle, business goals, and hosting capacity.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Honest feedback, and support that meets you where you are.</span>
                    </li>
                </ul>

                <div style="background: #f9fafb; padding: 2rem; border-radius: 8px; margin-bottom: 2rem;">
                    <p style="color: #6b7280; font-size: 1rem; margin: 0;">
                        Ready to Host on Airbnb? Use my Airbnb Referral Link to get free onboarding support and expert guidance to launch your listing. Want extra support? You can also book a Holistic Coaching Session focused on short-term rentals and business strategy.
                    </p>
                </div>

                <div class="service-cta-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    <a href="<?php echo esc_url(home_url('/booking')); ?>" style="display: inline-block; background: #4c82ff; color: white; padding: 1rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 700;">Book a Coaching Session</a>
                    <a href="#" id="open-referral-modal" style="display: inline-block; background: white; color: #4c82ff; padding: 1rem 1.5rem; border-radius: 8px; border: 2px solid #4c82ff; cursor: pointer; font-weight: 700;">Get the Referral Link</a>
                </div>
            </div>
        </div>
    </section>

        <!-- Referral Link Modal -->
        <div id="referral-link-modal" style="
            display: none;
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.7);
            z-index: 9999;
            align-items: center;
            justify-content: center;
        ">
            <div style="
                background: #fff;
                padding: 3rem;
                border-radius: 15px;
                max-width: 400px;
                width: 90%;
                position: relative;
            ">
                <button id="close-referral-modal" style="
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                ">✕</button>
                <h3 style="margin-bottom: 1rem; text-align: center;">Get Your Referral Link</h3>
                <p style="text-align: center; color: #6b7280; margin-bottom: 1.5rem;">Enter your email below to receive your personalized referral link.</p>
                <form id="referral-form" style="display: flex; flex-direction: column; gap: 1rem;">
                    <input type="email" name="email" placeholder="Your Email" required style="padding: 0.75rem; border: 1px solid #ccc; border-radius: 8px; font-size: 1rem;">
                    <button type="submit" style="
                        background-color: #4c82ff;
                        color: #fff;
                        padding: 0.75rem;
                        border: none;
                        border-radius: 8px;
                        font-weight: 700;
                        cursor: pointer;
                    ">Send Me My Link</button>
                </form>
            </div>
        </div>

        <!-- Script to handle modal -->
        <script>
        jQuery(document).ready(function($) {
            // Open referral modal
            $('#open-referral-modal').on('click', function() {
                $('#referral-link-modal').css('display', 'flex');
            });
            // Close modal
            $('#close-referral-modal').on('click', function() {
                $('#referral-link-modal').hide();
            });
            // Handle form submission
            $('#referral-form').on('submit', function(e) {
                e.preventDefault();
                const email = $(this).find('input[name="email"]').val();
                // Here you can add AJAX call to send email and generate link
                alert('Thank you! Your referral link will be sent to ' + email);
                $('#referral-link-modal').hide();
            });
        });
        </script>
    <!-- Specialized Training Programs Section -->
    <section style="padding: 4rem 0; background: white; border-top: 1px solid #e5e7eb;">
        <div class="container" style="max-width: 1200px;">
            <div>
                <h2 style="font-size: 2.8rem; font-weight: 800; margin-bottom: 1.5rem; color: #4c82ff;">Strategic Training Programs</h2>
                <p style="font-size: 1.1rem; line-height: 1.8; color: #6b7280; margin-bottom: 2rem;">
                    Workshops and hands-on sessions designed to equip teams, entrepreneurs, and community partners with the skills to grow and lead. Whether you're a small business, nonprofit, or grassroots organizer, we offer training that is practical, culturally grounded, and funder-friendly.
                </p>
                <p style="font-size: 1rem; line-height: 1.7; color: #6b7280; margin-bottom: 2rem;">
                    Every session is built around your mission, audience, and outcomes so your team can apply what they learn immediately.
                </p>

                <h3 style="font-size: 1.5rem; font-weight: 800; color: #111827; margin-bottom: 1.5rem;">What You'll Gain</h3>
                <ul style="list-style: none; padding: 0; margin-bottom: 2rem;">
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Build confidence in digital marketing and storytelling.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Strengthen financial planning and budgeting skills.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Craft grant-ready pitch decks and proposals.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Boost outreach, sales, and community engagement.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Get support aligning your programs with funding goals.</span>
                    </li>
                </ul>

                <div style="background: #f9fafb; padding: 2rem; border-radius: 8px; margin-bottom: 2rem;">
                    <p style="color: #6b7280; font-size: 1rem; margin: 0;">We offer flexible options for nonprofits, small businesses, and corporate partners. Custom rates and group trainings available.</p>
                </div>

                <div class="service-cta-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    <a href="<?php echo esc_url(home_url('/knowledge-hub')); ?>" style="display: inline-block; background: #4c82ff; color: white; padding: 1rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 700;">View Training Course</a>
                    <a href="<?php echo esc_url(home_url('/contact')); ?>" style="display: inline-block; background: white; color: #4c82ff; padding: 1rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 700; border: 2px solid #4c82ff;">Contact for Group Training</a>
                </div>
            </div>
        </div>
    </section>

    <!-- Side Hustle Accelerator Section -->
    <section style="padding: 4rem 0; background: white; border-top: 1px solid #e5e7eb;">
        <div class="container" style="max-width: 1200px;">
            <div>
                <h2 style="font-size: 2.8rem; font-weight: 800; margin-bottom: 1.5rem; color: #4c82ff;">Side Hustle Accelerator</h2>
                <p style="font-size: 1.1rem; line-height: 1.8; color: #6b7280; margin-bottom: 2rem;">
                    Turn your passion into profit with our accelerator program built for emerging entrepreneurs. We provide the tools, mentorship, and accountability needed to launch and scale your side hustle with confidence.
                </p>
                <p style="font-size: 1rem; line-height: 1.7; color: #6b7280; margin-bottom: 2rem;">
                    This program is ideal for first-time founders who want a clear plan, measurable milestones, and consistent coaching support.
                </p>

                <h3 style="font-size: 1.5rem; font-weight: 800; color: #111827; margin-bottom: 1.5rem;">What You'll Achieve</h3>
                <ul style="list-style: none; padding: 0; margin-bottom: 2rem;">
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Validate your business idea and target market.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Create a minimum viable product (MVP) or service.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Develop a sustainable revenue model.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Access a network of mentors and peer support.</span>
                    </li>
                    <li style="margin-bottom: 1rem; display: flex; align-items: flex-start;">
                        <span style="color: #4c82ff; font-weight: 800; margin-right: 1rem; font-size: 1.2rem;">✓</span>
                        <span style="color: #111827;">Prepare for investor readiness and funding opportunities.</span>
                    </li>
                </ul>

                <div style="background: #f9fafb; padding: 2rem; border-radius: 8px; margin-bottom: 2rem;">
                    <p style="color: #6b7280; font-size: 1rem; margin: 0;">6-month program. Payment plans and scholarships available.</p>
                </div>

                <div class="service-cta-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    <a href="<?php echo esc_url(home_url('/landing')); ?>" style="display: inline-block; background: #4c82ff; color: white; padding: 1rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 700;">Apply to Accelerator</a>
                    <a href="<?php echo esc_url(home_url('/accelerator-course')); ?>" style="display: inline-block; background: white; color: #4c82ff; padding: 1rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 700; border: 2px solid #4c82ff;">Learn More About Program</a>
                </div>
            </div>
        </div>
    </section>

</main>

<?php
get_footer();
