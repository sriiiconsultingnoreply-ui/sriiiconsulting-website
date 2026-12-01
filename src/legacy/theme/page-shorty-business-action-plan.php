<?php
/**
 * Template Name: Shorty Business Action Plan
 * Build Your Shorty Business Action Plan, form, SMARTER, download/email, AI help (Stage 2).
 *
 * @package SRIII_Consulting
 */

get_header();

$booking_url = home_url('/booking');
$nonce = wp_create_nonce('sriii-sbap-nonce');
$ajax_url = admin_url('admin-ajax.php');
$groq_configured = !empty(sriii_sbap_get_groq_key());
$sbap_primary = '#4c82ff';
$sbap_primary_dark = '#3b6de6';
?>
<style>
:root { --sbap-primary: <?php echo esc_attr($sbap_primary); ?>; --sbap-primary-dark: <?php echo esc_attr($sbap_primary_dark); ?>; }
.sbap-page { --sbap-primary: <?php echo esc_attr($sbap_primary); ?>; --sbap-primary-dark: <?php echo esc_attr($sbap_primary_dark); ?>; }
.sbap-hero {
    position: relative;
    overflow: hidden;
    background: linear-gradient(180deg, #ffffff 0%, var(--bg-light, #f8fafc) 100%) !important;
    border-bottom: 1px solid var(--border-color, #e2e8f0);
    color: var(--text-dark, #1f2937) !important;
}
.sbap-hero::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
        radial-gradient(ellipse 120% 80% at 10% 0%, rgba(76,130,255,0.12), transparent 55%),
        radial-gradient(ellipse 90% 60% at 90% 20%, rgba(0,163,224,0.1), transparent 50%);
}
.sbap-hero .container { position: relative; z-index: 1; }
.sbap-hero-kicker {
    display: inline-block;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--sbap-primary);
    background: #eef4ff;
    border: 1px solid #d8e6ff;
    border-radius: 999px;
    padding: 0.35rem 0.7rem;
    margin-bottom: 0.8rem;
    font-weight: 700;
}
.sbap-ai-btn, #sbap-open-smarter { background: rgba(16, 30, 227, 0.12) !important; color: var(--sbap-primary) !important; }
#sbap-submit, #sbap-print, #sbap-ai-close { background: var(--sbap-primary) !important; }
#sbap-print { color: #000 !important; border: none !important; }
#sbap-email-me { background: #ffffff !important; color: var(--sbap-primary) !important; border-color: var(--sbap-primary) !important; }
#sbap-result h2, .sbap-result-cta a, #sbap-smarter-modal h3 { color: var(--sbap-primary) !important; }
#sbap-ai-popover { left: 50% !important; top: 50% !important; transform: translate(-50%, -50%); right: auto !important; max-width: min(360px, calc(100vw - 2rem)); width: calc(100vw - 2rem); margin: 0; border-left: 4px solid var(--sbap-primary); }
#sbap-ai-text { white-space: normal; color: #1f2937; }
@media (min-width: 500px) { #sbap-ai-popover { width: 360px; } }
</style>
<section class="sbap-hero sbap-page" style="padding: 3.25rem 1.5rem; text-align: center;">
    <div class="container" style="max-width: 720px; margin: 0 auto;">
        <span class="sbap-hero-kicker">Business Planning Tool</span>
        <h1 style="font-size: clamp(1.8rem, 4vw, 2.35rem); margin-bottom: 0.75rem; color: var(--text-dark, #1f2937);">Build Your Shorty Business Action Plan</h1>
        <p style="font-size: 1.05rem; color: var(--text-medium, #4a4a4a); max-width: 62ch; margin: 0 auto;">A no-fluff tool to map your business goals, income targets, and next actions so you can build with clarity, not chaos.</p>
    </div>
</section>

<section class="sbap-form-wrap" style="padding: 2.5rem 1.5rem 4rem; background: var(--bg-light, #F8FAFC);">
    <div class="container" style="max-width: 680px; margin: 0 auto;">
        <form id="sbap-form" class="sbap-form" style="background: white; border-radius: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.08); padding: 2rem; margin-bottom: 2rem;">
            <input type="hidden" name="nonce" value="<?php echo esc_attr($nonce); ?>">

            <div class="sbap-field" style="margin-bottom: 1.5rem;">
                <label for="sbap-business_name" style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--text-dark);">Your business or side hustle name</label>
                <?php if ($groq_configured) : ?><button type="button" class="sbap-ai-btn" data-field="business_name" style="float: right; font-size: 0.8rem; padding: 0.25rem 0.5rem; border: none; border-radius: 6px; cursor: pointer;">✨ Coach Sam</button><?php endif; ?>
                <input type="text" id="sbap-business_name" name="business_name" placeholder="e.g. Brenda's Bold Bites" style="width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--border-color); border-radius: 10px; font-size: 1rem; margin-top: 0.25rem;">
            </div>

            <div class="sbap-field" style="margin-bottom: 1.5rem;">
                <label for="sbap-mission_statement" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">What does your business stand for? Who do you serve? <span style="font-weight: 400; color: var(--text-light);">(1, 2 sentences)</span></label>
                <?php if ($groq_configured) : ?><button type="button" class="sbap-ai-btn" data-field="mission_statement" style="float: right; font-size: 0.8rem; padding: 0.25rem 0.5rem; border: none; border-radius: 6px; cursor: pointer;">✨ Coach Sam</button><?php endif; ?>
                <textarea id="sbap-mission_statement" name="mission_statement" rows="3" placeholder="We bring families and communities together with home-style meals made with love, flavor, and care." style="width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--border-color); border-radius: 10px; font-size: 1rem; margin-top: 0.25rem;"></textarea>
            </div>

            <div class="sbap-field" style="margin-bottom: 1.5rem;">
                <label for="sbap-ideal_client" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">Who is your ideal customer? Give them a name, then describe them.</label>
                <?php if ($groq_configured) : ?><button type="button" class="sbap-ai-btn" data-field="ideal_client" style="float: right; font-size: 0.8rem; padding: 0.25rem 0.5rem; border: none; border-radius: 6px; cursor: pointer;">✨ Coach Sam</button><?php endif; ?>
                <textarea id="sbap-ideal_client" name="ideal_client" rows="3" placeholder="Meet Sophia, she's a busy working parent in Philly who hires caterers for family events and school celebrations. She values reliability, great food, and fair pricing." style="width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--border-color); border-radius: 10px; font-size: 1rem; margin-top: 0.25rem;"></textarea>
            </div>

            <div class="sbap-field" style="margin-bottom: 1.5rem;">
                <label for="sbap-lifestyle_goals" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">What kind of life do you want this business to support?</label>
                <?php if ($groq_configured) : ?><button type="button" class="sbap-ai-btn" data-field="lifestyle_goals" style="float: right; font-size: 0.8rem; padding: 0.25rem 0.5rem; border: none; border-radius: 6px; cursor: pointer;">✨ Coach Sam</button><?php endif; ?>
                <textarea id="sbap-lifestyle_goals" name="lifestyle_goals" rows="2" placeholder="I want freedom to pick up my kids from school, take off one weekday per month, and travel during summer." style="width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--border-color); border-radius: 10px; font-size: 1rem; margin-top: 0.25rem;"></textarea>
            </div>

            <div class="sbap-field" style="margin-bottom: 1.5rem;">
                <label for="sbap-personal_income_goal" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">How much income do you want to personally earn from this business to support your lifestyle?</label>
                <?php if ($groq_configured) : ?><button type="button" class="sbap-ai-btn" data-field="personal_income_goal" style="float: right; font-size: 0.8rem; padding: 0.25rem 0.5rem; border: none; border-radius: 6px; cursor: pointer;">✨ Coach Sam</button><?php endif; ?>
                <input type="text" id="sbap-personal_income_goal" name="personal_income_goal" placeholder="I want to earn at least $3,000/month so I can reduce my day job hours and still cover my lifestyle." style="width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--border-color); border-radius: 10px; font-size: 1rem; margin-top: 0.25rem;">
            </div>

            <div class="sbap-field" style="margin-bottom: 1.5rem;">
                <label for="sbap-income_goal" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">How much total revenue would you like your business to generate this year?</label>
                <?php if ($groq_configured) : ?><button type="button" class="sbap-ai-btn" data-field="income_goal" style="float: right; font-size: 0.8rem; padding: 0.25rem 0.5rem; border: none; border-radius: 6px; cursor: pointer;">✨ Coach Sam</button><?php endif; ?>
                <input type="text" id="sbap-income_goal" name="income_goal" placeholder="$40,000 this year" style="width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--border-color); border-radius: 10px; font-size: 1rem; margin-top: 0.25rem;">
                <div id="sbap-income-calc" style="margin-top: 0.75rem; padding: 0.75rem; background: #f0f9ff; border-radius: 8px; font-size: 0.9rem; display: none;">
                    <strong>Rough take-home (50/30/20):</strong> <span id="sbap-calc-result"></span>
                </div>
            </div>

            <div class="sbap-field" style="margin-bottom: 1.5rem;">
                <label for="sbap-income_streams" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">How will your business make money? <span style="font-weight: 400; color: var(--text-light);">(Products, services, etc.), optional</span></label>
                <?php if ($groq_configured) : ?><button type="button" class="sbap-ai-btn" data-field="income_streams" style="float: right; font-size: 0.8rem; padding: 0.25rem 0.5rem; border: none; border-radius: 6px; cursor: pointer;">✨ Coach Sam</button><?php endif; ?>
                <textarea id="sbap-income_streams" name="income_streams" rows="2" placeholder="Family catering packages, weekly meal prep, and kids' party bundles." style="width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--border-color); border-radius: 10px; font-size: 1rem; margin-top: 0.25rem;"></textarea>
            </div>

            <div class="sbap-field" style="margin-bottom: 1.5rem;">
                <label style="display: block; font-weight: 600; margin-bottom: 0.5rem;">Is this a Side Hustle or Full-Time Business?</label>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;"><input type="radio" name="business_type" value="side_hustle" checked> Side Hustle</label>
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;"><input type="radio" name="business_type" value="full_time"> Full-Time Business</label>
                </div>
                <p style="font-size: 0.85rem; color: var(--text-light); margin-top: 0.5rem;">If it's a side hustle, your income and time goals might be part-time, that’s okay.</p>
            </div>

            <div class="sbap-field" style="margin-bottom: 1.5rem;">
                <label for="sbap-top_goals" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">What are your top 3 goals for the next 30 to 90 days?</label>
                <?php if ($groq_configured) : ?><button type="button" class="sbap-ai-btn" data-field="top_goals" style="float: right; font-size: 0.8rem; padding: 0.25rem 0.5rem; border: none; border-radius: 6px; cursor: pointer;">✨ Coach Sam</button><?php endif; ?>
                <textarea id="sbap-top_goals" name="top_goals" rows="3" placeholder="Launch my new catering website, book 3 new clients, and create a monthly budget system." style="width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--border-color); border-radius: 10px; font-size: 1rem; margin-top: 0.25rem;"></textarea>
            </div>

            <div class="sbap-field" style="margin-bottom: 1.5rem;">
                <label for="sbap-smarter_goals" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">Write 1 SMARTER Goal based on one of your Top 3 Goals.</label>
                <button type="button" id="sbap-open-smarter" style="font-size: 0.9rem; padding: 0.35rem 0.75rem; border: none; border-radius: 8px; cursor: pointer; margin-bottom: 0.5rem;">📘 View SMARTER Framework</button>
                <?php if ($groq_configured) : ?><button type="button" class="sbap-ai-btn" data-field="smarter_goals" style="float: right; font-size: 0.8rem; padding: 0.25rem 0.5rem; border: none; border-radius: 6px; cursor: pointer;">✨ Coach Sam</button><?php endif; ?>
                <textarea id="sbap-smarter_goals" name="smarter_goals" rows="4" placeholder="Book 3 new catering clients in the next 30 days by launching my website and posting 2 promos per week on Instagram." style="width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--border-color); border-radius: 10px; font-size: 1rem; margin-top: 0.25rem;"></textarea>
            </div>

            <div class="sbap-field" style="margin-bottom: 1.5rem;">
                <label for="sbap-email" style="display: block; font-weight: 600; margin-bottom: 0.5rem;">Where should we email your completed plan?</label>
                <input type="email" id="sbap-email" name="email" required placeholder="you@example.com" style="width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--border-color); border-radius: 10px; font-size: 1rem; margin-top: 0.25rem;">
            </div>

            <p style="font-size: 0.85rem; color: var(--text-light); margin: 1.5rem 0 0; line-height: 1.5;">This tool is for reflection and planning purposes only and does not constitute financial, legal, or tax advice. Please consult a professional where needed.</p>

            <div style="margin-top: 2rem;">
                <button type="submit" id="sbap-submit" style="width: 100%; padding: 1rem 1.5rem; background: var(--sbap-primary, #4c82ff); color: #000; border: none; border-radius: 12px; font-weight: 700; font-size: 1.1rem; cursor: pointer;">Save My Plan & Get Download</button>
            </div>
        </form>

        <div id="sbap-result" style="display: none; background: white; border-radius: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.08); padding: 2rem; margin-bottom: 2rem;" data-view-token="">
            <input type="hidden" id="sbap-view-token" value="">
            <h2 style="margin-bottom: 1rem; color: var(--primary-color);">Your plan is ready</h2>
            <p style="margin-bottom: 1rem;">You can download it (print/save as PDF) or email the link to yourself.</p>
            <div style="display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 1rem;">
                <button type="button" id="sbap-print" style="padding: 0.75rem 1.5rem; background: var(--sbap-primary, #4c82ff); color: #000; border: none; border-radius: 10px; font-weight: 600; cursor: pointer;">Download My Shorty Action</button>
                <button type="button" id="sbap-email-me" style="padding: 0.75rem 1.5rem; background: #ffffff; color: #000; border: 2px solid var(--sbap-primary, #4c82ff); border-radius: 10px; font-weight: 600; cursor: pointer;">Email Me My Shorty</button>
            </div>
            <p class="sbap-result-cta" style="font-size: 0.95rem; color: var(--text-light); line-height: 1.55;">Download your Shorty action or email it to yourself so you can keep using it right away.</p>
        </div>

        <div id="sbap-plan-preview" style="display: none; background: white; padding: 2rem; border-radius: 12px; margin-top: 1rem;"></div>
    </div>
</section>

<!-- SMARTER Goals Modal -->
<div id="sbap-smarter-modal" style="display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 10000; align-items: center; justify-content: center; padding: 1rem;">
    <div style="background: white; max-width: 520px; width: 100%; max-height: 90vh; overflow-y: auto; border-radius: 16px; padding: 2rem; box-shadow: 0 20px 60px rgba(0,0,0,0.2);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
            <h3 style="margin: 0; color: var(--sbap-primary);">SMARTER Goals, SriiiConsulting Framework</h3>
            <button type="button" id="sbap-close-smarter" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-light);">×</button>
        </div>
        <p style="margin-bottom: 1rem; color: var(--text-medium);">Set goals that serve your vision, values, and well-being.</p>
        <ul style="list-style: none; padding: 0; margin: 0;">
            <li style="margin-bottom: 0.75rem;"><strong>S</strong>pecific, What exactly do you want to achieve?</li>
            <li style="margin-bottom: 0.75rem;"><strong>M</strong>easurable, How will you know it's working?</li>
            <li style="margin-bottom: 0.75rem;"><strong>A</strong>ligned, Does this match your purpose + plan?</li>
            <li style="margin-bottom: 0.75rem;"><strong>R</strong>ealistic, Can you act on it in your current season?</li>
            <li style="margin-bottom: 0.75rem;"><strong>T</strong>ime-Bound, What’s your time frame (30 to 90 days)?</li>
            <li style="margin-bottom: 0.75rem;"><strong>E</strong>cosystem-Informed, What tools, systems, or support do you need?</li>
            <li style="margin-bottom: 0.75rem;"><strong>R</strong>egenerative, Will this build momentum without burnout?</li>
        </ul>
    </div>
</div>

<!-- AI Suggestion Card (responsive, centered) -->
<div id="sbap-ai-backdrop" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.4); z-index: 10000; align-items: center; justify-content: center; padding: 1rem;"></div>
<div id="sbap-ai-popover" style="display: none; position: fixed; max-height: 85vh; overflow-y: auto; background: white; border-radius: 12px; box-shadow: 0 12px 40px rgba(0,0,0,0.2); padding: 1.25rem; z-index: 10001; border: 1px solid #e2e8f0;">
    <p style="margin: 0 0 0.35rem; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--sbap-primary); font-weight: 700;">Your edge</p>
    <p style="margin: 0 0 0.65rem; font-size: 0.88rem; color: #6b7280; line-height: 1.45;">A quick, practical take from Coach Sam, and you can paste the ideas straight into your plan.</p>
    <p id="sbap-ai-text" style="margin: 0; font-size: 0.95rem; line-height: 1.55; color: #1f2937;"></p>
    <button type="button" id="sbap-ai-close" style="margin-top: 1rem; padding: 0.5rem 1rem; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 0.9rem;">Got it</button>
</div>

<!-- Load client-side PDF libs for download (html2canvas + jsPDF) -->
<script src="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script>
(function() {
    var form = document.getElementById('sbap-form');
    var result = document.getElementById('sbap-result');
    var planPreview = document.getElementById('sbap-plan-preview');
    var fallbackNonce = '<?php echo esc_js($nonce); ?>';
    var ajaxUrl = '/api/ajax';
    var nonce = fallbackNonce || (window.sriiiAjax && window.sriiiAjax.nonce) || 'next-local-nonce';
    var bookingUrl = '<?php echo esc_url($booking_url); ?>';
    var savedToken = null;
    var savedPlanHtml = '';

    function parseWpJsonResponse(res) {
        if (!res.ok) {
            return res.text().then(function(text) {
                throw new Error(text || ('Request failed with status ' + res.status));
            });
        }
        return res.json();
    }

    function buildSbapPlanHtml(formElement) {
        if (!formElement) return '';
        var get = function(name) {
            var field = formElement.querySelector('[name="' + name + '"]');
            if (!field) return '(not provided)';
            if (field.type === 'radio') {
                var checked = formElement.querySelector('[name="' + name + '"]:checked');
                return checked ? checked.value.replace('_', ' ') : '(not provided)';
            }
            return field.value.trim() || '(not provided)';
        };

        var fields = [
            ['Business Name', 'business_name'],
            ['Mission Statement', 'mission_statement'],
            ['Ideal Client', 'ideal_client'],
            ['Lifestyle Goals', 'lifestyle_goals'],
            ['Personal Income Goal', 'personal_income_goal'],
            ['Income Goal', 'income_goal'],
            ['Income Streams', 'income_streams'],
            ['Business Type', 'business_type'],
            ['Top Goals', 'top_goals'],
            ['SMARTER Goal', 'smarter_goals'],
        ];

        var rows = fields.map(function(field) {
            var label = field[0];
            var value = get(field[1]);
            return '<div style="margin-bottom:1rem;"><strong style="display:block;margin-bottom:0.35rem;color:#111;">' + label + '</strong><div style="white-space:pre-wrap;color:#333;">' + value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</div></div>';
        }).join('');

        return '<div style="font-family: Arial, sans-serif; color:#111; line-height:1.5; padding:20px; max-width:800px;">'
            + '<h1 style="font-size:1.5rem; margin-bottom:0.75rem;">Shorty Business Action Plan</h1>'
            + '<p style="margin-top:0; margin-bottom:1.5rem; color:#555;">Saved from your form data.</p>'
            + rows
            + '</div>';
    }

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            var btn = document.getElementById('sbap-submit');
            btn.disabled = true;
            btn.textContent = 'Saving…';
            var fd = new FormData(form);
            fd.append('action', 'sriii_sbap_save');
            fd.append('nonce', nonce);
            fetch(ajaxUrl, { method: 'POST', body: fd, credentials: 'same-origin' })
                .then(parseWpJsonResponse)
                .then(function(res) {
                    if (res.success && res.data) {
                        savedToken = res.data.view_token;
                        var tokenEl = document.getElementById('sbap-view-token');
                        var resultEl = document.getElementById('sbap-result');
                        if (tokenEl) tokenEl.value = savedToken || '';
                        if (resultEl) resultEl.setAttribute('data-view-token', savedToken || '');
                        savedPlanHtml = buildSbapPlanHtml(form);
                        planPreview.innerHTML = savedPlanHtml;
                        planPreview.style.display = 'block';
                        form.style.display = 'none';
                        result.style.display = 'block';
                    } else {
                        var message = res.data && res.data.message ? res.data.message : 'Something went wrong.';
                        alert(message);
                    }
                })
                .catch(function(err) {
                    var msg = (err && err.message) ? err.message : 'Network error. Please try again.';
                    alert(msg);
                })
                .finally(function() { btn.disabled = false; btn.textContent = 'Save My Plan & Get Download'; });
        });
    }

    var printBtn = document.getElementById('sbap-print');
    if (printBtn && planPreview) {
        // Ensure button is visible even if CSS variables are missing
        try {
            var primary = getComputedStyle(document.documentElement).getPropertyValue('--sbap-primary') || '#4c82ff';
            printBtn.style.background = primary.trim() || '#4c82ff';
            printBtn.style.color = '#fff';
            printBtn.style.border = 'none';
        } catch (e) {}

        if (!printBtn.dataset.sriiiPdfHandlerAttached) {
            printBtn.dataset.sriiiPdfHandlerAttached = 'true';
            var pdfGenerating = false;
            printBtn.addEventListener('click', async function(event) {
                event.preventDefault();
                event.stopPropagation();
                // debounce duplicate rapid clicks
                var last = parseInt(printBtn.dataset.sriiiLastPdf || '0', 10) || 0;
                var now = Date.now();
                if (now - last < 1200) return;
                printBtn.dataset.sriiiLastPdf = String(now);
                if (pdfGenerating) return;
                pdfGenerating = true;
                printBtn.disabled = true;
                printBtn.style.opacity = '0.6';

                // Generate a PDF from the saved plan HTML or current preview
                var clone = document.createElement('div');
                clone.style.width = '800px';
                clone.style.padding = '20px';
                clone.style.background = '#ffffff';
                clone.style.position = 'fixed';
                clone.style.left = '-9999px';
                clone.style.top = '-9999px';
                clone.innerHTML = savedPlanHtml || planPreview.innerHTML;
                document.body.appendChild(clone);

                try {
                    // html2canvas will render the clone to a canvas
                    var canvas = await html2canvas(clone, { scale: 2 });
                    var imgData = canvas.toDataURL('image/jpeg', 0.95);
                    var { jsPDF } = window.jspdf || (window.jspdf = {});
                    if (!jsPDF && window.jspdf && window.jspdf.jsPDF) jsPDF = window.jspdf.jsPDF;
                    if (!jsPDF) {
                        // Fallback: trigger print if jsPDF not available
                        alert('PDF library not available — try printing instead.');
                        window.print();
                        return;
                    }

                    var pdf = new jsPDF('p', 'pt', 'a4');
                    var imgProps = pdf.getImageProperties(imgData);
                    var pdfWidth = pdf.internal.pageSize.getWidth();
                    var pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
                    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
                    pdf.save('shorty-action-plan.pdf');
                } catch (err) {
                    console.error(err);
                    alert('Could not generate PDF. Please try printing instead.');
                } finally {
                    if (clone.parentNode) clone.parentNode.removeChild(clone);
                    pdfGenerating = false;
                    printBtn.disabled = false;
                    printBtn.style.opacity = '1';
                }
            });
        }
    }

    var emailMeBtn = document.getElementById('sbap-email-me');
    // Ensure email button is visible and styled
    if (emailMeBtn) {
        try {
            var primary = getComputedStyle(document.documentElement).getPropertyValue('--sbap-primary') || '#4c82ff';
            primary = primary.trim();
            emailMeBtn.style.background = '#ffffff';
            emailMeBtn.style.color = primary || '#4c82ff';
            emailMeBtn.style.border = '2px solid ' + (primary || '#4c82ff');
            emailMeBtn.style.fontWeight = 600;
        } catch (e) {}
        emailMeBtn.addEventListener('click', function() {
            var emailEl = document.getElementById('sbap-email');
            var email = emailEl ? emailEl.value : '';
            var tokenEl = document.getElementById('sbap-view-token');
            var viewToken = tokenEl ? tokenEl.value : (result && result.getAttribute ? result.getAttribute('data-view-token') : '');
            if (!email) { alert('Enter your email first.'); return; }
            if (!viewToken) { alert('Plan link not found. Please save your plan again.'); return; }
            var fd = new FormData(form);
            fd.append('action', 'sriii_sbap_send_email');
            fd.append('nonce', nonce);
            fd.append('view_token', viewToken);
            fd.append('email', email);
            fetch(ajaxUrl, { method: 'POST', body: fd, credentials: 'same-origin' })
                .then(parseWpJsonResponse)
                .then(function(res) {
                    var message = res.data && res.data.message ? res.data.message : 'Check your inbox.';
                    if (res.success) alert(message);
                    else alert(message || 'Could not send.');
                });
        });
    }

    var openSmarter = document.getElementById('sbap-open-smarter');
    var smarterModal = document.getElementById('sbap-smarter-modal');
    var closeSmarter = document.getElementById('sbap-close-smarter');
    if (openSmarter) openSmarter.addEventListener('click', function() { smarterModal.style.display = 'flex'; });
    if (closeSmarter) closeSmarter.addEventListener('click', function() { smarterModal.style.display = 'none'; });
    if (smarterModal) smarterModal.addEventListener('click', function(e) { if (e.target === smarterModal) smarterModal.style.display = 'none'; });

    // Stage 2: AI help buttons
    var aiBtns = document.querySelectorAll('.sbap-ai-btn');
    var aiPopover = document.getElementById('sbap-ai-popover');
    var aiText = document.getElementById('sbap-ai-text');
    var aiClose = document.getElementById('sbap-ai-close');
    function formatAiSuggestion(text) {
        var cleaned = String(text || '')
            .replace(/```[\s\S]*?```/g, ' ')
            .replace(/^#{1,6}\s+/gm, '')
            .replace(/^\s*[-*•]\s+/gm, '')
            .replace(/^\s*\d+\.\s+/gm, '')
            .replace(/\*\*(.*?)\*\*/g, '$1')
            .replace(/`([^`]+)`/g, '$1')
            .replace(/\s+/g, ' ')
            .trim();
        if (!cleaned) return 'No suggestion right now.';
        var parts = cleaned.split(/(?<=[.!?])\s+/).filter(Boolean).slice(0, 3);
        return parts.join(' ');
    }
    aiBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            var field = btn.getAttribute('data-field');
            var input = document.getElementById('sbap-' + field);
            var context = input ? input.value : '';
            if (aiText) aiText.textContent = 'Thinking…';
            if (aiPopover) { aiPopover.style.display = 'block'; var b = document.getElementById('sbap-ai-backdrop'); if (b) { b.style.display = 'flex'; } }
            var fd = new FormData();
            fd.append('action', 'sriii_sbap_ai_help');
            fd.append('nonce', nonce);
            fd.append('field', field);
            fd.append('context', context);
            fetch(ajaxUrl, { method: 'POST', body: fd, credentials: 'same-origin' })
                .then(parseWpJsonResponse)
                .then(function(res) {
                    if (res.success && res.data.suggestion) aiText.textContent = formatAiSuggestion(res.data.suggestion);
                    else aiText.textContent = res.data && res.data.message ? res.data.message : 'No suggestion right now.';
                })
                .catch(function(err) {
                    if (!aiText) return;
                    aiText.textContent = (err && err.message) ? err.message : 'Network error.';
                });
        });
    });
    function closeAiPopover() { if (aiPopover) aiPopover.style.display = 'none'; var b = document.getElementById('sbap-ai-backdrop'); if (b) b.style.display = 'none'; }
    if (aiClose && aiPopover) aiClose.addEventListener('click', closeAiPopover);
    var aiBackdrop = document.getElementById('sbap-ai-backdrop');
    if (aiBackdrop) aiBackdrop.addEventListener('click', closeAiPopover);

    // Income calculator (Stage 2): rough 50/30/20 from annual goal
    var incomeInput = document.getElementById('sbap-income_goal');
    var calcDiv = document.getElementById('sbap-income-calc');
    var calcResult = document.getElementById('sbap-calc-result');
    if (incomeInput && calcDiv && calcResult) {
        incomeInput.addEventListener('blur', function() {
            var v = (incomeInput.value || '').replace(/[^0-9.]/g, '');
            var num = parseFloat(v);
            if (isNaN(num) || num <= 0) { calcDiv.style.display = 'none'; return; }
            if (v.indexOf('.') === -1 && num < 1000) num = num * 1000;
            var takeHome = Math.round(num * 0.5);
            calcResult.textContent = '~$' + takeHome.toLocaleString() + ' take-home (50% of revenue)';
            calcDiv.style.display = 'block';
        });
    }
})();
</script>

<?php get_footer(); ?>
