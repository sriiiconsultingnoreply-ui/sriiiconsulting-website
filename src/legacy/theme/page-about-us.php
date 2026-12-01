<?php
/**
 * Template Name: About Us
 * About Us Page - Fully Editable with Elementor
 */

get_header(); ?>

<main id="main" class="site-main">
    <div class="container" style="max-width:900px; margin:0 auto; padding:2rem 20px;">
        
        <header class="page-header" style="margin-bottom:3rem;">
            <h1 class="page-title" style="font-size:2.5rem; font-weight:800; color:#111827; margin-bottom:1rem;">About Us</h1>
            <p class="tagline" style="font-size:1.2rem; color:#4c82ff; font-weight:600;">Building Dreams, Scaling Success</p>
        </header>

        <article class="about-us-content" style="line-height:1.8; color:#374151;">
            
            <section style="margin-bottom:3rem;">
                <h2 style="font-size:1.8rem; font-weight:700; color:#111827; margin-bottom:1rem;">Our Story</h2>
                <p style="margin-bottom:1rem;">At SriiiConsulting, we are passionate about empowering entrepreneurs and small business owners to build sustainable, profitable ventures without the burnout. With years of experience in business coaching, training, and strategic consulting, we've helped hundreds of business owners transform their ideas into thriving enterprises.</p>
                <p>We believe that success isn't about working harder—it's about working smarter. Our mission is to provide you with the tools, knowledge, and support you need to scale your business while maintaining work-life balance.</p>
            </section>

            <section style="margin-bottom:3rem; background:#f0f4ff; padding:2rem; border-radius:8px; border-left:4px solid #4c82ff;">
                <h3 style="font-size:1.5rem; font-weight:700; color:#111827; margin-bottom:1rem;">Our Mission</h3>
                <p style="margin:0;">To help entrepreneurs and small business owners start and grow thriving businesses through expert coaching, practical training, and strategic guidance—enabling them to achieve financial freedom without sacrificing their well-being.</p>
            </section>

            <section style="margin-bottom:3rem;">
                <h2 style="font-size:1.8rem; font-weight:700; color:#111827; margin-bottom:2rem;">Our Core Values</h2>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:1.5rem;">
                    <div style="background:white; border:2px solid #e5e7eb; padding:1.5rem; border-radius:8px;">
                        <h4 style="color:#4c82ff; font-weight:700; margin-bottom:0.5rem;">Integrity</h4>
                        <p style="margin:0; color:#6b7280; font-size:0.95rem;">We believe in honest, transparent communication and ethical practices in everything we do.</p>
                    </div>
                    <div style="background:white; border:2px solid #e5e7eb; padding:1.5rem; border-radius:8px;">
                        <h4 style="color:#4c82ff; font-weight:700; margin-bottom:0.5rem;">Empowerment</h4>
                        <p style="margin:0; color:#6b7280; font-size:0.95rem;">We empower you with knowledge and tools to make informed decisions about your business.</p>
                    </div>
                    <div style="background:white; border:2px solid #e5e7eb; padding:1.5rem; border-radius:8px;">
                        <h4 style="color:#4c82ff; font-weight:700; margin-bottom:0.5rem;">Excellence</h4>
                        <p style="margin:0; color:#6b7280; font-size:0.95rem;">We are committed to delivering exceptional value and results in everything we provide.</p>
                    </div>
                    <div style="background:white; border:2px solid #e5e7eb; padding:1.5rem; border-radius:8px;">
                        <h4 style="color:#4c82ff; font-weight:700; margin-bottom:0.5rem;">Community</h4>
                        <p style="margin:0; color:#6b7280; font-size:0.95rem;">We believe in building a supportive community where entrepreneurs help each other grow.</p>
                    </div>
                </div>
            </section>

            <section style="margin-bottom:3rem;">
                <h2 style="font-size:1.8rem; font-weight:700; color:#111827; margin-bottom:2rem;">What We Offer</h2>
                <div style="display:grid; gap:1.5rem;">
                    <div style="padding:1.5rem; border:1px solid #e5e7eb; border-radius:8px;">
                        <h4 style="color:#4c82ff; font-weight:700; margin-bottom:0.5rem;">🎯 Personalized Coaching</h4>
                        <p style="margin:0; color:#6b7280;">One-on-one mentoring tailored to your unique business challenges and goals.</p>
                    </div>
                    <div style="padding:1.5rem; border:1px solid #e5e7eb; border-radius:8px;">
                        <h4 style="color:#4c82ff; font-weight:700; margin-bottom:0.5rem;">📚 Comprehensive Training Programs</h4>
                        <p style="margin:0; color:#6b7280;">Structured courses covering business fundamentals, marketing, operations, and growth strategies.</p>
                    </div>
                    <div style="padding:1.5rem; border:1px solid #e5e7eb; border-radius:8px;">
                        <h4 style="color:#4c82ff; font-weight:700; margin-bottom:0.5rem;">📖 Knowledge Hub Resources</h4>
                        <p style="margin:0; color:#6b7280;">Access to articles, guides, toolkits, and templates to accelerate your business journey.</p>
                    </div>
                    <div style="padding:1.5rem; border:1px solid #e5e7eb; border-radius:8px;">
                        <h4 style="color:#4c82ff; font-weight:700; margin-bottom:0.5rem;">🚀 Side Hustle Accelerator</h4>
                        <p style="margin:0; color:#6b7280;">Specialized program to turn your side hustle into a sustainable income stream.</p>
                    </div>
                </div>
            </section>

            <section style="margin-bottom:2rem;">
                <h2 style="font-size:1.8rem; font-weight:700; color:#111827; margin-bottom:1.5rem;">Ready to Get Started?</h2>
                <p style="margin-bottom:1.5rem;">Whether you're just starting your entrepreneurial journey or looking to scale an existing business, we're here to help.</p>
                <div style="display:flex; gap:1rem; flex-wrap:wrap;">
                    <a href="<?php echo home_url('/service'); ?>" style="display:inline-block; background:#4c82ff; color:white; padding:0.9rem 1.8rem; border-radius:8px; text-decoration:none; font-weight:700; cursor:pointer;">Explore Our Services</a>
                    <a href="<?php echo home_url('/contact'); ?>" style="display:inline-block; background:#e5e7eb; color:#111827; padding:0.9rem 1.8rem; border-radius:8px; text-decoration:none; font-weight:700; cursor:pointer;">Get In Touch</a>
                </div>
            </section>

        </article>

    </div>
</main>

<?php get_footer(); ?>
