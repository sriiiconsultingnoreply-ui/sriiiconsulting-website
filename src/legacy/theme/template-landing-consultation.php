<?php
/**
 * Template Name: Landing Page - Free Consultation
 * 
 * @package SRIII_Consulting
 */

get_header();
?>

<style>
    .site-header { display: none; }
    
    .consultation-hero {
        background: linear-gradient(135deg, #0066cc 0%, #004999 100%);
        color: white;
        padding: 3rem 2rem;
        text-align: center;
    }
    
    .consultation-hero h1 {
        color: white;
        font-size: 2.5rem;
        margin-bottom: 0.5rem;
    }
    
    .two-column-layout {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 3rem;
        max-width: 1200px;
        margin: -50px auto 0;
        padding: 0 2rem;
        position: relative;
        z-index: 10;
    }
    
    .form-column {
        background: white;
        padding: 2.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
    }
    
    .benefits-column {
        padding: 2.5rem;
        color: white;
    }
    
    .benefit-list {
        list-style: none;
        padding: 0;
    }
    
    .benefit-list li {
        padding: 1rem 0;
        border-bottom: 1px solid rgba(255,255,255,0.2);
        font-size: 1.125rem;
    }
    
    .benefit-list li:before {
        content: '✓ ';
        color: #4CAF50;
        font-weight: bold;
        margin-right: 0.5rem;
    }
    
    .urgency-banner {
        background: #ff6b35;
        color: white;
        text-align: center;
        padding: 1rem;
        font-weight: 600;
        font-size: 1.125rem;
    }
    
    .trust-section {
        padding: 4rem 2rem;
        background: #f8f9fa;
        text-align: center;
    }
    
    .trust-logos {
        display: flex;
        justify-content: center;
        gap: 3rem;
        flex-wrap: wrap;
        margin-top: 2rem;
        opacity: 0.6;
    }
    
    @media (max-width: 768px) {
        .two-column-layout {
            grid-template-columns: 1fr;
        }
        
        .benefits-column {
            order: 2;
            color: #1a1a1a;
        }
    }
</style>

<div class="landing-page consultation-landing">
    <div class="urgency-banner">
        ⏰ Limited Spots Available - Only 5 Consultation Slots Left This Month
    </div>
    
    <section class="consultation-hero">
        <div class="container">
            <h1>Get a FREE 30-Minute Strategy Session</h1>
            <p style="font-size: 1.25rem; margin-bottom: 0;">Valued at $500 - Yours FREE Today</p>
        </div>
    </section>
    
    <div class="two-column-layout">
        <div class="form-column">
            <h3 style="margin-bottom: 1.5rem; color: #1a1a1a;">Schedule Your Free Consultation</h3>
            <form id="consultation-booking-form" class="funnel-form">
                <div class="form-group">
                    <input type="text" name="name" class="form-control" placeholder="Full Name *" required>
                </div>
                
                <div class="form-group">
                    <input type="email" name="email" class="form-control" placeholder="Email Address *" required>
                </div>
                
                <div class="form-group">
                    <input type="tel" name="phone" class="form-control" placeholder="Phone Number *" required>
                </div>
                
                <div class="form-group">
                    <input type="text" name="company" class="form-control" placeholder="Company Name">
                </div>
                
                <div class="form-group">
                    <select name="challenge" class="form-control" required>
                        <option value="">What's your biggest challenge? *</option>
                        <option value="growth">Scaling/Growth Issues</option>
                        <option value="leadership">Leadership Development</option>
                        <option value="team">Team Performance</option>
                        <option value="strategy">Strategic Planning</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <select name="timeframe" class="form-control" required>
                        <option value="">When do you want to start? *</option>
                        <option value="asap">As soon as possible</option>
                        <option value="this-month">This month</option>
                        <option value="next-month">Next month</option>
                        <option value="exploring">Just exploring</option>
                    </select>
                </div>
                
                <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.125rem;">
                    Claim My FREE Consultation
                </button>
                
                <p style="text-align: center; font-size: 0.875rem; color: #666; margin-top: 1rem;">
                    🔒 Your information is 100% secure
                </p>
                
                <div id="consultation-message" style="display: none; margin-top: 1rem;"></div>
            </form>
        </div>
        
        <div class="benefits-column">
            <h3 style="margin-bottom: 2rem;">In This Free Session, You'll Discover:</h3>
            <ul class="benefit-list">
                <li>The #1 thing holding your business back from growth</li>
                <li>A customized roadmap for your specific situation</li>
                <li>Proven strategies that have worked for 500+ clients</li>
                <li>Exact steps to implement immediately</li>
                <li>Whether we're a good fit to work together</li>
            </ul>
            
            <div style="margin-top: 3rem; padding: 2rem; background: rgba(255,255,255,0.1); border-radius: 10px;">
                <h4 style="margin-bottom: 1rem;">No Pressure. No Obligation.</h4>
                <p>This is a genuine consultation to help you make progress. 
                If we're a fit to work together, great. If not, you'll still walk away with valuable insights.</p>
            </div>
        </div>
    </div>
    
    <section class="trust-section">
        <div class="container">
            <h2>Trusted By Industry Leaders</h2>
            <div class="trust-logos">
                <div style="font-size: 1.5rem; font-weight: 600; color: #0066cc;">Fortune 500</div>
                <div style="font-size: 1.5rem; font-weight: 600; color: #0066cc;">Forbes Featured</div>
                <div style="font-size: 1.5rem; font-weight: 600; color: #0066cc;">Inc. 5000</div>
            </div>
            
            <div style="margin-top: 3rem; padding: 2rem; background: white; border-radius: 10px; max-width: 800px; margin: 3rem auto;">
                <p style="font-style: italic; font-size: 1.125rem; margin-bottom: 1rem;">
                    "The free consultation alone provided more value than most paid consultants. 
                    Within 30 days of implementing their advice, we saw a 40% increase in team productivity."
                </p>
                <p style="font-weight: 600;">- Sarah Chen, CEO of TechVentures</p>
            </div>
        </div>
    </section>
    
    <section style="background: #0066cc; color: white; padding: 3rem 2rem; text-align: center;">
        <div class="container">
            <h2 style="color: white; margin-bottom: 1rem;">Ready to Transform Your Business?</h2>
            <p style="font-size: 1.25rem; margin-bottom: 2rem;">Book your free consultation now - spots are filling fast</p>
            <a href="#" onclick="document.getElementById('consultation-booking-form').scrollIntoView({behavior: 'smooth'}); return false;" 
               class="btn btn-secondary" style="padding: 1rem 3rem; font-size: 1.125rem;">
                Schedule My Free Session
            </a>
        </div>
    </section>
</div>

<script>
jQuery(document).ready(function($) {
    $('#consultation-booking-form').on('submit', function(e) {
        e.preventDefault();
        
        var $form = $(this);
        var $btn = $form.find('button[type="submit"]');
        var $message = $('#consultation-message');
        var originalText = $btn.text();
        
        $btn.prop('disabled', true).text('Scheduling...');
        
        $.ajax({
            url: '<?php echo admin_url('admin-ajax.php'); ?>',
            type: 'POST',
            data: {
                action: 'sriii_consultation_booking',
                nonce: '<?php echo wp_create_nonce('sriii-funnel'); ?>',
                name: $form.find('[name="name"]').val(),
                email: $form.find('[name="email"]').val(),
                phone: $form.find('[name="phone"]').val(),
                company: $form.find('[name="company"]').val(),
                challenge: $form.find('[name="challenge"]').val(),
                timeframe: $form.find('[name="timeframe"]').val()
            },
            success: function(response) {
                if (response.success) {
                    // Track conversion
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'conversion', {
                            'send_to': 'AW-XXXXXXX/XXXXXX',
                            'event_category': 'Consultation',
                            'event_label': 'Free Session Booked',
                            'value': 500
                        });
                    }
                    
                    // Facebook Pixel
                    if (typeof fbq !== 'undefined') {
                        fbq('track', 'Schedule', {value: 500, currency: 'USD'});
                    }
                    
                    window.location.href = '/thank-you-consultation/';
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
