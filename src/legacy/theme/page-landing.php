<?php
/**
 * Landing Page Template
 *
 * @package SRIII_Consulting
 */

get_header();
?>
<style>
    .hero{
  background:#eef3ff;
  padding: 80px 0;
}

.hero-container{
  max-width:1200px;
  margin:0 auto;
  padding:0 24px;
  display:grid;
  grid-template-columns:1.2fr 1fr;
  align-items:center;
  gap:50px;
}

.hero-text h1{
  font-size:52px;
  line-height:1.1;
  margin-bottom:20px;
  font-weight:800;
  color:#0f172a;
}

.hero-text p{
  font-size:18px;
  color:#3f3f46;
  max-width:550px;
  line-height:1.7;
  margin-bottom:32px;
}

.hero-btn{
  display:inline-block;
  background:#4c82ff;
  color:#fff;
  padding:14px 26px;
  border-radius:10px;
  font-weight:700;
  text-decoration:none;
  box-shadow:0 10px 24px rgba(76,130,255,.25);
}

.hero-image img{
  width:100%;
  border-radius:18px;
  display:block;
}

/* mobile */
@media(max-width:900px){
  .hero-container{
    grid-template-columns:1fr;
    text-align:center;
  }

  .hero-text p{
    margin-left:auto;
    margin-right:auto;
  }

  .hero-image{
    order:-1;
  }
}
.features{
  background:#f8f9fb;
  padding:80px 0;
}

.features-container{
  max-width:1200px;
  margin:0 auto;
  padding:0 24px;
}

.features-title{
  text-align:center;
  font-size:36px;
  font-weight:800;
  margin-bottom:50px;
  color:#0f172a;
}

.features-grid{
  display:grid;
  grid-template-columns:repeat(3, 1fr);
  gap:24px;
  align-items:stretch;
}

.outcomes-checklist {
  max-width: 700px;
  margin: 0 auto;
}
.outcome-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid #e5e7eb;
}
.outcome-item:last-child { border-bottom: none; }
.outcome-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}
.outcome-item p {
  margin: 0;
  color: #374151;
  line-height: 1.6;
  font-size: 1rem;
}

.journey-section {
  padding: 70px 0;
  background: #ffffff;
}

.journey-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

.journey-heading {
  font-size: 38px;
  font-weight: 800;
  color: #0f172a;
  text-align: center;
  margin-bottom: 50px;
}

.journey-block + .journey-block {
  margin-top: 32px;
}

.journey-title {
  font-size: 24px;
  font-weight: 800;
  color: #111827;
  margin-bottom: 12px;
}

.journey-text {
  font-size: 17px;
  line-height: 1.7;
  color: #4b5563;
  max-width: 920px;
}

.feature-card{
  background:#fff;
  border-radius:16px;
  padding:28px;
  box-shadow:0 12px 30px rgba(0,0,0,.06);
  transition:.2s ease;
  display:flex;
  flex-direction:column;
  height:100%;
  gap:8px;
}

.feature-card:hover{
  transform:translateY(-4px);
  box-shadow:0 18px 40px rgba(0,0,0,.12);
}

.feature-icon{
  font-size:26px;
  color:#2563eb;
  margin-bottom:14px;
}

.feature-card h3{
  font-size:20px;
  font-weight:800;
  margin-bottom:10px;
  color:#0f172a;
}

.feature-card p{
  color:#4b5563;
  line-height:1.7;
  font-size:15px;
  margin:0;
}

/* Tablet */
@media(max-width:1000px){
  .features-grid{
    grid-template-columns:repeat(2, 1fr);
  }
}

/* Mobile */
@media(max-width:650px){
  .features-grid{
    grid-template-columns:1fr;
  }

  .features-title{
    font-size:28px;
  }
}

/* =====================
   Testimonials Section
====================== */
.testimonials{ background:#fff; padding:80px 0; }
.testimonials-container{ max-width:1200px; margin:0 auto; padding:0 24px; }
.testimonials-title{ text-align:center; font-size:36px; font-weight:800; margin-bottom:38px; color:#0f172a; }
.testimonials-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
.testimonial-card{ background:#fff; border-radius:16px; padding:24px 26px; box-shadow:0 12px 30px rgba(0,0,0,.06); border:1px solid #eef0f4; }
.testimonial-header{ display:flex; align-items:center; gap:12px; margin-bottom:12px; }
.testimonial-avatar{ width:44px; height:44px; border-radius:50%; overflow:hidden; flex:0 0 44px; }
.testimonial-avatar img{ width:100%; height:100%; object-fit:cover; display:block; }
.testimonial-person{ font-weight:800; color:#0f172a; }
.testimonial-role{ color:#6b7280; font-size:14px; }
.testimonial-quote{ margin-top:12px; color:#111827; font-size:18px; line-height:1.8; font-weight:500; }

@media(max-width:1000px){ .testimonials-grid{ grid-template-columns:repeat(2,1fr); } }
@media(max-width:650px){ .testimonials-grid{ grid-template-columns:1fr; } .testimonials-title{ font-size:28px; } }

/* =====================
  Enroll Flow
====================== */
.enroll{ background:#ffffff; padding:80px 0; }
.enroll-container{ max-width:900px; margin:0 auto; padding:0 24px; }
.enroll-title{ text-align:center; font-size:40px; font-weight:800; color:#0f172a; margin-bottom:12px; }
.enroll-sub{ text-align:center; color:#6b7280; font-size:18px; margin-bottom:28px; }

.enroll-steps{ position:relative; display:flex; justify-content:space-between; align-items:flex-start; max-width:720px; margin:0 auto 26px; }
.enroll-steps::before{ content:""; position:absolute; top:22px; left:0; right:0; height:4px; background:#e5e7eb; }
.enroll-step{ position:relative; text-align:center; flex:1; }
.enroll-step span{ position:relative; z-index:1; display:inline-flex; align-items:center; justify-content:center; width:44px; height:44px; border-radius:50%; background:#e5edff; color:#3b82f6; font-weight:800; font-size:18px; box-shadow:0 4px 10px rgba(0,0,0,.06); }
.enroll-step.is-active span, .enroll-step.is-complete span{ background:#4c82ff; color:#fff; }
.enroll-step small{ display:block; margin-top:10px; color:#6b7280; font-weight:600; }
.enroll-progress{ position:absolute; top:22px; left:0; height:4px; background:#93b4ff; width:0; transition:width .25s ease; }

.enroll-form{ background:#fff; border:1px solid #eef0f4; border-radius:16px; padding:28px; box-shadow:0 12px 30px rgba(0,0,0,.06); }
.enroll-field{ margin-bottom:18px; }
.enroll-label{ display:block; font-weight:700; color:#111827; margin-bottom:8px; }
.enroll-input, .enroll-select, .enroll-textarea{ width:100%; border:1px solid #e5e7eb; border-radius:10px; padding:14px 14px; font-size:16px; outline:none; transition:border-color .2s ease, box-shadow .2s ease; }
.enroll-input:focus, .enroll-select:focus, .enroll-textarea:focus{ border-color:#93b4ff; box-shadow:0 0 0 3px rgba(76,130,255,.15); }
.enroll-actions{ display:flex; justify-content:space-between; gap:12px; margin-top:8px; }
.enroll-btn{ display:inline-block; background:#4c82ff; color:#fff; border:none; border-radius:10px; padding:12px 22px; font-weight:800; cursor:pointer; box-shadow:0 10px 24px rgba(76,130,255,.25); }
.enroll-btn[disabled]{ opacity:.5; cursor:not-allowed; }
.enroll-btn.secondary{ background:#eef2f7; color:#111827; box-shadow:none; border:1px solid #e5e7eb; }
.enroll-step-panel{ display:none; }
.enroll-step-panel.active{ display:block; }
.enroll-success{ display:none; text-align:center; padding:28px; border:1px solid #e5e7eb; border-radius:12px; margin-top:18px; }

@media(max-width:600px){ .enroll-title{ font-size:32px; } .enroll-steps{ max-width:100%; } .enroll-actions{ flex-direction:column; } .enroll-btn{ width:100%; } }
.course {
  padding: 5rem 1rem;
  background: #ffffff;
}

.course-container {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
}

.course-title {
  font-size: 2.2rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 2rem;
}

/* Tabs */
.course-tabs {
  display: flex;
  justify-content: center;
  gap: 2.5rem;
}

.course-tab {
  background: none;
  border: none;
  font-size: 1rem;
  font-weight: 500;
  color: #111827;
  padding-bottom: 10px;
  cursor: pointer;
  position: relative;
}

.course-tab.active {
  color: #4f46e5;
}

.course-tab.active::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -10px;
  width: 100%;
  height: 2px;
  background: #4f46e5;
}

.course-divider {
  margin-top: 1.2rem;
  border-bottom: 1px solid #e5e7eb;
}

/* Content */
.course-content {
  margin-top: 3rem;
}

.course-panel {
  display: none;
}

.course-panel.active {
  display: block;
}

/* Accordion */
.accordion {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  text-align: left;
  padding: 1.5rem;
}

.accordion-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}

.accordion-header h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #111827;
}

.accordion-toggle {
  font-size: 1.2rem;
  font-weight: bold;
}

.accordion-body {
  margin-top: 1rem;
}

.accordion-body ul {
  padding-left: 1.2rem;
  color: #374151;
  line-height: 1.7;
}

/* CTA */
.course-cta {
  margin-top: 4rem;
}

.course-btn {
  display: inline-block;
  background: #4c82ff;
  color: white;
  font-weight: 700;
  padding: 14px 30px;
  border-radius: 4px;
  text-decoration: none;
}

</style>
<main id="main-content" class="site-main">
    <section class="hero">
        <div class="hero-container">

            <div class="hero-text">
            <h1>Turn Hustle into Impact</h1>

            <p>
                A hands-on accelerator for side hustlers, creatives, and change-makers, ready to move from idea to income with clarity, strategy, and community.
            </p>

            <a href="/enroll" id="open-enroll-modal-hero" class="hero-btn">Register Now</a>
            </div>

            <div class="hero-image">
            <img src="/wp-content/themes/sriii-consulting/images/edited.png" alt="">
            </div>

        </div>
    </section>


    <section class="journey-section">
      <div class="journey-container">
        <h2 class="journey-heading">Why We Built This Accelerator</h2>

        <div class="journey-block">
          <h3 class="journey-title">The Challenge</h3>
          <p class="journey-text">
            Starting a business isn't easy, especially if you're building while working, caregiving, or navigating systems that weren't made for you.
          </p>
          <p class="journey-text">
            We see this every day: brilliant ideas held back by burnout, confusion, or lack of access.
          </p>
          <p class="journey-text">
            This isn't just about missing capital or mentorship, it's about missing a path that makes sense for you.
          </p>
        </div>

        <div class="journey-block">
          <h3 class="journey-title">Our Solution</h3>
          <p class="journey-text">
            The SriiiConsulting Sustainable Side Hustle Accelerator is more than a course, it's a thinking partner.
          </p>
          <p class="journey-text">
            We blend smart strategy, real accountability, and practical tools to help you build a business that works for your life, not just your LinkedIn.
          </p>
          <p class="journey-text">
            Whether you're just getting started or refining what's already working, this program meets you where you are, and grows with you.
          </p>
        </div>
      </div>
    </section>



   <section class="features">
  <div class="features-container">

    <h2 class="features-title">
      By the end of this program, you'll know how to…
    </h2>

    <div class="outcomes-checklist">

      <div class="outcome-item">
        <span class="outcome-icon"></span>
        <p><strong>Define</strong> your "Why" and draft a smart, mission-driven business plan.</p>
      </div>

      <div class="outcome-item">
        <span class="outcome-icon"></span>
        <p><strong>Handle</strong> legal basics: registration, licenses, and setting up accounts.</p>
      </div>

      <div class="outcome-item">
        <span class="outcome-icon"></span>
        <p><strong>Identify</strong> your ideal customers and what makes them tick.</p>
      </div>

      <div class="outcome-item">
        <span class="outcome-icon"></span>
        <p><strong>Make</strong> your first sales and stand out through real marketing strategy.</p>
      </div>

      <div class="outcome-item">
        <span class="outcome-icon"></span>
        <p><strong>Track</strong> your progress using metrics that actually matter.</p>
      </div>

      <div class="outcome-item">
        <span class="outcome-icon"></span>
        <p><strong>Find</strong> your support squad and build in accountability.</p>
      </div>

      <div class="outcome-item">
        <span class="outcome-icon"></span>
        <p><strong>Complete</strong> a clear, 2–3 page Shorty Business Action Plan you can grow with.</p>
      </div>

    </div>
  </div>
</section>

<section class="course">
  <div class="course-container">

    <h2 class="course-title">Inside The Course</h2>

    <!-- Tabs -->
    <div class="course-tabs">
      <button class="course-tab active" data-tab="kickoff">Kick Off</button>
      <button class="course-tab" data-tab="module1">Module 1</button>
      <button class="course-tab" data-tab="module2">Module 2</button>
      <button class="course-tab" data-tab="module3">Module 3</button>
      <button class="course-tab" data-tab="module4">Module 4</button>
    </div>

    <div class="course-divider"></div>

    <!-- Content -->
    <div class="course-content">

      <!-- Kick Off -->
      <div class="course-panel active" id="kickoff">
        <div class="accordion">
          <div class="accordion-header">
            <h3>Introduction Course Kick Off</h3>
            <span class="accordion-toggle">−</span>
          </div>
          <div class="accordion-body">
            <ul>
              <li>Welcome to the Biz 101 Side Hustle Accelerator</li>
              <li>Side Hustle Pre-Assessment</li>
              <li>Biz 101 Side Hustle Course Guide (2023)</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Module 1 -->
      <div class="course-panel" id="module1">
        <div class="accordion">
          <div class="accordion-header">
            <h3>Module 1: Side Hustle Why & Mission Statements and Vision Board</h3>
            <span class="accordion-toggle">+</span>
          </div>
          <div class="accordion-body" style="display:none;">
            <ul>
              <li>Craft compelling Why & Mission statements</li>
              <li>Create a vision board for inspiration</li>
            </ul>
            <p><strong>Result:</strong> Clearly define your purpose and connect with your target audience.</p>
          </div>
        </div>
      </div>

      <!-- Module 2 -->
      <div class="course-panel" id="module2">
        <div class="accordion">
          <div class="accordion-header">
            <h3>Module 2: Research, Package & Monetize</h3>
            <span class="accordion-toggle">+</span>
          </div>
          <div class="accordion-body" style="display:none;">
            <ul>
              <li>Conduct market research and identify your target customers</li>
              <li>Develop effective marketing strategies</li>
            </ul>
            <p><strong>Result:</strong> Gain insights into customer preferences and successfully monetize your side hustle.</p>
          </div>
        </div>
      </div>

      <!-- Module 3 -->
      <div class="course-panel" id="module3">
        <div class="accordion">
          <div class="accordion-header">
            <h3>Module 3: Finance, Budgeting & Tracking</h3>
            <span class="accordion-toggle">+</span>
          </div>
          <div class="accordion-body" style="display:none;">
            <ul>
              <li>Understand financial terms and basic budgeting</li>
              <li>Learn how to calculate break-even point and startup costs</li>
            </ul>
            <p><strong>Result:</strong> Gain financial literacy and effectively manage your side hustle’s finances.</p>
          </div>
        </div>
      </div>

      <!-- Module 4 -->
      <div class="course-panel" id="module4">
        <div class="accordion">
          <div class="accordion-header">
            <h3>Module 4: Shorty Business Blueprint</h3>
            <span class="accordion-toggle">+</span>
          </div>
          <div class="accordion-body" style="display:none;">
            <ul>
              <li>Learn the key elements of an effective business plan</li>
              <li>Set SMART goals and create a concise business action plan</li>
              <li>Complete Post-Entrepreneurial Mindset Profile Survey</li>
            </ul>
            <p><strong>Result:</strong> Develop a clear roadmap for your side hustle’s success and evaluate your entrepreneurial mindset growth.</p>
          </div>
        </div>
      </div>

    </div>

    <div class="course-cta">
      <a href="/enroll" id="open-enroll-modal-signup" class="course-btn">SIGN ME UP!</a>
    </main>

    <!-- Enrollment Modal -->
    <div id="enroll-modal" style="display:none; position:fixed; z-index:9999; left:0; top:0; right:0; bottom:0; background:rgba(30,41,59,0.75); align-items:center; justify-content:center;">
      <div style="background:#fff; border-radius:18px; max-width:410px; width:90%; margin:auto; padding:2.5rem 2rem 2rem 2rem; box-shadow:0 18px 48px rgba(76,130,255,0.13); position:relative; text-align:center;">
        <button id="close-enroll-modal" style="position:absolute; top:1rem; right:1rem; background:none; border:none; font-size:1.6rem; color:#4c82ff; cursor:pointer;">&times;</button>
        <h2 style="font-size:1.5rem; font-weight:800; color:#4c82ff; margin-bottom:0.7rem;">Get on the List!</h2>
        <p style="color:#374151; font-size:1.08rem; margin-bottom:1.5rem;">Send us your email and we’ll be in touch with details about the next wave of enrollment and how to apply. Spots are limited—don’t miss your chance to join our next cycle!</p>
        <form id="enroll-modal-form" style="display:flex; flex-direction:column; gap:1rem; align-items:center;">
          <input type="email" id="enroll-modal-email" placeholder="Your email address" required style="width:100%; padding:0.85rem 1rem; border:1.5px solid #bcd0f7; border-radius:8px; font-size:1rem;">
          <button type="submit" style="background:#4c82ff; color:#fff; padding:0.85rem 1.2rem; border:none; border-radius:8px; font-weight:700; font-size:1.08rem; cursor:pointer; width:100%;">Notify Me</button>
        </form>
        <div id="enroll-modal-success" style="display:none; margin-top:1.2rem; color:#16a34a; font-weight:700;">Thank you! We’ll be in touch soon about enrollment.</div>
      </div>
    </div>

    <script>
    document.addEventListener('DOMContentLoaded', function() {
      function openModal() {
        document.getElementById('enroll-modal').style.display = 'flex';
        document.body.classList.add('no-scroll');
      }
      function closeModal() {
        document.getElementById('enroll-modal').style.display = 'none';
        document.body.classList.remove('no-scroll');
        document.getElementById('enroll-modal-form').style.display = 'flex';
        document.getElementById('enroll-modal-success').style.display = 'none';
        document.getElementById('enroll-modal-email').value = '';
      }
      document.getElementById('open-enroll-modal-hero').addEventListener('click', function(e) { e.preventDefault(); window.location.href = '/enroll'; });
      document.getElementById('open-enroll-modal-signup').addEventListener('click', function(e) { e.preventDefault(); window.location.href = '/enroll'; });
      document.getElementById('close-enroll-modal').addEventListener('click', closeModal);
      document.getElementById('enroll-modal-form').addEventListener('submit', function(e) {
        e.preventDefault();
        var email = document.getElementById('enroll-modal-email').value.trim();
        if (!email.match(/^\S+@\S+\.\S+$/)) {
          alert('Please enter a valid email address.');
          return;
        }
        // Simulate AJAX submission
        document.getElementById('enroll-modal-form').style.display = 'none';
        document.getElementById('enroll-modal-success').style.display = 'block';
      });
      // Optional: close modal on background click
      document.getElementById('enroll-modal').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
      });
      // Optional: close modal on Escape key
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeModal();
      });
    });
    </script>
    </div>

  </div>
</section>

<script>
(function () {
  const tabs = document.querySelectorAll('.course-tab');
  const panels = document.querySelectorAll('.course-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });

  document.addEventListener('click', function (e) {
    const header = e.target.closest('.accordion-header');
    if (!header) return;

    const body = header.nextElementSibling;
    const toggle = header.querySelector('.accordion-toggle');

    const isOpen = body.style.display !== 'none';
    body.style.display = isOpen ? 'none' : 'block';
    toggle.textContent = isOpen ? '+' : '−';
  });
})();
</script>


  <section class="testimonials">
    <div class="testimonials-container">
      <h2 class="testimonials-title">Hear From Our Thriving Entrepreneurs</h2>

      <div class="testimonials-grid">
        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="testimonial-avatar"><img src="<?php echo get_template_directory_uri(); ?>/images/sayonna.png" alt="Sayonna Davis"></div>
            <div>
              <div class="testimonial-person">Sayonna Davis</div>
              <div class="testimonial-role">Side Hustle Accelerator Graduate</div>
            </div>
          </div>
          <div class="testimonial-quote">"Great Course. I am glad I did this program. I could follow along at my own pace."</div>
        </div>

        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="testimonial-avatar"><img src="<?php echo get_template_directory_uri(); ?>/images/zina.png" alt="Zina Lorick"></div>
            <div>
              <div class="testimonial-person">Zina Lorick</div>
              <div class="testimonial-role">Side Hustle Accelerator Graduate</div>
            </div>
          </div>
          <div class="testimonial-quote">"I think that the Accelerator Zoom meetings were very important and knowledgeable on each module, it gives you information that can help you with ideas on your project along the way."</div>
        </div>

        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="testimonial-avatar"><img src="<?php echo get_template_directory_uri(); ?>/images/delilah.jpg" alt="Delilah Herbin"></div>
            <div>
              <div class="testimonial-person">Delilah Herbin</div>
              <div class="testimonial-role">Side Hustle Accelerator Graduate</div>
            </div>
          </div>
          <div class="testimonial-quote">"Excellent course, Reed provides all the information needed to start your own business and he breaks it down with examples while explaining each step in detail. He makes sure everyone has a clear understanding of the material before he moves on to the next portion of the training. He is an excellent instructor who truly cares about helping people. Please keep this course up and running to help guide future entrepreneurs on their journey to being their own boss."</div>
        </div>
      </div>
    </div>
  </section>

    <section style="padding: 5rem 0; background: white;">
        <div class="container" style="text-align: center; max-width: 700px;">
            <h2 style="font-size: 2.4rem; font-weight: 800; margin-bottom: 1rem; color: #111827;">Ready to Start Your Journey?</h2>
            <p style="font-size: 1.1rem; color: #6b7280; margin-bottom: 2rem;">
                Schedule your free consultation today and discover how we can help you achieve your business goals.
            </p>
            <a href="<?php echo esc_url(home_url('/booking')); ?>" style="display: inline-block; background: #4c82ff; color: white; padding: 1.2rem 2.5rem; border-radius: 10px; font-weight: 700; text-decoration: none; font-size: 1.1rem; box-shadow: 0 12px 30px rgba(76,130,255,0.3);">
                Book Now - It's Free
            </a>
        </div>
    </section>
</main>


<?php
get_footer();
