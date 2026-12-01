<?php
/* Template Name: Course Enrollment */
get_header();

$course_links = sriii_get_course_payment_links();
$course_pay_link = $course_links['standard'];
$course_pay_link_coupon = $course_links['coupon'];
$course_nonce = wp_create_nonce('sriii-course');
$admin_ajax = admin_url('admin-ajax.php');
?>

<style>
.enroll-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 1rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

/* LEFT */
.enroll-summary img {
  width: 100%;
  border-radius: 6px;
  margin-bottom: 1.5rem;
  object-fit: cover;
  height: 300px;
}

.enroll-summary h2 {
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: .5rem;
}

.enroll-summary p {
  color: #4b5563;
  margin-bottom: 1rem;
}

.price-row {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #e5e7eb;
  padding: .75rem 0;
  font-weight: 500;
}

.total {
  font-size: 1.3rem;
  font-weight: 700;
}

.testimonial {
  background: #f9fafb;
  padding: 1.2rem;
  border-radius: 8px;
  margin-top: 2rem;
}

/* RIGHT */
.checkout h3 {
  margin-bottom: .8rem;
  font-size: 1.1rem;
  font-weight: 600;
}

.checkout input,
.checkout select {
  width: 100%;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #d1d5db;
  margin-bottom: 1rem;
  font-size: 1rem;
  box-sizing: border-box;
}

.checkout input:focus,
.checkout select:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.coupon-section {
  background: #f3f4f6;
  padding: 1rem;
  border-radius: 6px;
  margin-bottom: 1.5rem;
  display: flex;
  gap: .5rem;
}

.coupon-section input {
  flex: 1;
  margin-bottom: 0;
}

.coupon-section button {
  padding: 12px 1rem;
  background: #6b7280;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  white-space: nowrap;
  transition: background 0.3s;
}

.coupon-section button:hover {
  background: #4b5563;
}

.coupon-section button:active {
  transform: scale(0.98);
}

.coupon-message {
  display: none;
  padding: 0.75rem;
  border-radius: 6px;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  font-weight: 600;
}

.coupon-message.success {
  display: block;
  background: #d1fae5;
  color: #065f46;
  border-left: 4px solid #10b981;
}

.coupon-message.error {
  display: block;
  background: #fee2e2;
  color: #7f1d1d;
  border-left: 4px solid #ef4444;
}

.enroll-status {
  display: none;
  padding: 0.85rem 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  font-size: 0.95rem;
  line-height: 1.4;
  border: 1px solid transparent;
}

.enroll-status.info {
  display: block;
  background: #eff6ff;
  color: #1e40af;
  border-color: #bfdbfe;
}

.enroll-status.success {
  display: block;
  background: #ecfdf5;
  color: #065f46;
  border-color: #a7f3d0;
}

.payment-methods {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.payment-box {
  border: 2px solid #d1d5db;
  border-radius: 8px;
  padding: 1.2rem;
  text-align: center;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
  font-weight: 600;
  color: #1f2937;
  min-height: 90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.payment-box:hover {
  border-color: #9ca3af;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.payment-box.active {
  border-color: #2563eb;
  background: #eff6ff;
  color: #1e40af;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.checkout-btn {
  background: #2563eb;
  color: white;
  border: none;
  padding: 14px;
  width: 100%;
  font-size: 1rem;
  font-weight: 700;
  border-radius: 6px;
  margin-top: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.checkout-btn:hover:not(:disabled) {
  background: #1d4ed8;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
}

.checkout-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
  opacity: 0.6;
}

@media (max-width: 900px) {
  .enroll-page {
    grid-template-columns: 1fr;
  }

  .payment-methods {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

<section class="enroll-page">

  <!-- LEFT COLUMN -->
  <div class="enroll-summary">
    <img src="/assets/images/sidehustle.jpg" alt="Side Hustle Accelerator">

    <h2>Side Hustle Accelerator</h2>
    <p>Discover the secrets to building a profitable business with originality, ingenuity, and innovation.</p>

    <div class="price-row">
      <span>One-time payment</span>
      <span id="price-amount">$49.99</span>
    </div>

    <div class="price-row total">
      <span>Total</span>
      <span id="total-amount">USD $49.99</span>
    </div>

    <p style="margin-top:1rem;">
      <a href="#" onclick="document.querySelector('.coupon-section input').focus(); return false;" style="color: #2563eb; text-decoration: none; font-weight: 600;">Have a coupon?</a>
    </p>

    <div class="testimonial">
      <strong>Side Hustle Accelerator</strong>
      <p>"Great course. I am glad I did this program. I could follow along at my own pace."</p>
      <small>,  Sayonna Davis ⭐⭐⭐⭐⭐</small>
    </div>
  </div>

  <!-- RIGHT COLUMN -->
  <div class="checkout">
    <h3>Account info</h3>
    <div id="enroll-status" class="enroll-status" aria-live="polite"></div>
    <input type="email" id="email" placeholder="Email *" required>

    <h3>Billing info</h3>
    <p style="font-size: 0.9rem; color: #6b7280; margin: -0.25rem 0 1rem;">
      This enrollment is for customers in the <strong>United States</strong> (USD).
    </p>
    <input type="text" id="firstname" placeholder="First name *" required>
    <input type="text" id="lastname" placeholder="Last name *" required>
    <input type="hidden" id="country" value="united-states" />

    <label style="display:flex; gap:.5rem; align-items:center; cursor: pointer; margin-bottom: 1rem;">
      <input type="checkbox" id="gift-checkbox"> This is a gift 🎁
    </label>

    <!-- COUPON SECTION -->
    <div class="coupon-section">
      <input type="text" id="coupon-input" placeholder="Enter coupon code">
      <button type="button" onclick="validateCoupon()">Apply</button>
    </div>

    <div id="coupon-message" class="coupon-message"></div>

    <h3 style="margin-top:1.5rem; display: flex; align-items: center; gap: 0.5rem;">
      <span>🔒</span> Payment method
    </h3>

    <div style="background: #f0f7ff; padding: 0.75rem; border-radius: 6px; margin-bottom: 1rem; font-size: 0.85rem; color: #0369a1; font-weight: 600;">
      💳 Secure, fast checkout with Link
    </div>

    <div class="payment-methods" id="payment-methods"></div>

    <!-- Stripe-hosted payment handoff -->
    <div id="card-details" class="payment-details">
      <div style="background: #f9fafb; padding: 1.2rem; border-radius: 6px; margin-bottom: 1rem; color: #374151;">
        Your card details are entered securely on Stripe's hosted checkout page after you click
        <strong>Complete Enrollment</strong>.
      </div>
    </div>

    <!-- Other Payment Methods (hidden) -->
    <div id="other-details" class="payment-details" style="display: none;">
      <div style="text-align: center; color: #6b7280; padding: 2rem;">
        <p>You'll be redirected to complete payment with your selected method.</p>
      </div>
    </div>

    <button class="checkout-btn" id="enroll-btn" onclick="completeEnrollment()" disabled>
      Complete Enrollment
    </button>
  </div>

</section>

<script>
// Use var for top-level bindings so legacy inline scripts can re-run when TemplateHtml
// re-injects HTML (React Strict Mode / navigation) without "already been declared" errors.
var VALID_COUPONS = {
  'SAVE10': 0.10,
  'SAVE20': 0.20,
  'SAVE50': 0.50,
  'DEMO': 0.50,
  'HUSTLE100': 1.0
};

var BASE_PRICE = 49.99;
var appliedDiscount = 0;
var discountAmount = 0;
var selectedPayment = 'card';
var ADMIN_AJAX = "/api/ajax";
var AJAX_NONCE = (window.sriiiAjax && window.sriiiAjax.nonce) ? window.sriiiAjax.nonce : "";
var SUPABASE_FUNCTIONS_BASE = (window.sriiiPayments && window.sriiiPayments.functionsBaseUrl) || "";
var SUPABASE_ANON_KEY = (window.sriiiPayments && window.sriiiPayments.anonKey) || "";
var SUPPORTED_METHODS_CONFIG = String((window.sriiiPayments && window.sriiiPayments.supportedMethods) || "card")
  .split(',')
  .map((m) => m.trim().toLowerCase())
  .filter(Boolean);
// US-only enrollment: methods below match typical Stripe Checkout availability for US.
var METHOD_DEFS = [
  { id: "card", label: "Card", icon: "💳", countries: ["all"] },
  { id: "google", label: "Google Pay", icon: "G", countries: ["all"] },
  { id: "bank", label: "Bank (ACH)", icon: "🏦", countries: ["united-states"] },
  { id: "cashapp", label: "Cash App", icon: "$", countries: ["united-states"] },
  { id: "paypal", label: "PayPal", icon: "P", countries: ["united-states"] }
];

var parseJsonBody = function (res) {
  return res.text().then(function (text) {
    var t = (text || '').trim();
    if (!t) return null;
    try {
      return JSON.parse(t);
    } catch (e) {
      return { success: false, data: { message: 'Invalid server response.' } };
    }
  });
};

function getAllowedMethodsByCountry(country) {
  return METHOD_DEFS.filter((method) => {
    if (!SUPPORTED_METHODS_CONFIG.includes(method.id)) return false;
    return method.countries.includes("all") || method.countries.includes(country);
  });
}

function renderPaymentMethods() {
  const country = document.getElementById('country').value || "";
  const wrap = document.getElementById('payment-methods');
  if (!wrap) return;

  const methods = getAllowedMethodsByCountry(country);
  const fallback = METHOD_DEFS.find((m) => m.id === "card");
  const finalMethods = methods.length ? methods : (fallback ? [fallback] : []);

  if (!finalMethods.some((m) => m.id === selectedPayment)) {
    selectedPayment = finalMethods[0] ? finalMethods[0].id : "card";
  }

  wrap.innerHTML = finalMethods.map((method) => {
    const isActive = method.id === selectedPayment ? " active" : "";
    const iconHtml =
      method.id === "paypal"
        ? `<div style="font-size: 1.1rem; font-weight: 800; color: #003087;">${method.icon}</div>${method.label}`
        : method.id === "google"
          ? `<div style="font-size: 1.2rem;">${method.icon}</div> ${method.label}`
          : `${method.icon}<br>${method.label}`;
    return `<div class="payment-box${isActive}" data-method="${method.id}">${iconHtml}</div>`;
  }).join('');

  wrap.querySelectorAll('.payment-box').forEach((box) => {
    box.addEventListener('click', function() {
      selectPayment(box, box.getAttribute('data-method') || 'card');
    });
  });

  const selected = finalMethods.find((m) => m.id === selectedPayment);
  if (selected && selected.id === 'card') {
    document.getElementById('card-details').style.display = 'block';
    document.getElementById('other-details').style.display = 'none';
  } else {
    document.getElementById('card-details').style.display = 'none';
    document.getElementById('other-details').style.display = 'block';
  }
}

function validateCoupon() {
  const couponInput = document.getElementById('coupon-input');
  const couponCode = couponInput.value.toUpperCase().trim();
  const messageDiv = document.getElementById('coupon-message');
  const enrollBtn = document.getElementById('enroll-btn');

  // Clear previous messages
  messageDiv.textContent = '';
  messageDiv.classList.remove('success', 'error');

  if (!couponCode) {
    messageDiv.textContent = '❌ Please enter a coupon code';
    messageDiv.classList.add('error');
    appliedDiscount = 0;
    updatePrice();
    checkFormValidity();
    return;
  }

  if (VALID_COUPONS[couponCode]) {
    appliedDiscount = VALID_COUPONS[couponCode];
    discountAmount = BASE_PRICE * appliedDiscount;
    messageDiv.textContent = '✅ Coupon applied! Discount: $' + discountAmount.toFixed(2);
    messageDiv.classList.add('success');
    updatePrice();
    checkFormValidity();
  } else {
    messageDiv.textContent = '❌ Invalid coupon code';
    messageDiv.classList.add('error');
    appliedDiscount = 0;
    updatePrice();
    checkFormValidity();
  }
}

function updatePrice() {
  const finalPrice = BASE_PRICE - discountAmount;
  document.getElementById('price-amount').textContent = '$' + BASE_PRICE.toFixed(2);
  document.getElementById('total-amount').textContent = 'USD $' + finalPrice.toFixed(2);
  
  if (appliedDiscount > 0) {
    const priceContainer = document.querySelector('.price-row');
    if (!document.querySelector('.discount-line')) {
      const discountHtml = `
        <div class="price-row" style="color: #059669; text-decoration: line-through;">
          <span>Subtotal</span>
          <span>$${BASE_PRICE.toFixed(2)}</span>
        </div>
        <div class="price-row" style="color: #059669;">
          <span>Discount (${(appliedDiscount * 100).toFixed(0)}%)</span>
          <span>-$${discountAmount.toFixed(2)}</span>
        </div>
      `;
      priceContainer.insertAdjacentHTML('afterend', discountHtml);
    }
  }
}

function selectPayment(element, method) {
  // Remove active class from all payment boxes
  document.querySelectorAll('.payment-box').forEach(box => {
    box.classList.remove('active');
  });
  
  // Add active class to selected box
  element.classList.add('active');
  selectedPayment = method;

  // Show/hide payment details
  if (method === 'card') {
    document.getElementById('card-details').style.display = 'block';
    document.getElementById('other-details').style.display = 'none';
  } else {
    document.getElementById('card-details').style.display = 'none';
    document.getElementById('other-details').style.display = 'block';
  }

  checkFormValidity();
}

function checkFormValidity() {
  const email = document.getElementById('email').value.trim();
  const firstname = document.getElementById('firstname').value.trim();
  const lastname = document.getElementById('lastname').value.trim();
  const country = document.getElementById('country').value;
  const enrollBtn = document.getElementById('enroll-btn');

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isEmailValid = emailRegex.test(email);

  const allFieldsValid = isEmailValid && firstname && lastname && country;
  enrollBtn.disabled = !allFieldsValid;
}

function completeEnrollment() {
  const email = document.getElementById('email').value.trim();
  const firstname = document.getElementById('firstname').value.trim();
  const lastname = document.getElementById('lastname').value.trim();
  const country = document.getElementById('country').value;
  const isGift = document.getElementById('gift-checkbox').checked;
  const couponCode = document.getElementById('coupon-input').value.trim().toUpperCase();
  const finalPrice = BASE_PRICE - discountAmount;

  if (!email || !firstname || !lastname || !country) {
    alert('Please fill in all required fields.');
    return;
  }

  var enrollBtn = document.getElementById('enroll-btn');
  if (enrollBtn) {
    enrollBtn.disabled = true;
    enrollBtn.textContent = 'Preparing checkout...';
  }

  const payload = new URLSearchParams();
  payload.append('action', 'sriii_handle_course_enroll');
  payload.append('name', `${firstname} ${lastname}`.trim());
  payload.append('email', email);
  payload.append('phone', '');
  payload.append('firstname', firstname);
  payload.append('lastname', lastname);
  payload.append('country', country);
  payload.append('is_gift', isGift ? '1' : '0');
  payload.append('coupon_code', couponCode);
  payload.append('payment_method', selectedPayment);
  payload.append('price', finalPrice.toFixed(2));
  if (AJAX_NONCE) {
    payload.append('nonce', AJAX_NONCE);
  }

  function startStripeCheckout() {
    // Read from window.sriiiPayments dynamically (not from page-load-time variables)
    var functionsBase = (window.sriiiPayments && window.sriiiPayments.functionsBaseUrl) || "";
    var anonKey = (window.sriiiPayments && window.sriiiPayments.anonKey) || "";
    
    if (!functionsBase || !anonKey) {
      console.error('DEBUG: Supabase not configured', {
        functionsBase: functionsBase,
        anonKey: anonKey,
        sriiiPayments: window.sriiiPayments
      });
      alert('Enrollment recorded, but Supabase payment is not configured yet. Check console.');
      if (enrollBtn) {
        enrollBtn.disabled = false;
        enrollBtn.textContent = 'Complete Enrollment';
      }
      return;
    }
    let normalizedBase = functionsBase.trim();
    if (normalizedBase.includes('.supabase.co') && !normalizedBase.includes('.functions.supabase.co')) {
      normalizedBase = normalizedBase.replace('https://', '').replace(/\/.*$/, '');
      const projectRef = normalizedBase.split('.')[0];
      normalizedBase = `https://${projectRef}.functions.supabase.co`;
    } else if (!normalizedBase.includes('.functions.supabase.co')) {
      normalizedBase = normalizedBase.replace(/\/$/, '') + '/functions/v1';
    }
    const endpoint = normalizedBase.replace(/\/$/, '') + '/create-stripe-checkout';
    console.log('DEBUG: Calling Stripe checkout at:', endpoint);
    return fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': anonKey,
        'Authorization': 'Bearer ' + anonKey
      },
      body: JSON.stringify({
        email,
        firstName: firstname,
        lastName: lastname,
        country,
        isGift,
        couponCode,
        paymentMethod: selectedPayment,
        amount: Number(finalPrice.toFixed(2)),
        successUrl: window.location.origin + '/enroll?checkout_success=1&session_id={CHECKOUT_SESSION_ID}',
        cancelUrl: window.location.href
      })
    }).then(function (checkoutRes) {
      return parseJsonBody(checkoutRes).then(function (data) {
        return { ok: checkoutRes.ok, status: checkoutRes.status, data: data };
      });
    }).then(function (_ref) {
      var ok = _ref.ok;
      var status = _ref.status;
      var checkoutData = _ref.data;
      if (!ok && status === 401) {
        alert('Stripe checkout authorization failed (401). Check NEXT_PUBLIC_SUPABASE_ANON_KEY and Supabase function URL.');
        if (enrollBtn) {
          enrollBtn.disabled = false;
          enrollBtn.textContent = 'Complete Enrollment';
        }
        return;
      }
      if (checkoutData && checkoutData.url) {
        window.location.href = checkoutData.url;
        return;
      }
      alert((checkoutData && checkoutData.error) || 'Unable to start Stripe checkout.');
      if (enrollBtn) {
        enrollBtn.disabled = false;
        enrollBtn.textContent = 'Complete Enrollment';
      }
    }).catch(function () {
      alert('Checkout service is temporarily unavailable. Please try again.');
      if (enrollBtn) {
        enrollBtn.disabled = false;
        enrollBtn.textContent = 'Complete Enrollment';
      }
    });
  }

  // Paid flow: do not block on lead logging; start Stripe checkout immediately.
  if (!(finalPrice <= 0 || couponCode === 'HUSTLE100')) {
    fetch(ADMIN_AJAX, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: payload.toString(),
      keepalive: true
    }).catch(function () {});
    startStripeCheckout();
    return;
  }

  fetch(ADMIN_AJAX, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: payload.toString()
  }).then(parseJsonBody).then(res => {
    if (res && res.success) {
      if (finalPrice <= 0 || couponCode === 'HUSTLE100') {
        return fetch('/api/course/enroll/direct', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            firstName: firstname,
            lastName: lastname,
            country
          })
        }).then(parseJsonBody).then((data) => {
          if (data && data.ok && data.redirectUrl && String(data.redirectUrl).indexOf('/api/') !== 0) {
            window.location.href = data.redirectUrl;
            return;
          }
          if (data && data.ok && data.redirectUrl) {
            alert('Enrollment completed, but redirect target is invalid. Please contact support with this message.');
            return;
          }
          alert((data && data.message) || 'Enrollment saved but participant setup failed.');
        });
      }
      return startStripeCheckout();
    } else {
      var msg = res && res.data && res.data.message ? res.data.message : 'Enrollment failed. Please try again.';
      if (String(msg).toLowerCase().indexOf('invalid security token') !== -1) {
        msg = 'Session security token mismatch. Refresh this page and try again. If it persists, verify AJAX_NONCE and NEXT_PUBLIC_AJAX_NONCE in production env.';
      }
      alert(msg);
      if (enrollBtn) {
        enrollBtn.disabled = false;
        enrollBtn.textContent = 'Complete Enrollment';
      }
    }
  }).catch(() => {
    alert('Network error. Please try again.');
    if (enrollBtn) {
      enrollBtn.disabled = false;
      enrollBtn.textContent = 'Complete Enrollment';
    }
  });
}

function handlePaidReturn() {
  const params = new URLSearchParams(window.location.search);
  const checkoutSuccess = params.get('checkout_success');
  const sessionId = params.get('session_id');
  if (checkoutSuccess !== '1' || !sessionId) return;
  var statusBox = document.getElementById('enroll-status');
  var enrollBtn = document.getElementById('enroll-btn');
  if (statusBox) {
    statusBox.className = 'enroll-status info';
    statusBox.textContent = 'Payment confirmed. We are now setting up your course access...';
  }
  if (enrollBtn) {
    enrollBtn.disabled = true;
    enrollBtn.textContent = 'Preparing your access...';
  }

  var attempts = 0;
  var maxAttempts = 6;
  function confirmAndRedirect() {
    attempts += 1;
    fetch('/api/payments/stripe/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId })
    }).then(parseJsonBody).then((data) => {
      if (data && data.ok && data.redirectUrl) {
        if (String(data.redirectUrl).indexOf('/api/') === 0) {
          alert('Enrollment completed, but redirect target is invalid. Please contact support with this message.');
          return;
        }
        if (statusBox) {
          statusBox.className = 'enroll-status success';
          statusBox.textContent = data.alreadyEnrolled
            ? 'You are already enrolled. Redirecting to your course dashboard...'
            : 'You are enrolled! Redirecting you to your course dashboard now...';
        }
        setTimeout(function() {
          window.location.href = data.redirectUrl;
        }, 1200);
        return;
      }

      if (attempts < maxAttempts) {
        if (statusBox) {
          statusBox.className = 'enroll-status info';
          statusBox.textContent = 'Payment confirmed. Finalizing your course access...';
        }
        setTimeout(confirmAndRedirect, 1800);
        return;
      }
      alert((data && data.message) || 'Payment received, but participant setup is still pending.');
      if (enrollBtn) {
        enrollBtn.disabled = false;
        enrollBtn.textContent = 'Complete Enrollment';
      }
    }).catch(() => {
      if (attempts < maxAttempts) {
        setTimeout(confirmAndRedirect, 1800);
        return;
      }
      alert('Payment received, but participant setup failed. Please contact support.');
      if (enrollBtn) {
        enrollBtn.disabled = false;
        enrollBtn.textContent = 'Complete Enrollment';
      }
    });
  }
  confirmAndRedirect();
}

// Add event listeners once per DOM (avoid duplicates if inline script runs twice on same nodes)
var enrollSection = document.querySelector('section.enroll-page');
if (!enrollSection || enrollSection.dataset.sriiiEnrollBound !== '1') {
  if (enrollSection) enrollSection.dataset.sriiiEnrollBound = '1';
  var emailEl = document.getElementById('email');
  var firstEl = document.getElementById('firstname');
  var lastEl = document.getElementById('lastname');
  var couponEl = document.getElementById('coupon-input');
  if (emailEl) emailEl.addEventListener('change', checkFormValidity);
  if (firstEl) firstEl.addEventListener('change', checkFormValidity);
  if (lastEl) lastEl.addEventListener('change', checkFormValidity);
  if (couponEl) {
    couponEl.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        validateCoupon();
      }
    });
  }
}

handlePaidReturn();
renderPaymentMethods();
</script>

<?php get_footer(); ?>
