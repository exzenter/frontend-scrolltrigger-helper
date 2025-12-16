<!-- ScrollTrigger Monitor Interface -->
<div id="stm-monitor-interface" class="stm-interface">
    <div class="stm-header">
        <div class="stm-title">
            <span class="stm-icon">📊</span>
            <span>ScrollTrigger Monitor</span>
        </div>
        <button id="stm-toggle" class="stm-toggle" aria-label="Toggle Monitor">
            <span class="stm-toggle-icon">−</span>
        </button>
    </div>
    
    <div class="stm-content">
        <div class="stm-tabs">
            <button class="stm-tab active" data-tab="monitor">
                <span class="stm-tab-icon">👁️</span>
                <span>Monitor</span>
            </button>
            <button class="stm-tab" data-tab="rules">
                <span class="stm-tab-icon">⚙️</span>
                <span>Rules</span>
            </button>
            <button class="stm-tab" data-tab="export">
                <span class="stm-tab-icon">📤</span>
                <span>Export</span>
            </button>
        </div>
        
        <div class="stm-panels">
            <!-- Tab 1: Element Monitor -->
            <div id="stm-panel-monitor" class="stm-panel active">
                <div class="stm-panel-header">
                    <h3>Elements at Viewport Top</h3>
                    <button id="stm-clear-monitor" class="stm-btn-small">Clear</button>
                </div>
                <div id="stm-monitor-console" class="stm-console">
                    <div class="stm-console-empty">Scroll to detect elements...</div>
                </div>
            </div>
            
            <!-- Tab 2: Rules Editor -->
            <div id="stm-panel-rules" class="stm-panel">
                <div class="stm-panel-header">
                    <h3>Scroll Event Rules</h3>
                    <button id="stm-add-rule" class="stm-btn-primary">+ Add Rule</button>
                </div>
                
                <div id="stm-rules-list" class="stm-rules-list">
                    <div class="stm-rules-empty">No rules defined. Click "Add Rule" to start.</div>
                </div>
                
                <!-- Add/Edit Rule Form (hidden by default) -->
                <div id="stm-rule-form" class="stm-rule-form" style="display: none;">
                    <h4 id="stm-form-title">New Rule</h4>
                    <div class="stm-form-group">
                        <label for="stm-rule-selector">Element Selector:</label>
                        <input type="text" id="stm-rule-selector" placeholder="e.g., .my-element, #hero, h1" />
                    </div>
                    <div class="stm-form-group">
                        <label for="stm-rule-trigger">Trigger Position:</label>
                        <select id="stm-rule-trigger">
                            <option value="top">Top of viewport</option>
                            <option value="enter">Enter viewport</option>
                            <option value="leave">Leave viewport</option>
                        </select>
                    </div>
                    <div class="stm-form-group">
                        <label for="stm-rule-code">JavaScript Code:</label>
                        <textarea id="stm-rule-code" rows="4" placeholder="e.g., console.log('Element reached top!');"></textarea>
                    </div>
                    <div class="stm-form-actions">
                        <button id="stm-save-rule" class="stm-btn-primary">Save Rule</button>
                        <button id="stm-cancel-rule" class="stm-btn-secondary">Cancel</button>
                    </div>
                </div>
            </div>
            
            <!-- Tab 3: Code Export -->
            <div id="stm-panel-export" class="stm-panel">
                <div class="stm-panel-header">
                    <h3>Export Standalone Code</h3>
                    <button id="stm-copy-code" class="stm-btn-primary">📋 Copy Code</button>
                </div>
                
                <div class="stm-export-info">
                    <p><strong>Note:</strong> This code uses the existing ScrollTrigger library on your site. Make sure ScrollTrigger is loaded before this code.</p>
                </div>
                
                <div id="stm-export-code" class="stm-code-block">
                    <pre><code id="stm-code-content">// No rules defined yet...</code></pre>
                </div>
            </div>
        </div>
    </div>
</div>
