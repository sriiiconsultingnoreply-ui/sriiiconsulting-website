<?php
/**
 * Home page: PhillyGotHustle / Airbnb referral promo (auto-dismiss ~5s).
 *
 * @package SRIII_Consulting
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('wp_footer', 'sriii_render_home_airbnb_host_popup', 8);

function sriii_render_home_airbnb_host_popup(): void
{
    if (is_admin() || !is_front_page()) {
        return;
    }

    $referral_url = 'https://www.airbnb.com/rp/sreed251?p=stay';
    $learn_url    = home_url('/fifa-airbnb-referral/');
    $ajax_url     = admin_url('admin-ajax.php');
    ?>
<div id="sriii-pgh-airbnb-popup" class="sriii-pgh-airbnb-popup" role="dialog" aria-modal="true" aria-labelledby="sriii-pgh-airbnb-title" aria-hidden="true" hidden>
    <div class="sriii-pgh-airbnb-popup__backdrop" data-sriii-pgh-close></div>
    <div class="sriii-pgh-airbnb-popup__card">
        <button type="button" class="sriii-pgh-airbnb-popup__close" data-sriii-pgh-close aria-label="Close">&times;</button>
        <p class="sriii-pgh-airbnb-popup__badge">#PhillyHostsGotHustle · World Cup 2026</p>
        <h2 id="sriii-pgh-airbnb-title" class="sriii-pgh-airbnb-popup__title">Ready to host?</h2>
        <p class="sriii-pgh-airbnb-popup__lead">The FIFA World Cup is coming to Philly. We’re helping hosts get guest-ready with our referral link and Host Prep Toolkit.</p>
        <p class="sriii-pgh-airbnb-popup__fine">Community-led education by SriiiConsulting (not sponsored by Airbnb). We may earn a referral reward when you sign up through this link (no extra cost to you).</p>
        <div class="sriii-pgh-airbnb-popup__actions">
            <a href="<?php echo esc_url($referral_url); ?>" class="sriii-pgh-airbnb-popup__btn sriii-pgh-airbnb-popup__btn--primary" target="_blank" rel="noopener" data-fifa-click="start_hosting_home_popup">Start hosting</a>
            <a href="<?php echo esc_url($learn_url); ?>" class="sriii-pgh-airbnb-popup__btn sriii-pgh-airbnb-popup__btn--ghost">How it works</a>
        </div>
        <div class="sriii-pgh-airbnb-popup__timer" aria-hidden="true"><span class="sriii-pgh-airbnb-popup__timer-bar"></span></div>
    </div>
</div>
<style>
.sriii-pgh-airbnb-popup {
    position: fixed;
    inset: 0;
    z-index: 99998;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    box-sizing: border-box;
}
.sriii-pgh-airbnb-popup.is-open {
    display: flex;
}
.sriii-pgh-airbnb-popup__backdrop {
    position: absolute;
    inset: 0;
    background: rgba(15, 23, 42, 0.55);
    backdrop-filter: blur(5px);
}
.sriii-pgh-airbnb-popup__card {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 440px;
    background: linear-gradient(165deg, #ffffff 0%, #f1f5f9 100%);
    border-radius: 20px;
    padding: 1.5rem 1.5rem 1.1rem;
    box-shadow: 0 24px 48px rgba(15, 23, 42, 0.22);
    border: 1px solid rgba(76, 130, 255, 0.25);
    animation: sriiiPghPopIn 0.45s ease-out;
}
@keyframes sriiiPghPopIn {
    from { opacity: 0; transform: translateY(12px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
}
.sriii-pgh-airbnb-popup__close {
    position: absolute;
    top: 0.65rem;
    right: 0.65rem;
    width: 2.25rem;
    height: 2.25rem;
    border: none;
    background: rgba(15, 23, 42, 0.06);
    color: #475569;
    font-size: 1.5rem;
    line-height: 1;
    border-radius: 10px;
    cursor: pointer;
}
.sriii-pgh-airbnb-popup__close:hover {
    background: rgba(76, 130, 255, 0.15);
    color: #1e40af;
}
.sriii-pgh-airbnb-popup__badge {
    display: inline-block;
    margin: 0 0 0.75rem;
    padding: 0.35rem 0.75rem;
    background: linear-gradient(135deg, #4c82ff, #2563eb);
    color: #fff;
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-radius: 999px;
}
.sriii-pgh-airbnb-popup__title {
    margin: 0 0 0.5rem;
    font-size: 1.55rem;
    font-weight: 900;
    color: #0f172a;
    line-height: 1.15;
}
.sriii-pgh-airbnb-popup__lead {
    margin: 0 0 0.75rem;
    font-size: 1rem;
    line-height: 1.55;
    color: #334155;
}
.sriii-pgh-airbnb-popup__fine {
    margin: 0 0 1.1rem;
    font-size: 0.78rem;
    line-height: 1.45;
    color: #64748b;
}
.sriii-pgh-airbnb-popup__actions {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}
.sriii-pgh-airbnb-popup__btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.85rem 1.25rem;
    border-radius: 12px;
    font-weight: 800;
    font-size: 0.95rem;
    text-decoration: none;
    text-align: center;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.sriii-pgh-airbnb-popup__btn--primary {
    background: linear-gradient(135deg, #4c82ff 0%, #2563eb 100%);
    color: #fff;
    box-shadow: 0 8px 20px rgba(37, 99, 235, 0.35);
}
.sriii-pgh-airbnb-popup__btn--primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(37, 99, 235, 0.45);
}
.sriii-pgh-airbnb-popup__btn--ghost {
    background: transparent;
    color: #2563eb;
    border: 2px solid rgba(37, 99, 235, 0.35);
    font-weight: 700;
}
.sriii-pgh-airbnb-popup__btn--ghost:hover {
    border-color: #2563eb;
    background: rgba(37, 99, 235, 0.06);
}
.sriii-pgh-airbnb-popup__timer {
    margin-top: 1rem;
    height: 3px;
    background: #e2e8f0;
    border-radius: 999px;
    overflow: hidden;
}
.sriii-pgh-airbnb-popup__timer-bar {
    display: block;
    height: 100%;
    width: 100%;
    background: linear-gradient(90deg, #4c82ff, #38bdf8);
    transform-origin: left;
    animation: sriiiPghTimer 5s linear forwards;
}
@keyframes sriiiPghTimer {
    from { transform: scaleX(1); }
    to { transform: scaleX(0); }
}
body.sriii-pgh-popup-open {
    overflow: hidden;
}
@media (prefers-reduced-motion: reduce) {
    .sriii-pgh-airbnb-popup__card { animation: none; }
    .sriii-pgh-airbnb-popup__timer-bar { animation: none; width: 0; }
}
</style>
<script>
(function() {
    var root = document.getElementById('sriii-pgh-airbnb-popup');
    if (!root) return;

    var ms = 5000;
    var hideTimer;

    function hide() {
        if (!root.classList.contains('is-open')) return;
        root.classList.remove('is-open');
        root.setAttribute('aria-hidden', 'true');
        root.setAttribute('hidden', 'hidden');
        document.body.classList.remove('sriii-pgh-popup-open');
        if (hideTimer) clearTimeout(hideTimer);
    }

    function show() {
        root.removeAttribute('hidden');
        root.classList.add('is-open');
        root.setAttribute('aria-hidden', 'false');
        document.body.classList.add('sriii-pgh-popup-open');
        hideTimer = window.setTimeout(hide, ms);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', show);
    } else {
        show();
    }

    root.querySelectorAll('[data-sriii-pgh-close]').forEach(function(el) {
        el.addEventListener('click', hide);
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') hide();
    });

    /* Match referral page: log FIFA clicks when jQuery handler exists; else fire a light AJAX log. */
    var primary = root.querySelector('a[data-fifa-click]');
    if (primary) {
        primary.addEventListener('click', function() {
            var ajaxUrl = (window.sriiiAjax && (window.sriiiAjax.ajax_url || window.sriiiAjax.ajaxurl)) || '/api/ajax';
            var nonce = (window.sriiiAjax && window.sriiiAjax.nonce) || '';
            var fd = new FormData();
            fd.append('action', 'sriii_log_fifa_referral_click');
            fd.append('nonce', nonce);
            fd.append('click_type', 'start_hosting_home_popup');
            fd.append('source', 'home_popup');
            fd.append('page', window.location.pathname || '/');
            if (window.sessionStorage) {
                try {
                    var sid = window.sessionStorage.getItem('sriii_session_id');
                    if (sid) fd.append('sessionId', sid);
                } catch (e) {}
            }
            fetch(ajaxUrl, { method: 'POST', body: fd, credentials: 'same-origin' }).catch(function() {});
        });
    }
})();
</script>
    <?php
}
