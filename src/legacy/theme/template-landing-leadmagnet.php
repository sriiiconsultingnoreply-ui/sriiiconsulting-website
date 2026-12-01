<?php
/**
 * Template Name: Landing Page - Lead Magnet
 * 
 * @package SRIII_Consulting
 */

get_header();
?>

<style>
    .site-header { display: none; }
    .site-footer { margin-top: 0; }
    
    .landing-hero {
        background: linear-gradient(135deg, #0066cc 0%, #004999 100%);
        color: white;
        padding: 4rem 2rem;
        text-align: center;
    }
    
    .landing-hero h1 {
        color: white;
        font-size: 3rem;
        margin-bottom: 1rem;
    }
    
    .landing-hero .subtitle {
        font-size: 1.5rem;
        margin-bottom: 2rem;
        opacity: 0.95;
    }
    
    .lead-magnet-form {
        max-width: 500px;
        margin: -50px auto 0;
        background: white;
        padding: 2.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        position: relative;
        z-index: 10;
    }
    
    .benefits-section {
        padding: 6rem 2rem 4rem;
        background: #f8f9fa;
    }
    
    .benefits-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 2rem;
        max-width: 1200px;
        margin: 3rem auto 0;
    }
    
    .benefit-item {
        text-align: center;
        padding: 2rem;
    }
    
    .benefit-icon {
        font-size: 3rem;
        color: #0066cc;
        margin-bottom: 1rem;
    }
    
    .proof-section {
        padding: 4rem 2rem;
        text-align: center;
        background: white;
    }
    
    .testimonial-slider {
        max-width: 800px;
        margin: 2rem auto;
        padding: 2rem;
        background: #f8f9fa;
        border-radius: 10px;
    }
</style>

<div class="landing-page">
    <section class="landing-hero">
        <div class="container">
            <h1>FREE Guide: 7 Strategies to Transform Your Business</h1>
            <p class="subtitle">Download our comprehensive guide and start seeing results in 30 days</p>
        </div>
    </section>
    
    <div class="container">
        <div class="lead-magnet-form">
            <h3 style="text-align: center; margin-bottom: 1.5rem; color: #1a1a1a;">Get Instant Access</h3>
            <form id="lead-magnet-form" class="funnel-form">
                <div class="form-group">
                    <input type="text" name="first_name" class="form-control" placeholder="First Name *" required>
                </div>
                <div class="form-group">
                    <input type="email" name="email" class="form-control" placeholder="Email Address *" required>
                </div>
                <div class="form-group">
                    <select name="business_type" class="form-control" required>
                        <option value="">Business Type *</option>
                        <option value="startup">Startup</option>
                        <option value="smb">Small/Medium Business</option>
                        <option value="enterprise">Enterprise</option>
                        <option value="nonprofit">Nonprofit</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.125rem;">
                    Download FREE Guide Now
                </button>
                <p style="text-align: center; font-size: 0.875rem; color: #666; margin-top: 1rem;">
                    🔒 We respect your privacy. Unsubscribe anytime.
                </p>
                <div id="lead-form-message" style="display: none; margin-top: 1rem;"></div>
            </form>
        </div>
    </div>
    
    <section class="benefits-section">
        <div class="container">
            <h2 style="text-align: center; margin-bottom: 1rem;">What You'll Learn</h2>
            <p style="text-align: center; color: #666; font-size: 1.125rem; margin-bottom: 3rem;">
                Proven strategies used by successful organizations
            </p>
            
            <div class="benefits-grid">
                <div class="benefit-item">
                    <div class="benefit-icon">📈</div>
                    <h4>Accelerate Growth</h4>
                    <p>Learn the frameworks top companies use to scale efficiently</p>
                </div>
                
                <div class="benefit-item">
                    <div class="benefit-icon">👥</div>
                    <h4>Build Strong Teams</h4>
                    <p>Discover how to create high-performing, engaged teams</p>
                </div>
                
                <div class="benefit-item">
                    <div class="benefit-icon">💡</div>
                    <h4>Strategic Planning</h4>
                    <p>Master the art of strategic thinking and execution</p>
                </div>
                
                <div class="benefit-item">
                    <div class="benefit-icon">🎯</div>
                    <h4>Focus on Results</h4>
                    <p>Implement metrics that actually drive business outcomes</p>
                </div>
            </div>
        </div>
    </section>
    
    <section class="proof-section">
        <div class="container">
            <h2>Join 10,000+ Business Leaders</h2>
            <div class="testimonial-slider">
                <p style="font-style: italic; font-size: 1.125rem; margin-bottom: 1rem;">
                    "This guide provided actionable insights that transformed our approach to leadership. 
                    Highly recommended for any serious business owner."
                </p>
                <p style="font-weight: 600;">- Michael Thompson, CEO of GrowthTech</p>
            </div>
        </div>
    </section>
</div>

<script>
jQuery(document).ready(function($) {
    $('#lead-magnet-form').on('submit', function(e) {
        e.preventDefault();
        
        var $form = $(this);
        var $btn = $form.find('button[type="submit"]');
        var $message = $('#lead-form-message');
        var originalText = $btn.text();
        
        $btn.prop('disabled', true).text('Processing...');
        
        $.ajax({
            url: '<?php echo esc_url( admin_url('admin-ajax.php') ); ?>',
            type: 'POST',
            data: {
                action: 'sriii_lead_magnet',
                // Match the centralized AJAX nonce used in theme scripts
                nonce: '<?php echo wp_create_nonce('sriii-ajax-nonce'); ?>',
                first_name: $form.find('[name="first_name"]').val(),
                email: $form.find('[name="email"]').val(),
                business_type: $form.find('[name="business_type"]').val()
            },
            success: function(response) {
                if (response.success) {
                    // Track conversion
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'conversion', {
                            'send_to': 'AW-XXXXXXX/XXXXXX',
                            'event_category': 'Lead Magnet',
                            'event_label': 'Guide Download'
                        });
                    }
                    
                    // Redirect to thank you page with download
                    window.location.href = '/thank-you-download/?guide=business-transformation';
                } else {
                    $btn.prop('disabled', false).text(originalText);
                    $message.removeClass('success').addClass('error')
                           .html('Error: ' + response.data.message)
                           .fadeIn();
                }
            }
        });
    });
});
</script>

<?php get_footer(); ?>
