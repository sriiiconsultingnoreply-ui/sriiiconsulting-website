<?php
/**
 * Template Name: Thank You - Consultation
 * 
 * @package SRIII_Consulting
 */

get_header();
?>

<style>
    .site-header { display: none; }
    
    .thank-you-hero {
        min-height: 70vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 3rem 2rem;
        background: linear-gradient(135deg, #0066cc 0%, #004999 100%);
        color: white;
        text-align: center;
    }
    
    .thank-you-box {
        max-width: 700px;
        background: white;
        color: #1a1a1a;
        padding: 3rem;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    
    .success-checkmark {
        width: 80px;
        height: 80px;
        background: #4CAF50;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 2rem;
        font-size: 3rem;
        color: white;
        animation: scaleIn 0.5s ease-out;
    }
    
    .what-next-section {
        padding: 4rem 2rem;
        background: #f8f9fa;
    }
    
    .timeline {
        max-width: 600px;
        margin: 2rem auto;
    }
    
    .timeline-item {
        display: flex;
        gap: 1.5rem;
        margin-bottom: 2rem;
        padding: 1.5rem;
        background: white;
        border-radius: 10px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }
    
    .timeline-icon {
        flex-shrink: 0;
        width: 60px;
        height: 60px;
        background: #0066cc;
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
    }
    
    .value-props {
        padding: 4rem 2rem;
        background: white;
    }
    
    .props-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 2rem;
        max-width: 1000px;
        margin: 2rem auto;
    }
    
    .prop-card {
        text-align: center;
        padding: 2rem;
        background: #f8f9fa;
        border-radius: 10px;
    }
    
    .prop-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
    }
</style>

<div class="thank-you-page consultation-thank-you">
    <section class="thank-you-hero">
        <div class="thank-you-box">
            <div class="success-checkmark">✓</div>
            <h1 style="margin-bottom: 1rem; color: #1a1a1a;">You're All Set!</h1>
            <p style="font-size: 1.25rem; color: #666; margin-bottom: 2rem;">
                Thank you for requesting a free consultation with SRIII Consulting
            </p>
            
            <div style="background: #e3f2fd; padding: 1.5rem; border-radius: 10px; margin-bottom: 2rem;">
                <p style="font-weight: 600; margin-bottom: 0.5rem;">📧 Check Your Email</p>
                <p style="margin: 0; font-size: 0.95rem;">We've sent a confirmation email with next steps</p>
            </div>
            
            <div style="background: #fff3e0; padding: 1.5rem; border-radius: 10px;">
                <p style="font-weight: 600; margin-bottom: 0.5rem;">📞 We'll Call You Soon</p>
                <p style="margin: 0; font-size: 0.95rem;">Our team will reach out within 24 hours to schedule your session</p>
            </div>
        </div>
    </section>
    
    <section class="what-next-section">
        <div class="container">
            <h2 style="text-align: center; margin-bottom: 3rem;">What Happens Next</h2>
            
            <div class="timeline">
                <div class="timeline-item">
                    <div class="timeline-icon">📧</div>
                    <div>
                        <h4 style="margin-bottom: 0.5rem;">Step 1: Check Your Email</h4>
                        <p style="color: #666; margin: 0;">You'll receive a confirmation email with our calendar link and preparation guide</p>
                    </div>
                </div>
                
                <div class="timeline-item">
                    <div class="timeline-icon">📅</div>
                    <div>
                        <h4 style="margin-bottom: 0.5rem;">Step 2: Schedule Your Session</h4>
                        <p style="color: #666; margin: 0;">We'll call you within 24 hours or you can book directly using the calendar link</p>
                    </div>
                </div>
                
                <div class="timeline-item">
                    <div class="timeline-icon">📝</div>
                    <div>
                        <h4 style="margin-bottom: 0.5rem;">Step 3: Prepare</h4>
                        <p style="color: #666; margin: 0;">Complete the short questionnaire so we can maximize your session time</p>
                    </div>
                </div>
                
                <div class="timeline-item">
                    <div class="timeline-icon">🎯</div>
                    <div>
                        <h4 style="margin-bottom: 0.5rem;">Step 4: Your Strategy Session</h4>
                        <p style="color: #666; margin: 0;">30 minutes of focused strategy to help you achieve your business goals</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <section class="value-props">
        <div class="container">
            <h2 style="text-align: center; margin-bottom: 1rem;">Why Work With Us?</h2>
            <p style="text-align: center; color: #666; font-size: 1.125rem; margin-bottom: 3rem;">
                Here's what makes SRIII Consulting different
            </p>
            
            <div class="props-grid">
                <div class="prop-card">
                    <div class="prop-icon">🏆</div>
                    <h4>Proven Track Record</h4>
                    <p style="color: #666;">500+ successful client engagements</p>
                </div>
                
                <div class="prop-card">
                    <div class="prop-icon">💼</div>
                    <h4>Industry Expertise</h4>
                    <p style="color: #666;">15+ years of consulting experience</p>
                </div>
                
                <div class="prop-card">
                    <div class="prop-icon">📈</div>
                    <h4>Real Results</h4>
                    <p style="color: #666;">Average 40% improvement in 90 days</p>
                </div>
                
                <div class="prop-card">
                    <div class="prop-icon">🤝</div>
                    <h4>Personalized Approach</h4>
                    <p style="color: #666;">Customized solutions for your business</p>
                </div>
            </div>
        </div>
    </section>
    
    <section style="padding: 4rem 2rem; background: #0066cc; color: white; text-align: center;">
        <div class="container">
            <h2 style="color: white; margin-bottom: 1rem;">Want to Learn More Right Now?</h2>
            <p style="font-size: 1.125rem; margin-bottom: 2rem; opacity: 0.95;">
                While you wait for your consultation, download our free business transformation guide
            </p>
            <a href="<?php echo esc_url(home_url('/free-guide')); ?>" class="btn btn-secondary" style="padding: 1rem 2rem; font-size: 1.125rem;">
                Download Free Guide
            </a>
        </div>
    </section>
    
    <section style="padding: 3rem 2rem; background: white; text-align: center;">
        <div class="container">
            <h3 style="margin-bottom: 1.5rem;">Connect With Us</h3>
            <p style="margin-bottom: 2rem; color: #666;">Follow us for daily insights and business tips</p>
            <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                <a href="#" class="btn btn-secondary" style="padding: 0.75rem 1.5rem;">LinkedIn</a>
                <a href="#" class="btn btn-secondary" style="padding: 0.75rem 1.5rem;">Facebook</a>
                <a href="#" class="btn btn-secondary" style="padding: 0.75rem 1.5rem;">Twitter</a>
                <a href="#" class="btn btn-secondary" style="padding: 0.75rem 1.5rem;">YouTube</a>
            </div>
        </div>
    </section>
</div>

<script>
// Track thank you page view
if (typeof gtag !== 'undefined') {
    gtag('event', 'page_view', {
        'page_title': 'Thank You - Consultation Booked',
        'page_location': window.location.href,
        'page_path': window.location.pathname
    });
}

// Facebook Pixel - thank you page
if (typeof fbq !== 'undefined') {
    fbq('track', 'CompleteRegistration');
}
</script>

<?php get_footer(); ?>
