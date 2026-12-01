<?php
/**
 * Single Post Template
 * 
 * Displays individual blog post with full content
 * 
 * @package SRIII_Consulting
 */

get_header();
?>

<main id="main-content" class="site-main">

    <!-- Breadcrumb -->
    <section style="padding: 1.5rem 0; background: #f9fafb; border-bottom: 1px solid #e5e7eb;">
        <div class="container" style="max-width: 1000px;">
            <a href="<?php echo esc_url(home_url('/blog')); ?>" style="color: #4c82ff; text-decoration: none;">← Back to Blog</a>
        </div>
    </section>

    <!-- Article Content -->
    <article style="padding: 4rem 0; background: white;">
        <div class="container" style="max-width: 800px;">
            
            <!-- Header -->
            <div style="margin-bottom: 3rem;">
                <h1 style="
                    font-size: 2.5rem;
                    font-weight: 800;
                    color: #111827;
                    margin-bottom: 1.5rem;
                    line-height: 1.3;
                ">
                    <?php the_title(); ?>
                </h1>

                <!-- Meta Info -->
                <div style="
                    display: flex;
                    gap: 1.5rem;
                    padding-bottom: 1.5rem;
                    border-bottom: 1px solid #e5e7eb;
                    flex-wrap: wrap;
                    color: #6b7280;
                    font-size: 0.95rem;
                ">
                    <span>
                        <strong>By</strong> <a href="<?php echo get_author_posts_url(get_the_author_meta('ID')); ?>" style="color: #4c82ff; text-decoration: none;"><?php the_author(); ?></a>
                    </span>
                    <span>•</span>
                    <span>
                        <strong>Published</strong> <?php echo get_the_date('F d, Y'); ?>
                    </span>
                    <span>•</span>
                    <span>
                        <strong>Reading Time</strong> <?php 
                        $content = get_the_content();
                        $word_count = str_word_count(strip_tags($content));
                        $reading_time = ceil($word_count / 200);
                        echo $reading_time . ' min';
                        ?>
                    </span>
                </div>
            </div>

            <!-- Featured Image -->
            <?php if (has_post_thumbnail()) : ?>
                <div style="margin-bottom: 2rem; border-radius: 12px; overflow: hidden;">
                    <?php the_post_thumbnail('full', array('style' => 'width: 100%; height: auto; display: block;')); ?>
                </div>
            <?php endif; ?>

            <!-- Article Content -->
            <div class="post-content" style="
                line-height: 1.8;
                font-size: 1.1rem;
                color: #374151;
            ">
                <?php the_content(); ?>
            </div>

            <!-- Categories & Tags -->
            <div style="
                margin-top: 3rem;
                padding-top: 2rem;
                border-top: 1px solid #e5e7eb;
            ">
                <?php if (has_category()) : ?>
                    <div style="margin-bottom: 1rem;">
                        <strong style="color: #111827;">Categories:</strong>
                        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 0.5rem;">
                            <?php
                            $categories = get_the_category();
                            foreach ($categories as $cat) :
                            ?>
                                <a href="<?php echo get_category_link($cat->term_id); ?>" style="
                                    display: inline-block;
                                    background: #e6f0ff;
                                    color: #4c82ff;
                                    padding: 0.5rem 1rem;
                                    border-radius: 20px;
                                    text-decoration: none;
                                    font-size: 0.9rem;
                                    font-weight: 600;
                                ">
                                    <?php echo $cat->name; ?>
                                </a>
                            <?php endforeach; ?>
                        </div>
                    </div>
                <?php endif; ?>

                <?php if (has_tag()) : ?>
                    <div>
                        <strong style="color: #111827;">Tags:</strong>
                        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 0.5rem;">
                            <?php
                            $tags = get_the_tags();
                            foreach ($tags as $tag) :
                            ?>
                                <a href="<?php echo get_tag_link($tag->term_id); ?>" style="
                                    display: inline-block;
                                    background: #f0f0f0;
                                    color: #111827;
                                    padding: 0.5rem 1rem;
                                    border-radius: 20px;
                                    text-decoration: none;
                                    font-size: 0.9rem;
                                    font-weight: 600;
                                ">
                                    #<?php echo $tag->name; ?>
                                </a>
                            <?php endforeach; ?>
                        </div>
                    </div>
                <?php endif; ?>
            </div>

        </div>
    </article>

    <!-- Author Bio -->
    <section style="padding: 3rem 0; background: #f9fafb; border-top: 1px solid #e5e7eb;">
        <div class="container" style="max-width: 800px;">
            <div style="
                background: white;
                padding: 2rem;
                border-radius: 12px;
                display: flex;
                gap: 1.5rem;
                align-items: flex-start;
            ">
                <div style="flex-shrink: 0;">
                    <?php echo get_avatar(get_the_author_meta('ID'), 80, '', '', array('style' => 'border-radius: 50%; width: 80px; height: 80px;')); ?>
                </div>
                <div>
                    <h4 style="
                        font-size: 1.1rem;
                        font-weight: 800;
                        color: #111827;
                        margin-bottom: 0.5rem;
                    ">
                        <?php the_author(); ?>
                    </h4>
                    <p style="color: #6b7280; margin: 0;">
                        <?php echo get_the_author_meta('description') ?: 'Author at SRIII Consulting'; ?>
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Related Posts -->
    <?php
    $current_post_id = get_the_ID();
    $categories = get_the_category();
    $category_ids = wp_list_pluck($categories, 'term_id');

    $related_posts = new WP_Query(array(
        'post_type' => 'post',
        'posts_per_page' => 3,
        'post__not_in' => array($current_post_id),
        'category__in' => $category_ids,
        'orderby' => 'date',
        'order' => 'DESC'
    ));

    if ($related_posts->have_posts()) :
    ?>
        <section style="padding: 4rem 0; background: white; border-top: 1px solid #e5e7eb;">
            <div class="container" style="max-width: 1000px;">
                <h3 style="
                    font-size: 1.8rem;
                    font-weight: 800;
                    color: #111827;
                    margin-bottom: 2rem;
                    text-align: center;
                ">
                    More Articles
                </h3>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem;">
                    <?php while ($related_posts->have_posts()) : $related_posts->the_post(); ?>
                        <article style="
                            background: white;
                            border: 1px solid #e5e7eb;
                            border-radius: 12px;
                            overflow: hidden;
                        ">
                            <?php if (has_post_thumbnail()) : ?>
                                <div style="height: 150px; overflow: hidden; background: #f0f0f0;">
                                    <?php the_post_thumbnail('medium', array('style' => 'width: 100%; height: 100%; object-fit: cover;')); ?>
                                </div>
                            <?php endif; ?>
                            <div style="padding: 1.5rem;">
                                <h4 style="
                                    font-size: 1rem;
                                    font-weight: 700;
                                    color: #111827;
                                    margin-bottom: 0.5rem;
                                ">
                                    <a href="<?php the_permalink(); ?>" style="color: #111827; text-decoration: none;">
                                        <?php the_title(); ?>
                                    </a>
                                </h4>
                                <p style="color: #6b7280; font-size: 0.9rem; margin-bottom: 1rem;">
                                    <?php echo get_the_date('M d, Y'); ?>
                                </p>
                                <a href="<?php the_permalink(); ?>" style="
                                    color: #4c82ff;
                                    font-weight: 700;
                                    text-decoration: none;
                                ">
                                    Read More →
                                </a>
                            </div>
                        </article>
                    <?php endwhile; ?>
                </div>
            </div>
        </section>
    <?php
    wp_reset_postdata();
    endif;
    ?>

</main>

<?php
get_footer();
