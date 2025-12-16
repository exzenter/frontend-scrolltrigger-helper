/**
 * ScrollTrigger Monitor - Code Export Module
 * Generate standalone JavaScript code from rules
 */

(function () {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCodeExport);
    } else {
        initCodeExport();
    }

    function initCodeExport() {
        const codeContent = document.getElementById('stm-code-content');
        const copyBtn = document.getElementById('stm-copy-code');

        if (!codeContent) return;

        // Initial code generation
        updateExportCode();

        // Update when rules change
        window.addEventListener('stmRulesUpdated', updateExportCode);

        // Copy to clipboard
        if (copyBtn) {
            copyBtn.addEventListener('click', function () {
                const code = codeContent.textContent;

                if (navigator.clipboard) {
                    navigator.clipboard.writeText(code).then(() => {
                        showCopyFeedback(copyBtn);
                    }).catch(err => {
                        console.error('STM: Failed to copy code:', err);
                        fallbackCopy(code, copyBtn);
                    });
                } else {
                    fallbackCopy(code, copyBtn);
                }
            });
        }

        function updateExportCode() {
            const rules = window.STM.core.getStorage('rules', []);

            if (rules.length === 0) {
                codeContent.textContent = '// No rules defined yet...';
                return;
            }

            const code = generateStandaloneCode(rules);
            codeContent.textContent = code;
        }

        function generateStandaloneCode(rules) {
            const timestamp = new Date().toISOString();

            let code = `/**
 * ScrollTrigger Event Rules - Standalone Code
 * Generated: ${timestamp}
 * 
 * IMPORTANT: This code requires GSAP and ScrollTrigger to be loaded.
 * Make sure ScrollTrigger is available before running this code.
 */

(function() {
    'use strict';
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollRules);
    } else {
        initScrollRules();
    }
    
    function initScrollRules() {
        // Check if ScrollTrigger is available
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
            console.error('ScrollTrigger is not loaded. Please include GSAP and ScrollTrigger libraries.');
            return;
        }
        
        console.log('Initializing ${rules.length} scroll rule(s)...');
        
`;

            // Generate code for each rule
            rules.forEach((rule, index) => {
                code += `        // Rule ${index + 1}: ${rule.selector} - ${getTriggerLabel(rule.trigger)}
        (function() {
            const elements = document.querySelectorAll('${escapeSelector(rule.selector)}');
            
            if (elements.length === 0) {
                console.warn('No elements found for selector: ${escapeSelector(rule.selector)}');
                return;
            }
            
            elements.forEach((element) => {
                ScrollTrigger.create({
                    trigger: element,
`;

                // Add trigger-specific configuration
                switch (rule.trigger) {
                    case 'top':
                        code += `                    start: 'top top',
                    onEnter: function() {
                        ${indentCode(rule.code, 6)}
                    },
`;
                        break;
                    case 'enter':
                        code += `                    start: 'top bottom',
                    onEnter: function() {
                        ${indentCode(rule.code, 6)}
                    },
`;
                        break;
                    case 'leave':
                        code += `                    start: 'bottom top',
                    onLeave: function() {
                        ${indentCode(rule.code, 6)}
                    },
`;
                        break;
                }

                code += `                });
            });
            
            console.log('Rule ${index + 1} initialized for "${escapeSelector(rule.selector)}" (' + elements.length + ' element(s))');
        })();
        
`;
            });

            code += `        console.log('All scroll rules initialized successfully!');
    }
})();
`;

            return code;
        }

        function getTriggerLabel(trigger) {
            const labels = {
                'top': 'Top of viewport',
                'enter': 'Enter viewport',
                'leave': 'Leave viewport'
            };
            return labels[trigger] || trigger;
        }

        function escapeSelector(selector) {
            return selector.replace(/'/g, "\\'");
        }

        function indentCode(code, spaces) {
            const indent = ' '.repeat(spaces);
            return code.split('\n')
                .map((line, index) => {
                    // Don't indent the first line (already indented by position)
                    if (index === 0) return line;
                    return indent + line;
                })
                .join('\n' + indent);
        }

        function showCopyFeedback(button) {
            const originalText = button.innerHTML;
            button.innerHTML = '✓ Copied!';
            button.style.background = 'var(--stm-success)';

            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.background = '';
            }, 2000);
        }

        function fallbackCopy(text, button) {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();

            try {
                document.execCommand('copy');
                showCopyFeedback(button);
            } catch (err) {
                console.error('STM: Failed to copy code:', err);
                alert('Failed to copy code. Please copy manually.');
            }

            document.body.removeChild(textarea);
        }

        console.log('STM: Code Export initialized');
    }

    // Export for other modules
    window.STM = window.STM || {};
    window.STM.export = {
        initialized: true
    };
})();
