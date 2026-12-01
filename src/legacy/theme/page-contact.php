<?php
/**
 * Template Name: Contact Page
 * 
 * Contact form with quick links to booking and services
 * 
 * @package SRIII_Consulting
 */

get_header();
?>

<!-- Page Header -->
<section class="page-header" style="background:white; padding: 4rem 0; color: black; text-align: center;">
    <div class="container">
        <h1 style="font-size: 3rem; color: #3B82F6;margin-bottom: 1rem; font-weight: 800;">Get In Touch</h1>
        <p style="font-size: 1.25rem; opacity: 0.95; max-width: 700px; margin: 0 auto;">
            Have questions? Ready to start your journey? We're here to help.
        </p>
    </div>
</section>

<!-- Quick Actions -->
<section style="padding: 3rem 0; background: var(--bg-blue-light);">
    <div class="container">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; max-width: 900px; margin: 0 auto;">
            <a href="<?php echo esc_url(home_url('/booking')); ?>" style="background: white; padding: 2rem; border-radius: 12px; text-align: center; text-decoration: none; color: inherit; box-shadow: 0 2px 10px rgba(0,0,0,0.06); transition: var(--transition);">
                <div style="font-size: 2.5rem; margin-bottom: 1rem;">📅</div>
                <h3 style="font-size: 1.125rem; margin-bottom: 0.5rem; color: var(--text-dark);">Book a Session</h3>
                <p style="color: var(--text-medium); font-size: 0.938rem;">Schedule your free consultation</p>
            </a>
            
            <a href="<?php echo esc_url(home_url('/service')); ?>" style="background: white; padding: 2rem; border-radius: 12px; text-align: center; text-decoration: none; color: inherit; box-shadow: 0 2px 10px rgba(0,0,0,0.06); transition: var(--transition);">
                <div style="font-size: 2.5rem; margin-bottom: 1rem;">💼</div>
                <h3 style="font-size: 1.125rem; margin-bottom: 0.5rem; color: var(--text-dark);">View Services</h3>
                <p style="color: var(--text-medium); font-size: 0.938rem;">Explore all our programs</p>
            </a>
            
            <a href="<?php echo esc_url(home_url('/knowledge-hub')); ?>" style="background: white; padding: 2rem; border-radius: 12px; text-align: center; text-decoration: none; color: inherit; box-shadow: 0 2px 10px rgba(0,0,0,0.06); transition: var(--transition);">
                <div style="font-size: 2.5rem; margin-bottom: 1rem;">📚</div>
                <h3 style="font-size: 1.125rem; margin-bottom: 0.5rem; color: var(--text-dark);">Free Resources</h3>
                <p style="color: var(--text-medium); font-size: 0.938rem;">Download toolkits & guides</p>
            </a>
        </div>
    </div>
</section>

<!-- Main Content -->
<section style="padding: 5rem 0;">
    <div class="container">
        <div class="contact-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: start;">
            
            <!-- Contact Form -->
            <div>
                <h2 style="font-size: 2rem;color: #3B82F6; margin-bottom: 1.5rem;">Send Us a Message</h2>
                <p style="color: var(--text-medium); margin-bottom: 2rem; line-height: 1.7;">
                    Fill out the form below and we'll get back to you within 24-48 hours. For urgent matters, please call us directly.
                </p>
                
                <form id="contact-form" style="background: white; padding: 2.5rem; border-radius: 15px; box-shadow: 0 4px 20px rgba(0,0,0,0.08);">
                    <div class="name-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-dark);">First Name *</label>
                            <input type="text" name="first_name" id="contact-first-name" required style="width: 100%; padding: 0.875rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-dark);">Last Name *</label>
                            <input type="text" name="last_name" id="contact-last-name" required style="width: 100%; padding: 0.875rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-dark);">Email Address *</label>
                        <input type="email" name="email" id="contact-email" required style="width: 100%; padding: 0.875rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
                    </div>
                    
                    <div style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-dark);">Phone Number</label>
                        <input type="tel" name="phone" id="contact-phone" style="width: 100%; padding: 0.875rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
                    </div>
                    
                    <div style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-dark);">Reason for Contact *</label>
                        <select name="reason" id="contact-reason" required style="width: 100%; padding: 0.875rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem; color: var(--text-medium);">
                            <option value="">Please select...</option>
                            <option value="general">General Inquiry</option>
                            <option value="services">Questions About Services</option>
                            <option value="partnership">Partnership Opportunity</option>
                            <option value="speaking">Speaking Engagement</option>
                            <option value="press">Press/Media</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-dark);">Message *</label>
                        <textarea name="message" id="contact-message" rows="5" required style="width: 100%; padding: 0.875rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem; resize: vertical;"></textarea>
                    </div>
                    
                    <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.125rem;">Send Message</button>
                    
                    <div id="form-response" style="margin-top: 1rem; padding: 1rem; border-radius: 8px; display: none;"></div>
                </form>
            </div>
            
            <!-- Contact Info & FAQ -->
            <div>
                <!-- Contact Information -->
                <div style="background: var(--bg-light); padding: 2.5rem; border-radius: 15px; margin-bottom: 2rem;">
                    <h3 style="font-size: 1.5rem; margin-bottom: 1.5rem;">Contact Information</h3>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <div style="display: flex; align-items: start; gap: 1rem; margin-bottom: 1rem;">
                            <div style="color: var(--primary-color); font-size: 1.25rem;">📧</div>
                            <div>
                                <div style="font-weight: 600; margin-bottom: 0.25rem;">Email</div>
                                <a href="mailto:sriii2000@gmail.com" style="color: var(--primary-color);">sriii2000@gmail.com</a>
                            </div>
                        </div>
                        
                        <div style="display: flex; align-items: start; gap: 1rem; margin-bottom: 1rem;">
                            <div style="color: var(--primary-color); font-size: 1.25rem;">📞</div>
                            <div>
                                <div style="font-weight: 600; margin-bottom: 0.25rem;">Phone</div>
                                <a href="tel:+12672426626" style="color: var(--primary-color);">267-242-6626</a>
                            </div>
                        </div>
                        
                        <div style="display: flex; align-items: start; gap: 1rem;">
                            <div style="color: var(--primary-color); font-size: 1.25rem;">🕐</div>
                            <div>
                                <div style="font-weight: 600; margin-bottom: 0.25rem;">Business Hours</div>
                                <div style="color: var(--text-medium); line-height: 1.6;">
                                    Monday - Friday: 9:00 AM - 6:00 PM EST<br>
                                    Saturday: 10:00 AM - 2:00 PM EST<br>
                                    Sunday: Closed
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div style="border-top: 1px solid var(--border-color); padding-top: 1.5rem;">
                        <div style="font-weight: 600; margin-bottom: 1rem;">Follow Us</div>
                        <div style="display: flex; gap: 1rem; align-items:center;">
                            <a href="https://www.facebook.com/sriii2000/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" style="width: 40px; height: 40px; background: var(--primary-color); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; transition: var(--transition);">
                                <img src="https://cdn.simpleicons.org/facebook/FFFFFF" alt="Facebook" width="20" height="20" style="display:block;" />
                            </a>
                            <a href="https://www.linkedin.com/in/sriiiconsulting/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" style="width: 40px; height: 40px; background: var(--primary-color); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; transition: var(--transition);">
                                <svg width="20" height="20" viewBox="0 0 24 24" role="img" aria-hidden="true" focusable="false" style="display:block;">
                                    <path fill="#FFFFFF" d="M22.225 0H1.771C.792 0 0 .77 0 1.724v20.552C0 23.23.792 24 1.771 24H22.23C23.2 24 24 23.23 24 22.276V1.724C24 .77 23.2 0 22.225 0zM7.917 20.452H4.755V9h3.162v11.452zM6.336 7.433A1.812 1.812 0 1 1 6.337 3.81a1.812 1.812 0 0 1 0 3.623zM20.447 20.452H17.21V14.8c0-1.345-.026-3.078-1.877-3.078-1.88 0-2.169 1.463-2.169 2.975v5.755H9.004V9h3.113v1.561h.045c.435-.823 1.498-1.692 3.077-1.692 3.293 0 3.899 2.168 3.899 4.994v6.589z"/>
                                </svg>
                            </a>
                            <a href="https://www.instagram.com/sriii2000/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" style="width: 40px; height: 40px; background: var(--primary-color); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; transition: var(--transition);">
                                <img src="https://cdn.simpleicons.org/instagram/FFFFFF" alt="Instagram" width="20" height="20" style="display:block;" />
                            </a>
                            <a href="https://x.com/sriii2000" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" title="X (Twitter)" style="width: 40px; height: 40px; background: var(--primary-color); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; transition: var(--transition);">
                                <img src="https://cdn.simpleicons.org/x/FFFFFF" alt="X (Twitter)" width="20" height="20" style="display:block;" />
                            </a>
                        </div>
                    </div>
                </div>
                
                <!-- FAQ Accordion -->
                <div>
                    <h3 style="font-size: 1.5rem; margin-bottom: 1.5rem;">Frequently Asked Questions</h3>
                    
                    <div class="faq-accordion">
                        <div class="faq-item" style="background: white; padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; cursor: pointer; box-shadow: 0 2px 10px rgba(0,0,0,0.06);">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <h4 style="font-size: 1.125rem; margin: 0;">How quickly can I expect a response?</h4>
                                <span style="color: var(--primary-color); font-size: 1.25rem;">+</span>
                            </div>
                            <div class="faq-answer" style="display: none; padding-top: 1rem; color: var(--text-medium); line-height: 1.7;">
                                We typically respond to all inquiries within 24-48 business hours. For urgent matters, please call us directly during business hours.
                            </div>
                        </div>
                        
                        <div class="faq-item" style="background: white; padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; cursor: pointer; box-shadow: 0 2px 10px rgba(0,0,0,0.06);">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <h4 style="font-size: 1.125rem; margin: 0;">Do you offer free consultations?</h4>
                                <span style="color: var(--primary-color); font-size: 1.25rem;">+</span>
                            </div>
                            <div class="faq-answer" style="display: none; padding-top: 1rem; color: var(--text-medium); line-height: 1.7;">
                                Yes! We offer complimentary 30-minute discovery calls to discuss your goals and see if we're a good fit. Book yours today!
                            </div>
                        </div>
                        
                        <div class="faq-item" style="background: white; padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; cursor: pointer; box-shadow: 0 2px 10px rgba(0,0,0,0.06);">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <h4 style="font-size: 1.125rem; margin: 0;">What services do you offer?</h4>
                                <span style="color: var(--primary-color); font-size: 1.25rem;">+</span>
                            </div>
                            <div class="faq-answer" style="display: none; padding-top: 1rem; color: var(--text-medium); line-height: 1.7;">
                                We offer 1-on-1 coaching, business consulting, training programs, and our signature Side Hustle Accelerator. Visit our Services page for full details.
                            </div>
                        </div>
                        
                        <div class="faq-item" style="background: white; padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; cursor: pointer; box-shadow: 0 2px 10px rgba(0,0,0,0.06);">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <h4 style="font-size: 1.125rem; margin: 0;">Do you work with clients outside the US?</h4>
                                <span style="color: var(--primary-color); font-size: 1.25rem;">+</span>
                            </div>
                            <div class="faq-answer" style="display: none; padding-top: 1rem; color: var(--text-medium); line-height: 1.7;">
                                Absolutely! All our services are delivered virtually, so we can work with clients anywhere in the world.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Newsletter Signup -->
<section style="padding: 5rem 0; background: var(--bg-blue-light);">
    <div class="container">
        <div style="max-width: 700px; margin: 0 auto; text-align: center;">
            <h2 style="font-size: 2rem; margin-bottom: 1rem;">Stay Connected</h2>
            <p style="font-size: 1.125rem; color: var(--text-medium); margin-bottom: 2rem;">
                Join our community and receive weekly tips, resources, and exclusive offers
            </p>
            
            <form class="newsletter-form" style="display: flex; gap: 0.75rem; max-width: 500px; margin: 0 auto;">
                <input type="email" name="email" placeholder="Your email address" required style="flex: 1; padding: 0.875rem 1.5rem; border: 1px solid var(--border-color); border-radius: 50px; font-size: 1rem;">
                <button type="submit" class="btn btn-primary" style="padding: 0.875rem 2rem; border-radius: 50px; white-space: nowrap;">Subscribe</button>
            </form>
        </div>
    </div>
</section>

<script>
jQuery(document).ready(function($) {
    // Contact form submission
    $('#contact-form').on('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: ($('#contact-first-name').val() + ' ' + $('#contact-last-name').val()).trim(),
            email: $('#contact-email').val(),
            phone: $('#contact-phone').val(),
            message: ($('#contact-reason').val() + '\n\n' + $('#contact-message').val()).trim(),
            action: 'sriii_handle_contact_form',
            nonce: sriiiAjax.nonce
        };
        
        $.ajax({
            url: sriiiAjax.ajax_url,
            type: 'POST',
            data: formData,
            beforeSend: function() {
                $('#contact-form button[type="submit"]').text('Sending...').prop('disabled', true);
            },
            success: function(response) {
                $('#form-response')
                    .show()
                    .css({'background': 'var(--success-color)', 'color': 'white'})
                    .text('Thank you! We\'ll be in touch soon.');
                $('#contact-form')[0].reset();
                
                setTimeout(function() {
                    window.location.href = '/thank-you';
                }, 2000);
            },
            error: function(xhr, status, error) {
                $('#form-response')
                    .show()
                    .css({'background': 'var(--error-color)', 'color': 'white'})
                    .text('Something went wrong. Please try again.');
                $('#contact-form button[type="submit"]').text('Send Message').prop('disabled', false);
            }
        });
    });
    
    // FAQ accordion
    $('.faq-item').on('click', function() {
        const answer = $(this).find('.faq-answer');
        const icon = $(this).find('span');
        
        if (answer.is(':visible')) {
            answer.slideUp();
            icon.text('+');
        } else {
            $('.faq-answer').slideUp();
            $('.faq-item span').text('+');
            answer.slideDown();
            icon.text('−');
        }
    });
});
</script>

<?php get_footer(); ?>
