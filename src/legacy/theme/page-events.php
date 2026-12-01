<?php
/**
 * Template Name: Events
 * 
 * Upcoming workshops, masterclasses, and networking events
 * 
 * @package SRIII_Consulting
 */

get_header();
?>

<?php
// Hardcoded upcoming events
$events_data = array(
    array(
        'title' => 'Nareit REIT Week (Panel Ambassador)',
        'type' => 'conference',
        'date' => 'Jun 2–5, 2025',
        'time' => 'TBD',
        'location' => 'Empify – Nareit REIT Week',
        'price' => 'Free',
        'is_free' => true,
        'description' => 'Sam Reed joins as an Ambassador to speak on the biggest conversations in real estate.',
        'spots' => '',
        'image' => get_template_directory_uri() . '/images/events/copy.jpg'
    ),
    array(
        'title' => 'Guest Lecturer – University of Botswana',
        'type' => 'lecture',
        'date' => 'Apr 24, 2025',
        'time' => 'TBD',
        'location' => 'University of Botswana',
        'price' => 'Free',
        'is_free' => true,
        'description' => 'Lecture on entrepreneurship, innovation, and tackling youth unemployment.',
        'spots' => '',
        'image' => get_template_directory_uri() . '/images/events/DSC_2163 (4).jpg'
    ),
    array(
        'title' => 'BotsGotHustle Workshop Series (Botswana)',
        'type' => 'workshop',
        'date' => 'Mar 26–28, 2025',
        'time' => 'TBD',
        'location' => 'Kanye, Botswana',
        'price' => 'Free',
        'is_free' => true,
        'description' => 'Accelerator to equip entrepreneurs, creatives, and small business owners with skills, mentorship, and funding opportunities.',
        'spots' => '',
        'image' => get_template_directory_uri() . '/images/events/6.JPG'
    ),
    array(
        'title' => 'PhillyGotHustle (Online)',
        'type' => 'virtual',
        'date' => 'Dec 2024',
        'time' => 'TBC',
        'location' => 'Online',
        'price' => 'Free',
        'is_free' => true,
        'description' => 'Celebrating small business owners and hustlers in Philadelphia.',
        'spots' => '',
        'image' => get_template_directory_uri() . '/images/events/IMG-20250121-WA0058 (2).jpg'
    ),
    array(
        'title' => '2026 NCTE Annual Convention (Denver)',
        'type' => 'conference',
        'date' => 'Nov 20–23, 2025',
        'time' => 'TBC',
        'location' => 'Denver, CO',
        'price' => 'Free',
        'is_free' => true,
        'description' => 'Panel with author Vauhini Vara on teaching ELA in an AI-shaped era.',
        'spots' => '',
        'image' => get_template_directory_uri() . '/images/7.png'
    ),
    array(
        'title' => 'Brothers Code Expo – The Hidden Genius Project',
        'type' => 'expo',
        'date' => 'Dec 13, 2025',
        'time' => 'TBC',
        'location' => 'New Foundations Charter, Philadelphia',
        'price' => 'Free',
        'is_free' => true,
        'description' => 'Tabling with students; tech, entrepreneurship, and leadership for Black male youth.',
        'spots' => '',
        'image' => get_template_directory_uri() . '/images/events/HGP-178.jpg'
    ),
    array(
        'title' => 'Student-Led Ethnography Forum Presentation',
        'type' => 'presentation',
        'date' => 'Feb 7, 2026',
        'time' => 'TBC',
        'location' => 'TBC',
        'price' => 'Free',
        'is_free' => true,
        'description' => 'Co-presenting with students Emery Studstill, Raniyah Lawrence Ashford, Sayonna Davis, and Victoria Gaynor.',
        'spots' => '',
        'image' => get_template_directory_uri() . '/images/events/5.jpg'
    ),
    array(
        'title' => 'BlackPrint Summit',
        'type' => 'summit',
        'date' => 'Saturday 2, 2026',
        'time' => 'TBC',
        'location' => 'TBC',
        'price' => 'Free',
        'is_free' => true,
        'description' => 'Co-presenting with students Liam, Enova\'e, and Sayonna.',
        'spots' => '',
        'image' => get_template_directory_uri() . '/images/events/Sam Reed (1).png'
    ),
);
?>

<!-- Page Header -->
<section class="page-header" style="background: linear-gradient(180deg, #d9dbdfff 0%, #eef1f6 100%); padding: 4rem 0;">
    <div class="container" style="text-align: center;">
        <div style="max-width: 800px; margin: 0 auto; background:  linear-gradient(180deg, #ffffffff 0%, #a1a3a5ff 100%); padding: 3rem 2rem; border-radius: 20px; box-shadow: 0 20px 50px rgba(76, 130, 255, 0.2);">
            <h1 style="font-size: 3rem; margin-bottom: 1rem; font-weight: 800; color:  #3B82F6;">Impact in Action</h1>
            <p style="font-size: 1.25rem; opacity: 0.95; max-width: 700px; margin: 0 auto; color: white;">
                Join our community workshops, masterclasses, and networking events designed to help you grow your skills and accelerate your success
            </p>
        </div>
    </div>
</section>

<!-- Event Filters -->
<section style="padding: 2rem 0; background: white; border-bottom: 1px solid #e5e7eb;">
    <div class="container">
        <div class="event-filters" style="display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; align-items: center;">
            <span style="font-weight: 600; color: #6b7280;">Filter by:</span>
            <button class="filter-btn active" data-filter="all" style="padding: 0.5rem 1.5rem; border: 2px solid #4c82ff; background: #4c82ff; color: white; border-radius: 50px; cursor: pointer; transition: all 0.3s;">All Events</button>
            <button class="filter-btn" data-filter="workshop" style="padding: 0.5rem 1.5rem; border: 2px solid #e5e7eb; background: white; color: #1f2937; border-radius: 50px; cursor: pointer; transition: all 0.3s;">Workshops</button>
            <button class="filter-btn" data-filter="masterclass" style="padding: 0.5rem 1.5rem; border: 2px solid #e5e7eb; background: white; color: #1f2937; border-radius: 50px; cursor: pointer; transition: all 0.3s;">Masterclasses</button>
            <button class="filter-btn" data-filter="networking" style="padding: 0.5rem 1.5rem; border: 2px solid #e5e7eb; background: white; color: #1f2937; border-radius: 50px; cursor: pointer; transition: all 0.3s;">Networking</button>
            <button class="filter-btn" data-filter="free" style="padding: 0.5rem 1.5rem; border: 2px solid #e5e7eb; background: white; color: #1f2937; border-radius: 50px; cursor: pointer; transition: all 0.3s;">Free Events</button>
        </div>
    </div>
</section>

<!-- Featured Event -->
<section style="padding: 4rem 0; background: #f9fafb;">
    <div class="container">
        <div style="background: linear-gradient(135deg, #4c82ff 0%, #667eea 100%); border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgba(76, 130, 255, 0.2);">
            <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 0; align-items: center;">
                <div style="padding: 3rem;">
                    <div style="background: rgba(255,255,255,0.2); color: white; padding: 0.375rem 1rem; border-radius: 50px; display: inline-block; font-size: 0.75rem; font-weight: 600; margin-bottom: 1rem; text-transform: uppercase;">Featured Event</div>
                    <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: white; font-weight: 800;">Nareit REIT Week (Panel Ambassador)</h2>
                    <p style="font-size: 1.125rem; color: white; opacity: 0.95; margin-bottom: 2rem; line-height: 1.7;">
                        Sam Reed joins as an Ambassador to speak on the biggest conversations in real estate.
                    </p>
                    <div style="display: flex; flex-wrap: wrap; gap: 1.5rem; margin-bottom: 2rem; color: white;">
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span style="font-size: 1.25rem;">📅</span>
                            <div>
                                <div style="font-size: 0.875rem; opacity: 0.8;">Date</div>
                                <div style="font-weight: 600;">Jun 2-5, 2025</div>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span style="font-size: 1.25rem;">⏰</span>
                            <div>
                                <div style="font-size: 0.875rem; opacity: 0.8;">Time</div>
                                <div style="font-weight: 600;">TBD</div>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span style="font-size: 1.25rem;">💻</span>
                            <div>
                                <div style="font-size: 0.875rem; opacity: 0.8;">Location</div>
                                <div style="font-weight: 600;">Empify - Nareit REIT Week</div>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span style="font-size: 1.25rem;">💰</span>
                            <div>
                                <div style="font-size: 0.875rem; opacity: 0.8;">Price</div>
                                <div style="font-weight: 600;">Free</div>
                            </div>
                        </div>
                    </div>
                    <a href="#register-modal" class="register-event" data-event="nareit-reit-week-panel-ambassador" style="display: inline-block; background: white; color: #4c82ff; padding: 1rem 2.5rem; border-radius: 10px; font-weight: 700; text-decoration: none; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">Register Now (Free)</a>
                </div>
                <div style="background: url('/assets/images/events/copy.jpg') center/cover; min-height: 400px;"></div>
            </div>
        </div>
    </div>
</section>

<!-- Upcoming Events Grid -->
<section style="padding: 5rem 0;">
    <div class="container">
        <h2 style="text-align: center; font-size: 2rem; margin-bottom: 3rem; color: #1f2937;">All Upcoming Impacts</h2>
        
        <div class="events-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 2rem;">
            <div class="event-card" data-type="lecture free" style="background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s;">
                <div style="background: url('/assets/images/events/DSC_2163 (4).jpg') center/cover; height: 200px; position: relative;">
                    <div style="position: absolute; top: 1rem; left: 1rem; display: flex; gap: 0.5rem;">
                        <span style="background: #10b981; color: white; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">LECTURE</span>
                        <span style="background: rgba(255,255,255,0.95); color: #10b981; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700;">FREE</span>
                    </div>
                </div>
                <div style="padding: 2rem;">
                    <h3 style="font-size: 1.5rem; margin-bottom: 0.75rem; color: #1f2937;">Guest Lecturer - University of Botswana</h3>
                    <p style="color: #6b7280; line-height: 1.6; margin-bottom: 1.5rem; font-size: 0.938rem;">Lecture on entrepreneurship, innovation, and tackling youth unemployment.</p>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.5rem; font-size: 0.875rem; color: #6b7280;">
                        <div style="display: flex; align-items: center; gap: 0.5rem;"><span>📅</span><span>Apr 24, 2025</span></div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;"><span>⏰</span><span>TBD</span></div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;"><span>📍</span><span>University of Botswana</span></div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;"><span>💰</span><span style="font-weight: 600; color: #1f2937;">Free</span></div>
                    </div>
                    <button class="register-event" data-event="guest-lecturer-university-of-botswana" style="width: 100%; padding: 0.875rem; background: #4c82ff; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Register Now</button>
                </div>
            </div>
            <div class="event-card" data-type="workshop free" style="background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s;"><div style="background: url('/assets/images/events/6.JPG') center/cover; height: 200px; position: relative;"><div style="position: absolute; top: 1rem; left: 1rem; display: flex; gap: 0.5rem;"><span style="background: #10b981; color: white; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">WORKSHOP</span><span style="background: rgba(255,255,255,0.95); color: #10b981; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700;">FREE</span></div></div><div style="padding: 2rem;"><h3 style="font-size: 1.5rem; margin-bottom: 0.75rem; color: #1f2937;">BotsGotHustle Workshop Series (Botswana)</h3><p style="color: #6b7280; line-height: 1.6; margin-bottom: 1.5rem; font-size: 0.938rem;">Accelerator to equip entrepreneurs, creatives, and small business owners with skills, mentorship, and funding opportunities.</p><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.5rem; font-size: 0.875rem; color: #6b7280;"><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📅</span><span>Mar 26-28, 2025</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>⏰</span><span>TBD</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📍</span><span>Kanye, Botswana</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>💰</span><span style="font-weight: 600; color: #1f2937;">Free</span></div></div><button class="register-event" data-event="botsgothustle-workshop-series-botswana" style="width: 100%; padding: 0.875rem; background: #4c82ff; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Register Now</button></div></div>
            <div class="event-card" data-type="virtual free" style="background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s;"><div style="background: url('/assets/images/events/IMG-20250121-WA0058 (2).jpg') center/cover; height: 200px; position: relative;"><div style="position: absolute; top: 1rem; left: 1rem; display: flex; gap: 0.5rem;"><span style="background: #10b981; color: white; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">VIRTUAL</span><span style="background: rgba(255,255,255,0.95); color: #10b981; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700;">FREE</span></div></div><div style="padding: 2rem;"><h3 style="font-size: 1.5rem; margin-bottom: 0.75rem; color: #1f2937;">PhillyGotHustle (Online)</h3><p style="color: #6b7280; line-height: 1.6; margin-bottom: 1.5rem; font-size: 0.938rem;">Celebrating small business owners and hustlers in Philadelphia.</p><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.5rem; font-size: 0.875rem; color: #6b7280;"><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📅</span><span>Dec 2024</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>⏰</span><span>TBC</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📍</span><span>Online</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>💰</span><span style="font-weight: 600; color: #1f2937;">Free</span></div></div><button class="register-event" data-event="phillygothustle-online" style="width: 100%; padding: 0.875rem; background: #4c82ff; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Register Now</button></div></div>
            <div class="event-card" data-type="conference free" style="background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s;"><div style="background: url('/assets/images/7.png') center/cover; height: 200px; position: relative;"><div style="position: absolute; top: 1rem; left: 1rem; display: flex; gap: 0.5rem;"><span style="background: #10b981; color: white; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">CONFERENCE</span><span style="background: rgba(255,255,255,0.95); color: #10b981; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700;">FREE</span></div></div><div style="padding: 2rem;"><h3 style="font-size: 1.5rem; margin-bottom: 0.75rem; color: #1f2937;">2026 NCTE Annual Convention (Denver)</h3><p style="color: #6b7280; line-height: 1.6; margin-bottom: 1.5rem; font-size: 0.938rem;">Panel with author Vauhini Vara on teaching ELA in an AI-shaped era.</p><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.5rem; font-size: 0.875rem; color: #6b7280;"><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📅</span><span>Nov 20-23, 2025</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>⏰</span><span>TBC</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📍</span><span>Denver, CO</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>💰</span><span style="font-weight: 600; color: #1f2937;">Free</span></div></div><button class="register-event" data-event="2026-ncte-annual-convention-denver" style="width: 100%; padding: 0.875rem; background: #4c82ff; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Register Now</button></div></div>
            <div class="event-card" data-type="expo free" style="background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s;"><div style="background: url('/assets/images/events/HGP-178.jpg') center/cover; height: 200px; position: relative;"><div style="position: absolute; top: 1rem; left: 1rem; display: flex; gap: 0.5rem;"><span style="background: #10b981; color: white; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">EXPO</span><span style="background: rgba(255,255,255,0.95); color: #10b981; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700;">FREE</span></div></div><div style="padding: 2rem;"><h3 style="font-size: 1.5rem; margin-bottom: 0.75rem; color: #1f2937;">Brothers Code Expo - The Hidden Genius Project</h3><p style="color: #6b7280; line-height: 1.6; margin-bottom: 1.5rem; font-size: 0.938rem;">Tabling with students; tech, entrepreneurship, and leadership for Black male youth.</p><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.5rem; font-size: 0.875rem; color: #6b7280;"><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📅</span><span>Dec 13, 2025</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>⏰</span><span>TBC</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📍</span><span>New Foundations Charter, Philadelphia</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>💰</span><span style="font-weight: 600; color: #1f2937;">Free</span></div></div><button class="register-event" data-event="brothers-code-expo-the-hidden-genius-project" style="width: 100%; padding: 0.875rem; background: #4c82ff; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Register Now</button></div></div>
            <div class="event-card" data-type="presentation free" style="background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s;"><div style="background: url('/assets/images/events/5.jpg') center/cover; height: 200px; position: relative;"><div style="position: absolute; top: 1rem; left: 1rem; display: flex; gap: 0.5rem;"><span style="background: #10b981; color: white; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">PRESENTATION</span><span style="background: rgba(255,255,255,0.95); color: #10b981; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700;">FREE</span></div></div><div style="padding: 2rem;"><h3 style="font-size: 1.5rem; margin-bottom: 0.75rem; color: #1f2937;">Student-Led Ethnography Forum Presentation</h3><p style="color: #6b7280; line-height: 1.6; margin-bottom: 1.5rem; font-size: 0.938rem;">Co-presenting with students Emery Studstill, Raniyah Lawrence Ashford, Sayonna Davis, and Victoria Gaynor.</p><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.5rem; font-size: 0.875rem; color: #6b7280;"><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📅</span><span>Feb 7, 2026</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>⏰</span><span>TBC</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📍</span><span>TBC</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>💰</span><span style="font-weight: 600; color: #1f2937;">Free</span></div></div><button class="register-event" data-event="student-led-ethnography-forum-presentation" style="width: 100%; padding: 0.875rem; background: #4c82ff; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Register Now</button></div></div>
            <div class="event-card" data-type="summit free" style="background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s;"><div style="background: url('/assets/images/events/Sam Reed (1).png') center/cover; height: 200px; position: relative;"><div style="position: absolute; top: 1rem; left: 1rem; display: flex; gap: 0.5rem;"><span style="background: #10b981; color: white; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">SUMMIT</span><span style="background: rgba(255,255,255,0.95); color: #10b981; padding: 0.375rem 1rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700;">FREE</span></div></div><div style="padding: 2rem;"><h3 style="font-size: 1.5rem; margin-bottom: 0.75rem; color: #1f2937;">BlackPrint Summit</h3><p style="color: #6b7280; line-height: 1.6; margin-bottom: 1.5rem; font-size: 0.938rem;">Co-presenting with students Liam, Enova'e, and Sayonna.</p><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.5rem; font-size: 0.875rem; color: #6b7280;"><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📅</span><span>Saturday 2, 2026</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>⏰</span><span>TBC</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>📍</span><span>TBC</span></div><div style="display: flex; align-items: center; gap: 0.5rem;"><span>💰</span><span style="font-weight: 600; color: #1f2937;">Free</span></div></div><button class="register-event" data-event="blackprint-summit" style="width: 100%; padding: 0.875rem; background: #4c82ff; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Register Now</button></div></div>
            
        </div>
    </div>
</section>

<!-- Why Attend Section -->
<section style="padding: 5rem 0; background: #f9fafb;">
    <div class="container">
        <h2 style="text-align: center; font-size: 2.5rem; margin-bottom: 1rem;">Why Attend?</h2>
        <p style="text-align: center; font-size: 1.125rem; color: #6b7280; max-width: 700px; margin: 0 auto 3rem;">
            Our workshops and events are designed specifically for entrepreneurs who want to work smarter, not harder.
        </p>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem;">
            <div style="background: white; padding: 2rem; border-radius: 15px; text-align: center;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🎯</div>
                <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem; color: #1f2937;">Actionable Strategies</h3>
                <p style="color: #6b7280; line-height: 1.7;">Walk away with clear action steps and practical tools you can implement immediately.</p>
            </div>
            
            <div style="background: white; padding: 2rem; border-radius: 15px; text-align: center;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🤝</div>
                <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem; color: #1f2937;">Community Connection</h3>
                <p style="color: #6b7280; line-height: 1.7;">Network with like-minded entrepreneurs and build lasting relationships.</p>
            </div>
            
            <div style="background: white; padding: 2rem; border-radius: 15px; text-align: center;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">💡</div>
                <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem; color: #1f2937;">Expert Guidance</h3>
                <p style="color: #6b7280; line-height: 1.7;">Learn from experienced coaches and successful entrepreneurs who've been where you are.</p>
            </div>
            
            <div style="background: white; padding: 2rem; border-radius: 15px; text-align: center;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">📚</div>
                <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem; color: #1f2937;">Resources & Materials</h3>
                <p style="color: #6b7280; line-height: 1.7;">Get workbooks, templates, and resources to support your learning journey.</p>
            </div>
        </div>
    </div>
</section>

<!-- Supabase-managed impacts -->
<section style="padding: 4rem 0; background: #ffffff;">
    <div class="container">
        <h2 style="text-align: center; font-size: 2rem; margin-bottom: 2rem; color: #1f2937;">Latest Impacts (Admin Managed)</h2>
        <div id="supabase-impacts-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1rem;"></div>
    </div>
</section>

<!-- Registration Modal -->
<div id="register-modal" style="display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); z-index: 9999; align-items: center; justify-content: center;">
    <div style="background: white; padding: 3rem; border-radius: 15px; max-width: 500px; width: 90%; position: relative;">
        <button id="close-register-modal" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #6b7280;">✕</button>
        
        <h3 style="font-size: 1.75rem; margin-bottom: 1rem; text-align: center; color: #1f2937;">Register for Event</h3>
        <p style="text-align: center; color: #6b7280; margin-bottom: 2rem;">Secure your spot now - limited seats available!</p>
        
        <form id="event-registration-form">
            <input type="hidden" name="event_id" id="event-id">
            <div style="margin-bottom: 1rem;">
                <input type="text" name="name" placeholder="Your Name" required style="width: 100%; padding: 0.875rem; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 1rem;">
            </div>
            <div style="margin-bottom: 1rem;">
                <input type="email" name="email" placeholder="Your Email" required style="width: 100%; padding: 0.875rem; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 1rem;">
            </div>
            <div style="margin-bottom: 1rem;">
                <input type="tel" name="phone" placeholder="Phone Number" style="width: 100%; padding: 0.875rem; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 1rem;">
            </div>
            <div style="margin-bottom: 1.5rem;">
                <textarea name="questions" placeholder="Any questions or special requests? (Optional)" rows="3" style="width: 100%; padding: 0.875rem; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 1rem; resize: vertical;"></textarea>
            </div>
            <button type="submit" style="width: 100%; padding: 1rem; background: #4c82ff; color: white; border: none; border-radius: 8px; font-size: 1.125rem; font-weight: 600; cursor: pointer;">Complete Registration</button>
        </form>
    </div>
</div>

<script>
jQuery(document).ready(function($) {
    // Filter functionality
    $('.filter-btn').on('click', function() {
        $('.filter-btn').removeClass('active').css({'background': 'white', 'color': '#1f2937', 'border-color': '#e5e7eb'});
        $(this).addClass('active').css({'background': '#4c82ff', 'color': 'white', 'border-color': '#4c82ff'});
        
        const filter = $(this).data('filter');
        
        if (filter === 'all') {
            $('.event-card').show();
        } else {
            $('.event-card').hide();
            $(`.event-card[data-type*="${filter}"]`).show();
        }
    });
    
    // Event card hover effect
    $('.event-card').hover(
        function() {
            $(this).css({'transform': 'translateY(-8px)', 'box-shadow': '0 12px 30px rgba(0,0,0,0.15)'});
        },
        function() {
            $(this).css({'transform': 'translateY(0)', 'box-shadow': '0 4px 20px rgba(0,0,0,0.08)'});
        }
    );
    
    // Registration modal
    $('.register-event').on('click', function(e) {
        e.preventDefault();
        const eventId = $(this).data('event');
        $('#event-id').val(eventId);
        $('#register-modal').css('display', 'flex');

        if (window.sriiiTrackEvent) {
            window.sriiiTrackEvent('event_registration_start', {
                event_id: eventId,
                placement: 'events_page'
            });
        }
    });
    
    $('#close-register-modal').on('click', function() {
        $('#register-modal').hide();
    });
    
    // Close modal on outside click
    $('#register-modal').on('click', function(e) {
        if (e.target === this) {
            $(this).hide();
        }
    });
    
    // Event registration form submission
    $('#event-registration-form').on('submit', function(e) {
        e.preventDefault();
        
        const $form = $(this);
        const $btn = $form.find('button[type="submit"]');
        const btnText = $btn.text();
        $btn.prop('disabled', true).text('Registering...');
        
        const formData = {
            name: $form.find('[name="name"]').val(),
            email: $form.find('[name="email"]').val(),
            phone: $form.find('[name="phone"]').val(),
            questions: $form.find('[name="questions"]').val(),
            event_id: $form.find('#event-id').val(),
            nonce: sriiiAjax.nonce,
            action: 'sriii_handle_event_registration'
        };
        
        console.log('Submitting event registration:', formData);
        
        $.ajax({
            url: sriiiAjax.ajaxurl || sriiiAjax.ajax_url,
            type: 'POST',
            data: formData,
            success: function(response) {
                console.log('Registration response:', response);
                if (response.success) {
                    if (window.sriiiTrackEvent) {
                        window.sriiiTrackEvent('event_registration_complete', {
                            event_id: formData.event_id,
                            placement: 'events_page'
                        });
                    }
                    $('#register-modal').hide();
                    alert('✅ Registration successful! Check your email for event details.');
                    $form[0].reset();
                } else {
                    const errorMsg = response.data && response.data.message ? response.data.message : 'Registration failed. Please try again.';
                    alert('⚠️ ' + errorMsg);
                    $btn.prop('disabled', false).text(btnText);
                }
            },
            error: function(xhr, status, error) {
                console.error('AJAX error:', status, error, xhr);
                alert('⚠️ Connection error. Please check your internet and try again.');
                $btn.prop('disabled', false).text(btnText);
            }
        });
    });

    // Supabase-backed impacts
    fetch('/api/content/impacts')
      .then(function(r){ return r.json(); })
      .then(function(data){
        if (!data || !data.ok || !Array.isArray(data.items) || !data.items.length) return;
        var grid = document.getElementById('supabase-impacts-grid');
        if (!grid) return;
        data.items.slice(0, 12).forEach(function(item){
          var card = document.createElement('article');
          card.style.border = '1px solid #e5e7eb';
          card.style.borderRadius = '12px';
          card.style.padding = '1rem';
          card.style.background = '#fff';
          card.style.display = 'flex';
          card.style.flexDirection = 'column';
          card.style.gap = '0.65rem';
          var imgHtml = '';
          if (item.image_url) {
            imgHtml = '<div style="border-radius:10px;overflow:hidden;max-height:180px;"><img src="' + item.image_url + '" alt="" style="width:100%;height:auto;display:block;object-fit:cover;" loading="lazy" /></div>';
          }
          card.innerHTML = imgHtml
            + '<h3 style="font-size:1.15rem; font-weight:700; margin:0;">' + (item.title || 'Impact') + '</h3>'
            + '<p style="color:#6b7280; margin:0; flex:1; line-height:1.5;">' + (item.description || '') + '</p>'
            + '<p style="font-size:0.9rem; color:#6b7280; margin:0;">' + (item.date_label || '') + (item.location ? ' · ' + item.location : '') + '</p>'
            + (item.register_url ? '<a href="' + item.register_url + '" target="_blank" rel="noopener" style="color:#2563eb; font-weight:700; text-decoration:none;">Register →</a>' : '');
          grid.appendChild(card);
        });
      }).catch(function(){});
});
</script>

<?php get_footer(); ?>
