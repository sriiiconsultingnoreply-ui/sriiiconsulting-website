<?php
/**
 * Template Name: Blog
 * 
 * Blog listing page with articles and resources
 * 
 * HOW TO ADD POSTS:
 * 1. In WordPress Admin → Posts → Add New
 * 2. Fill in Title, Content, Featured Image
 * 3. Set Category (optional)
 * 4. Publish
 * 5. Posts will automatically appear on this blog page
 * 
 * @package SRIII_Consulting
 */

get_header();
?>

<!-- Page Header -->
<section class="page-header" style="background: linear-gradient(180deg, #f7f8fb 0%, #eef1f6 100%); padding: 4rem 0;">
    <div class="container" style="text-align: center;">
        <h1 style="
            font-size: 3rem;
            margin-bottom: 1rem;
            font-weight: 800;
            color: #1f2937;
        ">
            Our Blog
        </h1>

        <p style="
            font-size: 1.25rem;
            max-width: 700px;
            margin: 0 auto;
            color: #4b5563;
        ">
            Insights, tips, and stories to help you grow your business smarter.
        </p>
    </div>
</section>

<!-- Blog Posts Grid -->
<section style="padding: 5rem 0; background: #ffffff;">
    <div class="container">
        <?php
        // Query blog posts
        $blog_query = new WP_Query(array(
            'post_type' => 'post',
            'posts_per_page' => 12,
            'orderby' => 'date',
            'order' => 'DESC'
        ));

        if ($blog_query->have_posts()) :
        ?>
        <div class="blog-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2.5rem;">
            <?php while ($blog_query->have_posts()) : $blog_query->the_post(); ?>
            <article class="blog-card" style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.2s ease, box-shadow 0.2s ease;">
                <?php if (has_post_thumbnail()) : ?>
                <div class="blog-card__image" style="position: relative; padding-top: 56%; background: #f5f7fb; overflow: hidden;">
                    <a href="<?php the_permalink(); ?>" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;">
                        <?php the_post_thumbnail('large', array('style' => 'position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover;')); ?>
                    </a>
                </div>
                <?php endif; ?>

                <div class="blog-card__body" style="padding: 1.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.75rem; font-size: 0.875rem; color: #6b7280; margin-bottom: 0.75rem;">
                        <?php
                        $categories = get_the_category();
                        if (!empty($categories)) :
                        ?>
                        <span style="display: inline-block; padding: 0.35rem 0.85rem; background: #eef2ff; color: #0052CC; border-radius: 999px; font-size: 0.813rem; font-weight: 700;">
                            <?php echo esc_html($categories[0]->name); ?>
                        </span>
                        <?php endif; ?>
                        <span><?php echo get_the_date(); ?></span>
                    </div>

                    <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem; line-height: 1.35;">
                        <a href="<?php the_permalink(); ?>" style="color: #1f2937; text-decoration: none;">
                            <?php the_title(); ?>
                        </a>
                    </h3>

                    <p style="color: #4b5563; line-height: 1.6; margin-bottom: 1rem;">
                        <?php echo wp_trim_words(get_the_excerpt(), 20); ?>
                    </p>

                    <a href="<?php the_permalink(); ?>" style="display: inline-flex; align-items: center; gap: 0.4rem; font-weight: 700; color: #0f67ff; text-decoration: none;">
                        Read More <span aria-hidden="true">→</span>
                    </a>
                </div>
            </article>
            <?php endwhile; ?>
        </div>

        <!-- Pagination -->
        <div style="margin-top: 4rem; text-align: center;">
            <?php
            echo paginate_links(array(
                'total' => $blog_query->max_num_pages,
                'prev_text' => '← Previous',
                'next_text' => 'Next →',
                'type' => 'list',
            ));
            ?>
        </div>
        </div>

        <?php
        wp_reset_postdata();
        else :
        ?>
        <div style="text-align: center; padding: 4rem 0;">
            <h2 style="font-size: 2rem; margin-bottom: 1rem; color: #4b5563;">No posts yet</h2>
            <p style="color: #6b7280;">Check back soon for exciting content!</p>
        </div>
        <?php endif; ?>
    </div>
</section>

<!-- Newsletter CTA -->
<section style="padding: 5rem 0; background: linear-gradient(135deg,  #3B82F6 0%,  #3B82F6 100%); color: white; text-align: center;">
    <div class="container">
        <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: white;">Never Miss a Post</h2>
        <p style="font-size: 1.25rem; margin-bottom: 2.5rem; opacity: 0.95; max-width: 600px; margin-left: auto; margin-right: auto;">
            Subscribe to get the latest articles, tips, and resources delivered to your inbox
        </p>
        
        <form class="newsletter-subscribe" style="max-width: 500px; margin: 0 auto; display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <input type="email" name="email" placeholder="Your email address" required style="flex: 1; min-width: 250px; padding: 1rem 1.5rem; border: none; border-radius: 50px; font-size: 1rem;">
            <button type="submit" style="padding: 1rem 2rem; border-radius: 50px; white-space: nowrap; background: white; color: #0052CC; border: none; font-weight: 700; cursor: pointer;">Subscribe</button>
        </form>
    </div>
</section>

<style>
.blog-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
}

.blog-card h3 a:hover {
    color: #0052CC;
}

.blog-card__body a:hover span {
    transform: translateX(4px);
    display: inline-block;
}

/* Pagination Styling */
.page-numbers {
    list-style: none;
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
}

.page-numbers li {
    margin: 0;
}

.page-numbers a,
.page-numbers span.page-numbers {
    display: inline-block;
    padding: 0.75rem 1rem;
    border-radius: 8px;
    text-decoration: none;
    font-weight: 600;
    color: #0052CC;
    border: 1px solid #e5e7eb;
    transition: all 0.2s ease;
}

.page-numbers a:hover {
    background: #eef2ff;
    border-color: #0052CC;
    color: #0052CC;
}

.page-numbers span.current {
    background: #0052CC;
    color: white;
    border-color: #0052CC;
}

@media (max-width: 768px) {
    .blog-grid {
        grid-template-columns: 1fr !important;
    }
    
    .page-header h1 {
        font-size: 2rem !important;
    }
    
    .newsletter-subscribe {
        flex-direction: column;
    }
    
    .newsletter-subscribe input,
    .newsletter-subscribe button {
        width: 100%;
    }
}
</style>

<script>
jQuery(document).ready(function($) {
    // Newsletter subscription
    $('.newsletter-subscribe').on('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            email: $(this).find('[name="email"]').val(),
            nonce: sriiiAjax.nonce,
            action: 'sriii_handle_newsletter'
        };
        
        $.ajax({
            url: sriiiAjax.ajaxurl,
            type: 'POST',
            data: formData,
            success: function(response) {
                if (response.success) {
                    alert(response.data && response.data.message ? response.data.message : 'Thank you for subscribing!');
                    $('[name="email"]').val('');
                } else {
                    alert(response.data && response.data.message ? response.data.message : 'Something went wrong. Please try again.');
                }
            }
        });
    });
});
</script>

<?php get_footer(); ?>
