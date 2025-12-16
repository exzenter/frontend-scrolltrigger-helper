/**
 * ScrollTrigger Monitor - Rules Editor Module
 * Create and manage scroll-based event rules
 */

(function () {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initRulesEditor);
    } else {
        initRulesEditor();
    }

    function initRulesEditor() {
        const rulesList = document.getElementById('stm-rules-list');
        const ruleForm = document.getElementById('stm-rule-form');
        const addRuleBtn = document.getElementById('stm-add-rule');
        const saveRuleBtn = document.getElementById('stm-save-rule');
        const cancelRuleBtn = document.getElementById('stm-cancel-rule');

        if (!rulesList || !ruleForm) return;

        let rules = window.STM.core.getStorage('rules', []);
        let editingIndex = -1;
        let activeScrollTriggers = [];

        // Initialize
        renderRules();
        initializeScrollTriggers();

        // Add rule button
        addRuleBtn.addEventListener('click', function () {
            editingIndex = -1;
            showRuleForm();
            clearRuleForm();
            document.getElementById('stm-form-title').textContent = 'New Rule';
        });

        // Save rule button
        saveRuleBtn.addEventListener('click', function () {
            const selector = document.getElementById('stm-rule-selector').value.trim();
            const trigger = document.getElementById('stm-rule-trigger').value;
            const code = document.getElementById('stm-rule-code').value.trim();

            if (!selector) {
                alert('Please enter an element selector');
                return;
            }

            if (!code) {
                alert('Please enter JavaScript code');
                return;
            }

            const rule = {
                id: editingIndex !== -1 ? rules[editingIndex].id : Date.now(),
                selector: selector,
                trigger: trigger,
                code: code,
                enabled: true
            };

            if (editingIndex !== -1) {
                rules[editingIndex] = rule;
            } else {
                rules.push(rule);
            }

            window.STM.core.setStorage('rules', rules);
            renderRules();
            hideRuleForm();

            // Reinitialize ScrollTriggers with new rules
            initializeScrollTriggers();

            // Update export
            window.dispatchEvent(new CustomEvent('stmRulesUpdated'));
        });

        // Cancel rule button
        cancelRuleBtn.addEventListener('click', hideRuleForm);

        function showRuleForm() {
            ruleForm.style.display = 'block';
        }

        function hideRuleForm() {
            ruleForm.style.display = 'none';
            clearRuleForm();
        }

        function clearRuleForm() {
            document.getElementById('stm-rule-selector').value = '';
            document.getElementById('stm-rule-trigger').value = 'top';
            document.getElementById('stm-rule-code').value = '';
        }

        function renderRules() {
            if (rules.length === 0) {
                rulesList.innerHTML = '<div class="stm-rules-empty">No rules defined. Click "Add Rule" to start.</div>';
                return;
            }

            rulesList.innerHTML = rules.map((rule, index) => {
                const triggerLabel = getTriggerLabel(rule.trigger);
                return `
                    <div class="stm-rule-item" data-index="${index}">
                        <div class="stm-rule-header">
                            <span class="stm-rule-selector">${escapeHtml(rule.selector)}</span>
                            <div class="stm-rule-actions">
                                <button class="stm-btn-small stm-edit-rule" data-index="${index}">Edit</button>
                                <button class="stm-btn-danger stm-delete-rule" data-index="${index}">Delete</button>
                            </div>
                        </div>
                        <div class="stm-rule-info">
                            <strong>Trigger:</strong> ${triggerLabel}
                        </div>
                        <div class="stm-rule-code">${escapeHtml(rule.code)}</div>
                    </div>
                `;
            }).join('');

            // Attach event listeners
            rulesList.querySelectorAll('.stm-edit-rule').forEach(btn => {
                btn.addEventListener('click', function () {
                    const index = parseInt(this.getAttribute('data-index'));
                    editRule(index);
                });
            });

            rulesList.querySelectorAll('.stm-delete-rule').forEach(btn => {
                btn.addEventListener('click', function () {
                    const index = parseInt(this.getAttribute('data-index'));
                    deleteRule(index);
                });
            });
        }

        function editRule(index) {
            editingIndex = index;
            const rule = rules[index];

            document.getElementById('stm-rule-selector').value = rule.selector;
            document.getElementById('stm-rule-trigger').value = rule.trigger;
            document.getElementById('stm-rule-code').value = rule.code;
            document.getElementById('stm-form-title').textContent = 'Edit Rule';

            showRuleForm();
        }

        function deleteRule(index) {
            if (confirm('Delete this rule?')) {
                rules.splice(index, 1);
                window.STM.core.setStorage('rules', rules);
                renderRules();
                initializeScrollTriggers();
                window.dispatchEvent(new CustomEvent('stmRulesUpdated'));
            }
        }

        function getTriggerLabel(trigger) {
            const labels = {
                'top': 'When element reaches top of viewport',
                'enter': 'When element enters viewport',
                'leave': 'When element leaves viewport'
            };
            return labels[trigger] || trigger;
        }

        function initializeScrollTriggers() {
            // Check if ScrollTrigger is available
            if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
                console.warn('STM: ScrollTrigger not found. Rules disabled.');
                return;
            }

            // Kill all existing triggers
            activeScrollTriggers.forEach(st => st.kill());
            activeScrollTriggers = [];

            // Create ScrollTriggers for each rule
            rules.forEach((rule, index) => {
                if (!rule.enabled) return;

                const elements = document.querySelectorAll(rule.selector);

                if (elements.length === 0) {
                    console.warn(`STM: No elements found for selector "${rule.selector}"`);
                    return;
                }

                elements.forEach((element) => {
                    let config = {
                        trigger: element,
                    };

                    // Configure based on trigger type
                    switch (rule.trigger) {
                        case 'top':
                            config.start = 'top top';
                            config.onEnter = () => executeRule(rule, element);
                            break;
                        case 'enter':
                            config.start = 'top bottom';
                            config.onEnter = () => executeRule(rule, element);
                            break;
                        case 'leave':
                            config.start = 'bottom top';
                            config.onLeave = () => executeRule(rule, element);
                            break;
                    }

                    const st = ScrollTrigger.create(config);
                    activeScrollTriggers.push(st);
                });

                console.log(`STM: Rule ${index + 1} initialized for "${rule.selector}" (${elements.length} element(s))`);
            });
        }

        function executeRule(rule, element) {
            try {
                // Create a function from the code string with useful context
                const func = new Function(
                    'element',
                    'selector',
                    'gsap',
                    'ScrollTrigger',
                    rule.code
                );

                // Execute with context
                func(element, rule.selector, window.gsap, window.ScrollTrigger);

                console.log(`STM: Executed rule for "${rule.selector}"`);
            } catch (error) {
                console.error(`STM: Error executing rule for "${rule.selector}":`, error);
            }
        }

        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        console.log('STM: Rules Editor initialized with', rules.length, 'rule(s)');
    }

    // Export for other modules
    window.STM = window.STM || {};
    window.STM.rules = {
        getRules: function () {
            return window.STM.core.getStorage('rules', []);
        }
    };
})();
