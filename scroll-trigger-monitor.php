<?php
/**
 * Plugin Name: ScrollTrigger Monitor
 * Plugin URI: https://example.com/scroll-trigger-monitor
 * Description: Modern floating interface to monitor ScrollTrigger elements, create scroll-based event rules, and export standalone code.
 * Version: 1.0.0
 * Author: Your Name
 * Author URI: https://example.com
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: scroll-trigger-monitor
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('STM_VERSION', '1.0.0');
define('STM_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('STM_PLUGIN_URL', plugin_dir_url(__FILE__));

/**
 * Enqueue frontend assets
 */
function stm_enqueue_assets() {
    // Only load on frontend
    if (is_admin()) {
        return;
    }
    
    // CSS
    wp_enqueue_style(
        'stm-interface',
        STM_PLUGIN_URL . 'assets/css/monitor-interface.css',
        array(),
        STM_VERSION
    );
    
    // JavaScript - Core
    wp_enqueue_script(
        'stm-core',
        STM_PLUGIN_URL . 'assets/js/monitor-core.js',
        array(),
        STM_VERSION,
        true
    );
    
    // JavaScript - Element Monitor
    wp_enqueue_script(
        'stm-element-monitor',
        STM_PLUGIN_URL . 'assets/js/element-monitor.js',
        array('stm-core'),
        STM_VERSION,
        true
    );
    
    // JavaScript - Rules Editor
    wp_enqueue_script(
        'stm-rules-editor',
        STM_PLUGIN_URL . 'assets/js/rules-editor.js',
        array('stm-core'),
        STM_VERSION,
        true
    );
    
    // JavaScript - Code Export
    wp_enqueue_script(
        'stm-code-export',
        STM_PLUGIN_URL . 'assets/js/code-export.js',
        array('stm-core'),
        STM_VERSION,
        true
    );
}
add_action('wp_enqueue_scripts', 'stm_enqueue_assets');

/**
 * Inject monitor interface template
 */
function stm_inject_interface() {
    // Only load on frontend
    if (is_admin()) {
        return;
    }
    
    include STM_PLUGIN_DIR . 'templates/monitor-interface.php';
}
add_action('wp_footer', 'stm_inject_interface');
