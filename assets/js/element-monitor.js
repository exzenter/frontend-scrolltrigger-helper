/**
 * ScrollTrigger Monitor - Element Monitor Module
 * Detects and displays elements at viewport top using ScrollTrigger
 */

(function () {
    'use strict';

    // Wait for DOM and ScrollTrigger to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initElementMonitor);
    } else {
        initElementMonitor();
    }

    function initElementMonitor() {
        // Check if ScrollTrigger is available
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
            console.warn('STM: ScrollTrigger not found. Element Monitor disabled.');
            return;
        }

        const consoleEl = document.getElementById('stm-monitor-console');
        const clearBtn = document.getElementById('stm-clear-monitor');

        if (!consoleEl) return;

        const detectedElements = new Map();
        const maxEntries = 50; // Limit console entries

        // Clear button
        if (clearBtn) {
            clearBtn.addEventListener('click', function () {
                consoleEl.innerHTML = '<div class="stm-console-empty">Scroll to detect elements...</div>';
                detectedElements.clear();
            });
        }

        // Find all elements on the page (excluding the monitor interface itself)
        const allElements = document.querySelectorAll('body *:not(#stm-monitor-interface):not(#stm-monitor-interface *)');

        allElements.forEach((element, index) => {
            // Skip if element is not visible or has no dimensions
            if (element.offsetParent === null || element.offsetHeight === 0) {
                return;
            }

            // Create a unique selector for this element
            const selector = getElementSelector(element);

            // Create ScrollTrigger to detect when element hits top
            ScrollTrigger.create({
                trigger: element,
                start: 'top top',
                end: 'bottom top',
                onEnter: () => logElement(selector, 'enter'),
                onLeave: () => logElement(selector, 'leave'),
                onEnterBack: () => logElement(selector, 'enter-back'),
                onLeaveBack: () => logElement(selector, 'leave-back'),
                // markers: true, // Uncomment for debugging
            });
        });

        function logElement(selector, action) {
            const now = new Date();
            const timestamp = now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

            // Remove empty message if present
            const emptyMsg = consoleEl.querySelector('.stm-console-empty');
            if (emptyMsg) {
                emptyMsg.remove();
            }

            // Create console entry
            const entry = document.createElement('div');
            entry.className = 'stm-console-entry';

            let actionText = '';
            switch (action) {
                case 'enter':
                    actionText = '⬇️ Scrolled to top';
                    break;
                case 'leave':
                    actionText = '⬆️ Left viewport (scrolling down)';
                    break;
                case 'enter-back':
                    actionText = '⬆️ Re-entered from bottom';
                    break;
                case 'leave-back':
                    actionText = '⬇️ Left viewport (scrolling up)';
                    break;
            }

            entry.innerHTML = `
                <span class="stm-entry-time">${timestamp}</span>
                <span class="stm-entry-selector">${escapeHtml(selector)}</span>
                <span class="stm-entry-action">${actionText}</span>
            `;

            // Add to console (newest first)
            consoleEl.insertBefore(entry, consoleEl.firstChild);

            // Limit number of entries
            const entries = consoleEl.querySelectorAll('.stm-console-entry');
            if (entries.length > maxEntries) {
                entries[entries.length - 1].remove();
            }

            // Store in map for potential use by rules
            detectedElements.set(selector, {
                timestamp: now,
                action: action
            });

            // Dispatch custom event for rules module
            window.dispatchEvent(new CustomEvent('stmElementDetected', {
                detail: {
                    selector: selector,
                    action: action,
                    timestamp: now
                }
            }));
        }

        function getElementSelector(element) {
            // Try to get a useful selector
            if (element.id) {
                return '#' + element.id;
            }

            if (element.className && typeof element.className === 'string') {
                const classes = element.className.trim().split(/\s+/)
                    .filter(c => !c.startsWith('stm-')) // Exclude our own classes
                    .slice(0, 2) // Max 2 classes
                    .join('.');
                if (classes) {
                    return element.tagName.toLowerCase() + '.' + classes;
                }
            }

            // Fallback: tag name with nth-of-type
            const parent = element.parentElement;
            if (parent) {
                const siblings = Array.from(parent.children).filter(el => el.tagName === element.tagName);
                if (siblings.length > 1) {
                    const index = siblings.indexOf(element) + 1;
                    return `${element.tagName.toLowerCase()}:nth-of-type(${index})`;
                }
            }

            return element.tagName.toLowerCase();
        }

        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        console.log('STM: Element Monitor initialized with', allElements.length, 'elements');
    }

    // Export for other modules
    window.STM = window.STM || {};
    window.STM.monitor = {
        initialized: true
    };
})();
