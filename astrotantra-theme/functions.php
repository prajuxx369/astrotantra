<?php
/**
 * Astrotantra Theme functions and definitions
 */

function astrotantra_enqueue_scripts()
{
    // 1. Enqueue React generated CSS from vite dist folder inside theme
    $css_files = glob(get_template_directory() . '/dist/assets/*.css');
    if (!empty($css_files)) {
        $css_file = basename($css_files[0]);
        wp_enqueue_style('astrotantra-react-style', get_template_directory_uri() . '/dist/assets/' . $css_file, array(), null);
    }

    // 2. Enqueue React generated JS from vite dist folder inside theme
    $js_files = glob(get_template_directory() . '/dist/assets/*.js');
    if (!empty($js_files)) {
        $js_file = basename($js_files[0]);
        wp_enqueue_script('astrotantra-react-script', get_template_directory_uri() . '/dist/assets/' . $js_file, array(), null, true);
    }
}
add_action('wp_enqueue_scripts', 'astrotantra_enqueue_scripts');

// 3. Inform WordPress this script needs type="module" to load the chunked JS outputs from Vite
function astrotantra_script_type_module($tag, $handle, $src)
{
    if ('astrotantra-react-script' !== $handle) {
        return $tag;
    }
    return '<script type="module" src="' . esc_url($src) . '"></script>';
}
add_filter('script_loader_tag', 'astrotantra_script_type_module', 10, 3);

// 4. Basic theme setup
function astrotantra_setup()
{
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
}
add_action('after_setup_theme', 'astrotantra_setup');
