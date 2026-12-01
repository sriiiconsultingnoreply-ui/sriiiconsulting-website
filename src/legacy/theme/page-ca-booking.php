<?php
/**
 * Template Name: CoachAccountable Direct Booking
 * 
 * This page integrates with CoachAccountable API to:
 * 1. Fetch available offerings
 * 2. Display coach's real calendar
 * 3. Allow direct appointment booking
 * 
 * @package SRIII_Consulting
 */

get_header();

// Get CoachAccountable settings
$ca_api_key = get_option('sriii_ca_api_key', '');
$ca_account_id = get_option('sriii_ca_account_id', '');
$ca_coach_id = get_option('sriii_ca_coach_id', '');

if (empty($ca_api_key) || empty($ca_account_id)) {
    echo '<div style="padding: 40px; text-align: center;"><p>CoachAccountable integration is not configured. Please contact the administrator.</p></div>';
    get_footer();
    return;
}
?>

<style>
* {
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background: #f5f5f5;
}

.booking-container {
    max-width: 900px;
    margin: 0 auto;
    padding: 40px 20px;
}

h1 {
    font-size: 28px;
    font-weight: bold;
    margin: 0 0 10px 0;
    color: #333;
}

h2 {
    font-size: 20px;
    font-weight: bold;
    margin: 30px 0 20px 0;
    color: #333;
}

h3 {
    font-size: 16px;
    font-weight: bold;
    margin: 20px 0 15px 0;
    color: #333;
}

p {
    margin: 0 0 15px 0;
    color: #666;
    line-height: 1.5;
}

.header {
    text-align: center;
    margin-bottom: 40px;
}

.step-indicator {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-bottom: 40px;
    align-items: center;
}

.step {
    display: flex;
    align-items: center;
    gap: 10px;
}

.step-number {
    width: 40px;
    height: 40px;
    border: 2px solid #999;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    background: white;
    color: #999;
}

.step-number.active {
    background: #1976d2;
    color: white;
    border-color: #1976d2;
}

.step-number.done {
    background: #4caf50;
    color: white;
    border-color: #4caf50;
}

.step-label {
    font-size: 14px;
    color: #999;
}

.divider {
    width: 40px;
    height: 2px;
    background: #ddd;
}

.content {
    background: white;
    padding: 30px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.offerings-list {
    display: block;
    margin-bottom: 20px;
}

.offering {
    display: block;
    border: 1px solid #ddd;
    padding: 20px;
    margin-bottom: 15px;
    cursor: pointer;
    background: white;
    border-radius: 4px;
    transition: all 0.2s ease;
}

.offering:hover {
    background: #f0f8ff;
    border-color: #1976d2;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.offering-title {
    font-size: 16px;
    font-weight: bold;
    margin: 0 0 8px 0;
    color: #333;
}

.offering-text {
    font-size: 14px;
    color: #666;
    margin: 0 0 10px 0;
    line-height: 1.4;
}

.offering-meta {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    padding-top: 10px;
    border-top: 1px solid #eee;
}

.offering-duration {
    color: #666;
}

.offering-price {
    font-weight: bold;
    color: #1976d2;
    font-size: 16px;
}

.message {
    padding: 15px;
    margin-bottom: 20px;
    border-radius: 4px;
}

.error {
    background: #ffebee;
    color: #c62828;
    border: 1px solid #ef5350;
}

.success {
    background: #e8f5e9;
    color: #2e7d32;
    border: 1px solid #66bb6a;
}

.info {
    background: #e3f2fd;
    color: #0d47a1;
    border: 1px solid #42a5f5;
}

.loading {
    text-align: center;
    padding: 30px;
    color: #999;
}

.hidden {
    display: none !important;
}

@media (max-width: 768px) {
    .booking-container {
        padding: 20px 15px;
    }
    
    h1 {
        font-size: 24px;
    }
    
    .offering {
        padding: 15px;
    }
}
</style>

<div class="booking-container">
    <div class="header">
        <h1>Schedule Your Coaching Session</h1>
        <p>Select an offering and proceed to book your session</p>
        <div id="welcome-message" class="hidden message info"></div>
    </div>
    
    <div class="content">
        <h2>Choose Your Coaching Session</h2>
        <div id="offerings-list" class="offerings-list">
            <div class="loading">Loading offerings...</div>
        </div>
    </div>
</div>

<script>
jQuery(document).ready(function($) {
    console.log('Loading offerings from CoachAccountable...');
    
    // Load offerings on page load
    loadOfferings();
    
    function loadOfferings() {
        // Check cache
        const cached = localStorage.getItem('ca_offerings_cache');
        const cacheTime = localStorage.getItem('ca_offerings_cache_time');
        const now = Date.now();
        
        if (cached && cacheTime && (now - parseInt(cacheTime) < 3600000)) {
            console.log('Using cached offerings');
            renderOfferings(JSON.parse(cached));
            return;
        }
        
        $.post('<?php echo admin_url('admin-ajax.php'); ?>', {
            action: 'ca_fetch_offerings'
        }, function(response) {
            console.log('Offerings response:', response);
            if (response.success && response.data.offerings) {
                // Cache
                localStorage.setItem('ca_offerings_cache', JSON.stringify(response.data.offerings));
                localStorage.setItem('ca_offerings_cache_time', now.toString());
                renderOfferings(response.data.offerings);
            } else {
                $('#offerings-list').html('<div class="message error">Failed to load offerings. Please try again.</div>');
            }
        });
    }
    
    function renderOfferings(offerings) {
        let html = '';
        offerings.forEach(o => {
            const desc = o.description ? o.description.substring(0, 120) + '...' : 'Professional coaching session';
            const price = o.price > 0 ? '$' + o.price : 'Contact for pricing';
            const duration = o.duration || 60;
            const bookingUrl = o.url || o.iframe_url || '#';
            
            html += `
                <div class="offering" data-url="${bookingUrl}">
                    <div class="offering-title">${o.name}</div>
                    <div class="offering-text">${desc}</div>
                    <div class="offering-meta">
                        <div class="offering-duration">${duration} minutes</div>
                        <div class="offering-price">${price}</div>
                    </div>
                </div>
            `;
        });
        
        if (offerings.length === 0) {
            html = '<div class="message info">No offerings available at this time.</div>';
        }
        
        $('#offerings-list').html(html);
        
        // When user clicks an offering, redirect to CoachAccountable booking page
        $('.offering').on('click', function() {
            const url = $(this).data('url');
            if (url && url !== '#') {
                console.log('Redirecting to CoachAccountable booking:', url);
                window.location.href = url;
            } else {
                alert('Booking link not available for this offering. Please contact us directly.');
            }
        });
    }
});
</script>

<?php get_footer(); ?>
