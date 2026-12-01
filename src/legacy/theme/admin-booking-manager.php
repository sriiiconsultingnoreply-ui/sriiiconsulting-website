<?php
/**
 * Admin Booking Management System
 * Two-stage booking qualification workflow
 * 
 * @package SRIII_Consulting
 */

if (!defined('ABSPATH')) {
    exit;
}

// Add admin menu
add_action('admin_menu', 'sriii_booking_admin_menu');
function sriii_booking_admin_menu() {
    add_menu_page(
        'Booking Reservations',
        'Reservations',
        'manage_options',
        'sriii-booking-manager',
        'sriii_booking_manager_page',
        'dashicons-calendar-alt',
        25
    );
}

// Update database schema to support qualification workflow
add_action('after_setup_theme', 'sriii_update_booking_table_schema');
function sriii_update_booking_table_schema() {
    global $wpdb;
    $table_name = $wpdb->prefix . 'booking_submissions';
    
    // Check if new columns exist
    $row = $wpdb->get_results("SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = '" . DB_NAME . "' AND TABLE_NAME = '" . $table_name . "'");
    $columns = array_map(function($col) { return $col->COLUMN_NAME; }, $row);
    
    if (!in_array('qualification_status', $columns)) {
        $wpdb->query("ALTER TABLE $table_name ADD qualification_status varchar(30) DEFAULT 'pending' AFTER status");
    }
    
    if (!in_array('admin_notes', $columns)) {
        $wpdb->query("ALTER TABLE $table_name ADD admin_notes text AFTER qualification_status");
    }
    
    if (!in_array('coachaccountable_link_sent', $columns)) {
        $wpdb->query("ALTER TABLE $table_name ADD coachaccountable_link_sent tinyint(1) DEFAULT 0 AFTER admin_notes");
    }
    
    if (!in_array('coachaccountable_link', $columns)) {
        $wpdb->query("ALTER TABLE $table_name ADD coachaccountable_link varchar(500) AFTER coachaccountable_link_sent");
    }
    
    if (!in_array('toolkit_sent', $columns)) {
        $wpdb->query("ALTER TABLE $table_name ADD toolkit_sent tinyint(1) DEFAULT 0 AFTER coachaccountable_link");
    }
    
    if (!in_array('reviewed_at', $columns)) {
        $wpdb->query("ALTER TABLE $table_name ADD reviewed_at datetime AFTER toolkit_sent");
    }
    
    if (!in_array('reviewed_by', $columns)) {
        $wpdb->query("ALTER TABLE $table_name ADD reviewed_by bigint AFTER reviewed_at");
    }
}

// Admin page HTML
function sriii_booking_manager_page() {
    global $wpdb;
    $table_name = $wpdb->prefix . 'booking_submissions';
    
    // Handle actions
    if (isset($_POST['action']) && isset($_POST['booking_id'])) {
        check_admin_referer('sriii_booking_action');
        $booking_id = intval($_POST['booking_id']);
        $action = sanitize_text_field($_POST['action']);
        
        switch ($action) {
            case 'approve':
                sriii_approve_booking($booking_id, $_POST);
                break;
            case 'reject':
                sriii_reject_booking($booking_id, $_POST);
                break;
            case 'send_toolkit':
                sriii_send_toolkit($booking_id, $_POST);
                break;
        }
    }
    
    // Get filter
    $filter = isset($_GET['filter']) ? sanitize_text_field($_GET['filter']) : 'pending';
    
    // Get bookings
    $where = "1=1";
    if ($filter === 'pending') {
        $where = "qualification_status = 'pending'";
    } elseif ($filter === 'approved') {
        $where = "qualification_status = 'approved'";
    } elseif ($filter === 'rejected') {
        $where = "qualification_status = 'rejected'";
    }
    
    $bookings = $wpdb->get_results("SELECT * FROM $table_name WHERE $where ORDER BY submitted_at DESC");
    
    // Count by status
    $pending_count = $wpdb->get_var("SELECT COUNT(*) FROM $table_name WHERE qualification_status = 'pending'");
    $approved_count = $wpdb->get_var("SELECT COUNT(*) FROM $table_name WHERE qualification_status = 'approved'");
    $rejected_count = $wpdb->get_var("SELECT COUNT(*) FROM $table_name WHERE qualification_status = 'rejected'");
    ?>
    
    <div class="wrap">
        <h1 class="wp-heading-inline">🎯 Booking Reservations</h1>
        <p class="description">Review client submissions and qualify them for coaching sessions</p>
        
        <ul class="subsubsub" style="margin-top: 20px;">
            <li><a href="?page=sriii-booking-manager&filter=pending" class="<?php echo $filter === 'pending' ? 'current' : ''; ?>">Pending Review <span class="count">(<?php echo $pending_count; ?>)</span></a> | </li>
            <li><a href="?page=sriii-booking-manager&filter=approved" class="<?php echo $filter === 'approved' ? 'current' : ''; ?>">Approved <span class="count">(<?php echo $approved_count; ?>)</span></a> | </li>
            <li><a href="?page=sriii-booking-manager&filter=rejected" class="<?php echo $filter === 'rejected' ? 'current' : ''; ?>">Referred/Toolkit <span class="count">(<?php echo $rejected_count; ?>)</span></a></li>
        </ul>
        
        <div style="clear: both; margin-bottom: 20px;"></div>
        
        <?php if (empty($bookings)): ?>
            <div class="notice notice-info">
                <p>No reservations found with status: <strong><?php echo ucfirst($filter); ?></strong></p>
            </div>
        <?php else: ?>
            <?php foreach ($bookings as $booking): 
                $metadata = json_decode($booking->metadata, true);
                ?>
                <div class="booking-card" style="background: #fff; border: 1px solid #ddd; border-radius: 8px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                    <div style="display: grid; grid-template-columns: 1fr auto; gap: 20px; align-items: start;">
                        <div>
                            <h2 style="margin: 0 0 10px 0; font-size: 20px;">
                                <?php echo esc_html($booking->full_name); ?>
                                <span style="background: <?php echo sriii_get_status_color($booking->qualification_status); ?>; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; margin-left: 10px;">
                                    <?php echo ucfirst($booking->qualification_status); ?>
                                </span>
                            </h2>
                            
                            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-bottom: 20px; padding: 15px; background: #f8f9fa; border-radius: 6px;">
                                <div>
                                    <strong>📧 Email:</strong><br>
                                    <a href="mailto:<?php echo esc_attr($booking->email); ?>"><?php echo esc_html($booking->email); ?></a>
                                </div>
                                <div>
                                    <strong>📱 Phone:</strong><br>
                                    <?php echo esc_html($booking->phone ?: 'N/A'); ?>
                                </div>
                                <div>
                                    <strong>📅 Submitted:</strong><br>
                                    <?php echo date('M j, Y g:i A', strtotime($booking->submitted_at)); ?>
                                </div>
                            </div>
                            
                            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 20px; padding: 15px; background: #f0f7ff; border-radius: 6px;">
                                <div>
                                    <strong>🎯 Service:</strong><br>
                                    <?php echo esc_html($booking->service_name); ?>
                                </div>
                                <div>
                                    <strong>⏰ Duration:</strong><br>
                                    <?php echo esc_html($booking->duration_minutes); ?> minutes
                                </div>
                                <div>
                                    <strong>💰 Price:</strong><br>
                                    <?php echo $booking->price > 0 ? '$' . number_format($booking->price, 2) : 'FREE'; ?>
                                </div>
                                <div>
                                    <strong>📆 Preferred Date/Time:</strong><br>
                                    <?php echo $booking->booking_date ? date('M j, Y', strtotime($booking->booking_date)) . ' at ' . $booking->booking_time : 'Not specified'; ?>
                                </div>
                            </div>
                            
                            <!-- Intake Form Responses -->
                            <div style="background: #fffbeb; border-left: 4px solid #f59e0b; padding: 15px; border-radius: 6px; margin-bottom: 15px;">
                                <h3 style="margin: 0 0 15px 0; font-size: 16px; color: #92400e;">📋 Qualification Responses:</h3>
                                
                                <?php
                                // Parse metadata to get all intake form responses
                                $intake_fields = array(
                                    'top_wins' => 'Top Three Wins',
                                    'outlook' => 'Current Outlook (1-5)',
                                    'excited_about' => 'Currently Excited About',
                                    'avoiding' => 'Putting Off / Stuck On',
                                    'already_tried' => 'Already Tried',
                                    'coaching_objections' => 'Coaching Objections/Concerns',
                                    'must_discuss' => 'Must Discuss',
                                    'business_project' => 'Business/Project',
                                    'referral_source' => 'How They Heard About Us',
                                    'goals' => 'Goals',
                                    'challenges' => 'Challenges',
                                );
                                
                                foreach ($intake_fields as $key => $label):
                                    $value = $metadata[$key] ?? '';
                                    if (!empty($value)):
                                ?>
                                    <div style="margin-bottom: 12px;">
                                        <strong style="color: #92400e;"><?php echo $label; ?>:</strong>
                                        <p style="margin: 5px 0 0 0; padding: 10px; background: white; border-radius: 4px; white-space: pre-wrap;"><?php echo esc_html($value); ?></p>
                                    </div>
                                <?php 
                                    endif;
                                endforeach; 
                                ?>
                            </div>
                            
                            <?php if (!empty($booking->admin_notes)): ?>
                                <div style="background: #e0f2fe; padding: 15px; border-radius: 6px; margin-bottom: 15px;">
                                    <strong>📝 Admin Notes:</strong>
                                    <p style="margin: 5px 0 0 0;"><?php echo nl2br(esc_html($booking->admin_notes)); ?></p>
                                </div>
                            <?php endif; ?>
                            
                            <?php if ($booking->qualification_status !== 'pending'): ?>
                                <div style="font-size: 13px; color: #666; margin-top: 10px;">
                                    Reviewed <?php echo date('M j, Y g:i A', strtotime($booking->reviewed_at)); ?>
                                    <?php if ($booking->coachaccountable_link_sent): ?>
                                        | ✅ CoachAccountable link sent
                                    <?php endif; ?>
                                    <?php if ($booking->toolkit_sent): ?>
                                        | 📦 Toolkit sent
                                    <?php endif; ?>
                                </div>
                            <?php endif; ?>
                        </div>
                        
                        <!-- Action Panel -->
                        <?php if ($booking->qualification_status === 'pending'): ?>
                        <div style="min-width: 250px;">
                            <div style="background: #f8f9fa; padding: 20px; border-radius: 6px;">
                                <h3 style="margin: 0 0 15px 0; font-size: 14px;">⚡ Quick Actions</h3>
                                
                                <!-- Approve -->
                                <form method="post" style="margin-bottom: 10px;" onsubmit="return confirmAction('approve');">
                                    <?php wp_nonce_field('sriii_booking_action'); ?>
                                    <input type="hidden" name="booking_id" value="<?php echo $booking->id; ?>">
                                    <input type="hidden" name="action" value="approve">
                                    <button type="submit" class="button button-primary" style="width: 100%; margin-bottom: 8px; background: #10b981; border-color: #10b981;">
                                        ✅ Approve & Send CA Link
                                    </button>
                                    <textarea name="admin_notes" placeholder="Optional notes..." style="width: 100%; margin-bottom: 8px; font-size: 12px;" rows="2"></textarea>
                                    <input type="url" name="coachaccountable_link" placeholder="CoachAccountable booking link" style="width: 100%; font-size: 12px;" required>
                                </form>
                                
                                <!-- Reject / Refer -->
                                <form method="post" style="margin-bottom: 10px;" onsubmit="return confirmAction('refer to knowledge hub');">
                                    <?php wp_nonce_field('sriii_booking_action'); ?>
                                    <input type="hidden" name="booking_id" value="<?php echo $booking->id; ?>">
                                    <input type="hidden" name="action" value="reject">
                                    <button type="submit" class="button" style="width: 100%; margin-bottom: 8px; background: #f59e0b; border-color: #f59e0b; color: white;">
                                        🔗 Refer to Knowledge Hub
                                    </button>
                                    <textarea name="admin_notes" placeholder="Optional notes..." style="width: 100%; font-size: 12px;" rows="2"></textarea>
                                </form>
                                
                                <!-- Send Toolkit -->
                                <form method="post" onsubmit="return confirmAction('send toolkit');">
                                    <?php wp_nonce_field('sriii_booking_action'); ?>
                                    <input type="hidden" name="booking_id" value="<?php echo $booking->id; ?>">
                                    <input type="hidden" name="action" value="send_toolkit">
                                    <button type="submit" class="button" style="width: 100%; background: #8b5cf6; border-color: #8b5cf6; color: white;">
                                        📦 Send Toolkit
                                    </button>
                                    <textarea name="admin_notes" placeholder="Optional notes..." style="width: 100%; margin-top: 8px; font-size: 12px;" rows="2"></textarea>
                                </form>
                            </div>
                        </div>
                        <?php endif; ?>
                    </div>
                </div>
            <?php endforeach; ?>
        <?php endif; ?>
    </div>
    
    <script>
    function confirmAction(action) {
        return confirm('Are you sure you want to ' + action + ' this reservation?');
    }
    </script>
    
    <style>
    .booking-card:hover {
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
    </style>
    <?php
}

// Helper function for status colors
function sriii_get_status_color($status) {
    switch ($status) {
        case 'pending':
            return '#f59e0b';
        case 'approved':
            return '#10b981';
        case 'rejected':
            return '#ef4444';
        default:
            return '#6b7280';
    }
}

// Approve booking and send CoachAccountable link
function sriii_approve_booking($booking_id, $post_data) {
    global $wpdb;
    $table_name = $wpdb->prefix . 'booking_submissions';
    
    $admin_notes = sanitize_textarea_field($post_data['admin_notes'] ?? '');
    $ca_link = esc_url_raw($post_data['coachaccountable_link'] ?? '');
    
    // Update booking
    $wpdb->update(
        $table_name,
        array(
            'qualification_status' => 'approved',
            'admin_notes' => $admin_notes,
            'coachaccountable_link' => $ca_link,
            'coachaccountable_link_sent' => 1,
            'reviewed_at' => current_time('mysql'),
            'reviewed_by' => get_current_user_id()
        ),
        array('id' => $booking_id),
        array('%s', '%s', '%s', '%d', '%s', '%d'),
        array('%d')
    );
    
    // Get booking data
    $booking = $wpdb->get_row($wpdb->prepare("SELECT * FROM $table_name WHERE id = %d", $booking_id));
    
    // Append booking_id to CA link so we can pre-fill their data
    $ca_link_with_id = add_query_arg('booking_id', $booking_id, $ca_link);
    
    // Send approval email with CoachAccountable link
    sriii_send_template_email('booking_approved', $booking->email, array(
        'full_name' => $booking->full_name,
        'email' => $booking->email,
        'service_name' => $booking->service_name,
        'coachaccountable_link' => $ca_link_with_id,
        'admin_notes' => $admin_notes
    ));
    
    // Show admin notice
    add_action('admin_notices', function() {
        echo '<div class="notice notice-success is-dismissible"><p>✅ Booking approved and CoachAccountable link sent!</p></div>';
    });
}

// Reject booking and refer to knowledge hub
function sriii_reject_booking($booking_id, $post_data) {
    global $wpdb;
    $table_name = $wpdb->prefix . 'booking_submissions';
    
    $admin_notes = sanitize_textarea_field($post_data['admin_notes'] ?? '');
    
    // Update booking
    $wpdb->update(
        $table_name,
        array(
            'qualification_status' => 'rejected',
            'admin_notes' => $admin_notes,
            'reviewed_at' => current_time('mysql'),
            'reviewed_by' => get_current_user_id()
        ),
        array('id' => $booking_id),
        array('%s', '%s', '%s', '%d'),
        array('%d')
    );
    
    // Get booking data
    $booking = $wpdb->get_row($wpdb->prepare("SELECT * FROM $table_name WHERE id = %d", $booking_id));
    
    // Send knowledge hub referral email
    sriii_send_template_email('booking_knowledge_hub', $booking->email, array(
        'full_name' => $booking->full_name,
        'email' => $booking->email,
        'service_name' => $booking->service_name,
        'admin_notes' => $admin_notes
    ));
    
    // Show admin notice
    add_action('admin_notices', function() {
        echo '<div class="notice notice-success is-dismissible"><p>📚 Booking updated and client referred to Knowledge Hub!</p></div>';
    });
}

// Send toolkit
function sriii_send_toolkit($booking_id, $post_data) {
    global $wpdb;
    $table_name = $wpdb->prefix . 'booking_submissions';
    
    $admin_notes = sanitize_textarea_field($post_data['admin_notes'] ?? '');
    
    // Update booking
    $wpdb->update(
        $table_name,
        array(
            'qualification_status' => 'rejected',
            'admin_notes' => $admin_notes,
            'toolkit_sent' => 1,
            'reviewed_at' => current_time('mysql'),
            'reviewed_by' => get_current_user_id()
        ),
        array('id' => $booking_id),
        array('%s', '%s', '%d', '%s', '%d'),
        array('%d')
    );
    
    // Get booking data
    $booking = $wpdb->get_row($wpdb->prepare("SELECT * FROM $table_name WHERE id = %d", $booking_id));
    
    // Send toolkit email
    sriii_send_template_email('booking_toolkit', $booking->email, array(
        'full_name' => $booking->full_name,
        'email' => $booking->email,
        'service_name' => $booking->service_name,
        'admin_notes' => $admin_notes
    ));
    
    // Show admin notice
    add_action('admin_notices', function() {
        echo '<div class="notice notice-success is-dismissible"><p>📦 Toolkit sent to client!</p></div>';
    });
}

// AJAX: Fetch booking data for pre-fill on CA booking page
add_action('wp_ajax_get_booking_prefill_data', 'sriii_get_booking_prefill_data');
add_action('wp_ajax_nopriv_get_booking_prefill_data', 'sriii_get_booking_prefill_data');

function sriii_get_booking_prefill_data() {
    $booking_id = intval($_GET['booking_id'] ?? 0);
    
    if (empty($booking_id)) {
        wp_send_json_error(array('message' => 'Booking ID required'));
        return;
    }
    
    global $wpdb;
    $table_name = $wpdb->prefix . 'booking_submissions';
    $booking = $wpdb->get_row($wpdb->prepare(
        "SELECT * FROM $table_name WHERE id = %d AND qualification_status = 'approved'",
        $booking_id
    ));
    
    if (!$booking) {
        wp_send_json_error(array('message' => 'Booking not found or not approved'));
        return;
    }
    
    $metadata = json_decode($booking->metadata, true);
    
    wp_send_json_success(array(
        'booking_id' => $booking->id,
        'full_name' => $booking->full_name,
        'email' => $booking->email,
        'phone' => $booking->phone,
        'service_name' => $booking->service_name,
        'qualification_answers' => array(
            'top_wins' => $metadata['top_wins'] ?? '',
            'outlook' => $metadata['outlook'] ?? '',
            'excited_about' => $metadata['excited_about'] ?? '',
            'avoiding' => $metadata['avoiding'] ?? '',
            'already_tried' => $metadata['already_tried'] ?? '',
            'coaching_objections' => $metadata['coaching_objections'] ?? '',
            'must_discuss' => $metadata['must_discuss'] ?? '',
            'business_project' => $metadata['business_project'] ?? '',
        )
    ));
}
