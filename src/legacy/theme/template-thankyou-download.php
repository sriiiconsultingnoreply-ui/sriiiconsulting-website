<?php
/**
 * Template Name: Thank You - Download
 * 
 * @package SRIII_Consulting
 */

get_header();
?>

<style>
    .site-header { display: none; }
    
    .thank-you-container {
        min-height: 80vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 3rem 2rem;
        background: linear-gradient(135deg, #0066cc 0%, #004999 100%);
        color: white;
        text-align: center;
    }
    
    .thank-you-content {
        max-width: 700px;
        background: rgba(255,255,255,0.1);
        padding: 3rem;
        border-radius: 20px;
        backdrop-filter: blur(10px);
    }
    
    .success-icon {
        font-size: 5rem;
        margin-bottom: 1rem;
        animation: scaleIn 0.5s ease-out;
    }
    
    @keyframes scaleIn {
        from { transform: scale(0); }
        to { transform: scale(1); }
    }
    
    .thank-you-content h1 {
        color: white;
        margin-bottom: 1rem;
    }
    
    .download-box {
        background: white;
        color: #1a1a1a;
        padding: 2rem;
        border-radius: 10px;
        margin: 2rem 0;
    }
    
    .next-steps {
        background: rgba(255,255,255,0.95);
        color: #1a1a1a;
        padding: 3rem 2rem;
        text-align: center;
    }
    
    .steps-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 2rem;
        max-width: 900px;
        margin: 2rem auto;
    }
    
    .step-item {
        padding: 1.5rem;
    }
    
    .step-number {
        width: 50px;
        height: 50px;
        background: #0066cc;
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        font-weight: 700;
        margin: 0 auto 1rem;
    }
</style>

<div class="thank-you-page">
    <section class="thank-you-container">
        <div class="thank-you-content">
            <div class="success-icon">✅</div>
            <h1>Success! Check Your Email</h1>
            <p style="font-size: 1.25rem; margin-bottom: 2rem;">
                We've sent your free guide to your email inbox.
            </p>
            
            <div class="download-box">
                <h3 style="margin-bottom: 1rem; color: #0066cc;">Download Your Guide Now</h3>
                <p style="margin-bottom: 1.5rem;">Click the button below to download immediately:</p>
                <a href="<?php echo esc_url( get_stylesheet_directory_uri() . '/docs/toolkit.pdf' ); ?>" 
                   class="btn btn-primary" 
                   style="display: inline-block; padding: 1rem 2rem; font-size: 1.125rem;"
                   download>
                    📥 Download Guide (PDF)
                </a>
            </div>
            
            <p style="font-size: 0.875rem; opacity: 0.9;">
                Didn't receive the email? Check your spam folder or <a href="<?php echo esc_url(home_url('/contact')); ?>" style="color: white; text-decoration: underline;">contact us</a>
            </p>
        </div>
    </section>
    
    <section class="next-steps">
        <div class="container">
            <h2 style="margin-bottom: 2rem;">What Happens Next?</h2>
            
            <div class="steps-grid">
                <div class="step-item">
                    <div class="step-number">1</div>
                    <h4>Read the Guide</h4>
                    <p>Take 15 minutes to review the strategies</p>
                </div>
                
                <div class="step-item">
                    <div class="step-number">2</div>
                    <h4>Implement</h4>
                    <p>Start applying the techniques to your business</p>
                </div>
                
                <div class="step-item">
                    <div class="step-number">3</div>
                    <h4>Get Support</h4>
                    <p>Book a free consultation for personalized guidance</p>
                </div>
            </div>
            
            <div style="margin-top: 3rem; padding: 2rem; background: #f8f9fa; border-radius: 10px; max-width: 600px; margin: 3rem auto 0;">
                <h3 style="margin-bottom: 1rem;">Want Personalized Help?</h3>
                <p style="margin-bottom: 1.5rem;">
                    Schedule a free 30-minute strategy session to discuss your specific situation
                </p>
                <a href="<?php echo esc_url(home_url('/free-consultation')); ?>" class="btn btn-primary" style="padding: 1rem 2rem;">
                    Book Free Consultation
                </a>
            </div>
        </div>
    </section>
    
    <section style="padding: 3rem 2rem; background: white; text-align: center;">
        <div class="container">
            <h3 style="margin-bottom: 1.5rem;">Join Our Community</h3>
            <p style="margin-bottom: 2rem;">Stay connected for more insights and exclusive content</p>
            <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                <a href="#" class="btn btn-secondary">Follow on LinkedIn</a>
                <a href="#" class="btn btn-secondary">Join Facebook Group</a>
                <a href="#" class="btn btn-secondary">Subscribe to YouTube</a>
            </div>
        </div>
    </section>
</div>

<script>
// Track page view
if (typeof gtag !== 'undefined') {
    gtag('event', 'page_view', {
        'page_title': 'Thank You - Download',
        'page_location': window.location.href,
        'page_path': window.location.pathname
    });
}

// Track download click
document.querySelector('a[download]').addEventListener('click', function() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'file_download', {
            'file_name': 'business-transformation-guide.pdf',
            'link_text': 'Download Guide'
        });
    }
});
</script>

<?php get_footer(); ?>
