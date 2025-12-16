/**
 * ScrollTrigger Monitor - Core Module
 * Handles tab switching, collapse/expand, and localStorage management
 */

(function() {
    'use strict';
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMonitor);
    } else {
        initMonitor();
    }
    
    function initMonitor() {
        const monitorInterface = document.getElementById('stm-monitor-interface');
        if (!monitorInterface) return;
        
        const toggleBtn = document.getElementById('stm-toggle');
        const tabs = document.querySelectorAll('.stm-tab');
        const panels = document.querySelectorAll('.stm-panel');
        
        // Load collapsed state from localStorage
        const isCollapsed = localStorage.getItem('stm-collapsed') === 'true';
        if (isCollapsed) {
            monitorInterface.classList.add('collapsed');
            toggleBtn.querySelector('.stm-toggle-icon').textContent = '+';
        }
        
        // Toggle collapse/expand
        toggleBtn.addEventListener('click', function() {
            const isCurrentlyCollapsed = monitorInterface.classList.toggle('collapsed');
            localStorage.setItem('stm-collapsed', isCurrentlyCollapsed);
            toggleBtn.querySelector('.stm-toggle-icon').textContent = isCurrentlyCollapsed ? '+' : '−';
        });
        
        // Tab switching
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const targetTab = this.getAttribute('data-tab');
                
                // Update active tab
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Update active panel
                panels.forEach(panel => {
                    if (panel.id === `stm-panel-${targetTab}`) {
                        panel.classList.add('active');
                    } else {
                        panel.classList.remove('active');
                    }
                });
                
                // Save active tab to localStorage
                localStorage.setItem('stm-active-tab', targetTab);
                
                // Trigger custom event for tab switch
                window.dispatchEvent(new CustomEvent('stmTabSwitch', { detail: { tab: targetTab } }));
            });
        });
        
        // Load active tab from localStorage
        const activeTab = localStorage.getItem('stm-active-tab');
        if (activeTab) {
            const tabButton = document.querySelector(`.stm-tab[data-tab="${activeTab}"]`);
            if (tabButton) {
                tabButton.click();
            }
        }
    }
    
    // Export global object for other modules
    window.STM = window.STM || {};
    window.STM.core = {
        getStorage: function(key, defaultValue = null) {
            try {
                const value = localStorage.getItem('stm-' + key);
                return value ? JSON.parse(value) : defaultValue;
            } catch (e) {
                console.error('STM: Error reading from localStorage', e);
                return defaultValue;
            }
        },
        
        setStorage: function(key, value) {
            try {
                localStorage.setItem('stm-' + key, JSON.stringify(value));
                return true;
            } catch (e) {
                console.error('STM: Error writing to localStorage', e);
                return false;
            }
        },
        
        removeStorage: function(key) {
            try {
                localStorage.removeItem('stm-' + key);
                return true;
            } catch (e) {
                console.error('STM: Error removing from localStorage', e);
                return false;
            }
        }
    };
})();
