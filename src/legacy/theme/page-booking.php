<?php
/**
 * Template Name: Booking Page
 * Request a Session ,  inquiry-based flow (no pricing). Qualified applicants receive a personalized scheduling link.
 *
 * @package SRIII_Consulting
 */

get_header();
?>

<!-- Page Header -->
<section class="page-header" style="background: white; padding: 3rem 0; color: black; text-align: center;">
    <div class="container" style="max-width: 720px; margin: 0 auto;">
        <h1 style="font-size: 2.5rem; margin-bottom: 0.75rem; font-weight: 800;">Let's Connect</h1>
        <p style="font-size: 1.125rem; line-height: 1.7; color: #374151;">
            Tell us a bit about what support you're looking for. We'll follow up with next steps and the best way to work together.
        </p>
        <p style="font-size: 0.95rem; color: #6b7280; margin-top: 1rem;">
            ℹ️ After review, qualified applicants will receive a personalized scheduling link.
        </p>
    </div>
</section>

<section style="padding: 4rem 0; background: var(--bg-light, #F8FAFC);">
    <div class="container" style="max-width: 680px; margin: 0 auto;">
        <div class="booking-wrapper" style="background: white; padding: 3rem; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.08);">
            
            <form id="booking-request-form" method="post" action="/booking" onsubmit="return false;">
                <div id="booking-status-message" class="booking-status-message" aria-live="polite"></div>
                
                <!-- What Are You Interested In? -->
                <div style="margin-bottom: 2.5rem;">
                    <h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 1.25rem; color: #111827;">What Are You Interested In?</h2>
                    <p style="font-size: 0.95rem; color: #6b7280; margin-bottom: 1.25rem;">Select one that best fits your needs:</p>
                    
                    <div style="display: flex; flex-wrap: wrap; gap: 1rem;">
                        <label class="interest-option" style="display: inline-block; flex: 1; min-width: 260px; padding: 1.25rem 1.5rem; border: 2px solid #e5e7eb; border-radius: 12px; cursor: pointer; transition: all 0.2s; text-align: left;">
                            <input type="radio" name="interest" value="clarity_call" required style="margin-right: 0.75rem; vertical-align: top;">
                            <strong style="font-weight: 700; color: #111827;">🔍 Clarity Call (30 mins)</strong>
                            <p style="margin: 0.5rem 0 0 1.75rem; font-size: 0.95rem; color: #6b7280; line-height: 1.5;">Let's explore your business goals and how SriiiConsulting can support you.</p>
                        </label>
                        
                        <label class="interest-option" style="display: inline-block; flex: 1; min-width: 260px; padding: 1.25rem 1.5rem; border: 2px solid #e5e7eb; border-radius: 12px; cursor: pointer; transition: all 0.2s; text-align: left;">
                            <input type="radio" name="interest" value="coaching_session" style="margin-right: 0.75rem; vertical-align: top;">
                            <strong style="font-weight: 700; color: #111827;">🧭 Coaching Session (60 mins)</strong>
                            <p style="margin: 0.5rem 0 0 1.75rem; font-size: 0.95rem; color: #6b7280; line-height: 1.5;">One-on-one support to clarify your next moves.</p>
                        </label>
                        
                        <label class="interest-option" style="display: inline-block; flex: 1; min-width: 260px; padding: 1.25rem 1.5rem; border: 2px solid #e5e7eb; border-radius: 12px; cursor: pointer; transition: all 0.2s; text-align: left;">
                            <input type="radio" name="interest" value="strategy_session" style="margin-right: 0.75rem; vertical-align: top;">
                            <strong style="font-weight: 700; color: #111827;">🛠️ Strategy Session (90 mins)</strong>
                            <p style="margin: 0.5rem 0 0 1.75rem; font-size: 0.95rem; color: #6b7280; line-height: 1.5;">We'll co-create an action plan tailored to your business.</p>
                        </label>
                        
                        <label class="interest-option" style="display: inline-block; flex: 1; min-width: 260px; padding: 1.25rem 1.5rem; border: 2px solid #e5e7eb; border-radius: 12px; cursor: pointer; transition: all 0.2s; text-align: left;">
                            <input type="radio" name="interest" value="workshop_accelerator" style="margin-right: 0.75rem; vertical-align: top;">
                            <strong style="font-weight: 700; color: #111827;">🧑🏾‍🤝‍🧑🏾 Workshop or Accelerator Info</strong>
                            <p style="margin: 0.5rem 0 0 1.75rem; font-size: 0.95rem; color: #6b7280; line-height: 1.5;">Interested in our Side Hustle Accelerator or upcoming workshops? Start here.</p>
                        </label>
                    </div>
                </div>
                
                <!-- Tell Us About You -->
                <div style="margin-bottom: 2rem;">
                    <h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 1.25rem; color: #111827;">Tell Us About You</h2>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <label for="full_name" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">Full Name *</label>
                        <input type="text" id="full_name" name="full_name" required placeholder="Your name" style="width: 100%; padding: 0.875rem 1rem; border: 1px solid #e5e7eb; border-radius: 10px; font-size: 1rem;">
                    </div>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <label for="email" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">Email *</label>
                        <input type="email" id="email" name="email" required placeholder="you@example.com" style="width: 100%; padding: 0.875rem 1rem; border: 1px solid #e5e7eb; border-radius: 10px; font-size: 1rem;">
                    </div>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <label for="business_name" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">Business Name <span style="font-weight: 400; color: #9ca3af;">(if applicable)</span></label>
                        <input type="text" id="business_name" name="business_name" placeholder="Your business or side hustle name" style="width: 100%; padding: 0.875rem 1rem; border: 1px solid #e5e7eb; border-radius: 10px; font-size: 1rem;">
                    </div>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <label for="stage" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">What stage are you in? *</label>
                        <select id="stage" name="stage" required style="width: 100%; padding: 0.875rem 1rem; border: 1px solid #e5e7eb; border-radius: 10px; font-size: 1rem;">
                            <option value="">Select...</option>
                            <option value="just_starting">Just starting</option>
                            <option value="early_growth">In early growth</option>
                            <option value="looking_to_scale">Looking to scale</option>
                        </select>
                    </div>
                    
                    <div style="margin-bottom: 1.5rem;">
                        <label for="anything_else" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">Anything else you'd like us to know?</label>
                        <textarea id="anything_else" name="anything_else" rows="4" placeholder="Tell us more about your goals or questions..." style="width: 100%; padding: 0.875rem 1rem; border: 1px solid #e5e7eb; border-radius: 10px; font-size: 1rem; resize: vertical;"></textarea>
                    </div>
                </div>
                
                <input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('sriii-ajax-nonce')); ?>">
                
                <button type="submit" id="submit-request-btn" style="width: 100%; padding: 1rem 1.5rem; background: #4c82ff; color: white; border: none; border-radius: 12px; font-weight: 700; font-size: 1.1rem; cursor: pointer; box-shadow: 0 4px 14px rgba(76,130,255,0.35);">
                    Submit Request
                </button>
            </form>
            
        </div>
    </div>
</section>

<style>
.interest-option { box-sizing: border-box; }
.interest-option:hover { border-color: #93b4ff !important; background: #f8faff; }
.interest-option:has(input:checked) { border-color: #4c82ff !important; background: #eef3ff; }
.booking-status-message { display: none; margin-bottom: 1.5rem; padding: 0.85rem 1rem; border-radius: 12px; border: 1px solid transparent; font-weight: 600; font-size: 1rem; }
.booking-status-message.visible { display: block; animation: bookingMessageFade 0.32s ease; }
.booking-status-message.status-success { background: #e0efff; border-color: #93c5fd; color: #1d4ed8; }
.booking-status-message.status-error { background: #fee2e2; border-color: #fca5a5; color: #b91c1c; }
.booking-status-message.status-info { background: #f0f9ff; border-color: #bfdbfe; color: #1d4ed8; }
@keyframes bookingMessageFade { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
</style>

<script>
(function() {
    var form = document.getElementById('booking-request-form');
    if (!form) return;
    if (form.getAttribute('data-sriii-booking-init') === '1') return;
    form.setAttribute('data-sriii-booking-init', '1');
    var statusMessage = document.getElementById('booking-status-message');
    var btn = document.getElementById('submit-request-btn');
    var thankYouBase = '/thank-you-booking';
    var bookingInFlight = false;

    function getSessionId() {
        try {
            var key = 'sriii_session_id';
            var existing = window.sessionStorage.getItem(key);
            if (existing) return existing;
            var created = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
            window.sessionStorage.setItem(key, created);
            return created;
        } catch (e) {
            return '';
        }
    }

    function getAttributionMeta() {
        try {
            var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'msclkid', 'ttclid', 'first_landing_page', 'first_seen_at', 'last_seen_at'];
            var out = {};
            for (var i = 0; i < keys.length; i++) {
                var val = window.localStorage.getItem('sriii_attr_' + keys[i]);
                if (val) out[keys[i]] = val;
            }
            return out;
        } catch (e) {
            return {};
        }
    }

    function showStatus(type, text) {
        if (!statusMessage) return;
        statusMessage.className = 'booking-status-message';
        if (!text) return;
        statusMessage.classList.add('visible', 'status-' + type);
        statusMessage.textContent = text;
    }

    var interestOptions = document.querySelectorAll('.interest-option');
    interestOptions.forEach(function(opt) {
        opt.addEventListener('click', function() {
            interestOptions.forEach(function(o) {
                o.style.borderColor = '#e5e7eb';
                o.style.background = 'white';
            });
            opt.style.borderColor = '#4c82ff';
            opt.style.background = '#eef3ff';
        });
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (bookingInFlight) return;

        var interestEl = form.querySelector('input[name="interest"]:checked');
        var interest = interestEl ? interestEl.value : '';
        if (!interest) {
            showStatus('error', 'Choose the service that fits your goals so we can personalize your request.');
            return;
        }

        var interestLabels = {
            clarity_call: 'Clarity Call (30 mins)',
            coaching_session: 'Coaching Session (60 mins)',
            strategy_session: 'Strategy Session (90 mins)',
            workshop_accelerator: 'Workshop or Accelerator Info'
        };

        var emailEl = document.getElementById('email');
        var email = emailEl ? String(emailEl.value || '').trim() : '';
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailPattern.test(email)) {
            showStatus('error', 'Please enter a valid email address.');
            return;
        }

        var nonce = (typeof window.sriiiAjax !== 'undefined' && window.sriiiAjax && window.sriiiAjax.nonce) ? window.sriiiAjax.nonce : '';
        var params = new URLSearchParams();
        params.set('action', 'sriii_handle_booking_local');
        params.set('nonce', nonce);
        params.set('full_name', (document.getElementById('full_name') && document.getElementById('full_name').value) || '');
        params.set('email', email);
        params.set('business_name', (document.getElementById('business_name') && document.getElementById('business_name').value) || '');
        params.set('stage', (document.getElementById('stage') && document.getElementById('stage').value) || '');
        params.set('anything_else', (document.getElementById('anything_else') && document.getElementById('anything_else').value) || '');
        params.set('service', interest);
        params.set('serviceName', interestLabels[interest] || interest);
        params.set('duration', interest === 'clarity_call' ? '30' : (interest === 'coaching_session' ? '60' : (interest === 'strategy_session' ? '90' : '0')));
        params.set('price', '0');
        params.set('date', '');
        params.set('time', '');
        params.set('phone', '');
        params.set('sessionId', getSessionId());
        params.set('page', window.location.pathname);

        var attr = getAttributionMeta();
        Object.keys(attr).forEach(function(k) {
            params.set(k, attr[k]);
        });

        bookingInFlight = true;
        if (btn) {
            btn.disabled = true;
            btn.textContent = 'Submitting…';
        }
        showStatus('info', 'Sending your request…');

        var ajaxUrl = (typeof window.sriiiAjax !== 'undefined' && window.sriiiAjax && window.sriiiAjax.ajax_url) ? window.sriiiAjax.ajax_url : '/api/ajax';

        fetch(ajaxUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: params.toString()
        })
            .then(function(res) {
                return res.json().catch(function() {
                    return { success: false, data: { message: 'Invalid response from server.' } };
                });
            })
            .then(function(response) {
                if (response.success) {
                    var message = (response.data && response.data.message) ? response.data.message : 'Thanks! We saved your request.';
                    showStatus('success', message);
                    var delay = (response.data && response.data.duplicate) ? 900 : 1600;
                    setTimeout(function() {
                        var bookingId = response.data && response.data.booking_id ? response.data.booking_id : '';
                        window.location.href = thankYouBase + '?booking_id=' + encodeURIComponent(bookingId);
                    }, delay);
                } else {
                    var errorMessage = (response.data && response.data.message) ? response.data.message : 'Something went wrong. Please try again.';
                    showStatus('error', errorMessage);
                }
            })
            .catch(function() {
                showStatus('error', 'An error occurred. Please try again.');
            })
            .finally(function() {
                bookingInFlight = false;
                if (btn) {
                    btn.disabled = false;
                    btn.textContent = 'Submit Request';
                }
            });
    });
})();
</script>

<?php get_footer(); ?>
