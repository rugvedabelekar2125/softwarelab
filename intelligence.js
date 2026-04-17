export function renderIntelligence() {
    return `
        <div class="page-header" style="display: flex; justify-content: space-between; align-items: center;">
            <div style="display: flex; align-items: center; gap: 1rem;">
                <i class="ph-fill ph-chart-line-up text-mint" style="font-size: 2rem;"></i>
                <h1 class="page-title" style="margin: 0; font-size: 2rem;">Intelligence Report</h1>
            </div>
            <div style="display: flex; align-items: center; gap: 1rem;">
                <span style="background: rgba(255,255,255,0.05); padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.8rem; display: flex; align-items: center; gap: 0.5rem;">
                    <div style="width: 6px; height: 6px; background: var(--color-mint); border-radius: 50%; box-shadow: 0 0 8px var(--color-mint);"></div> AI SYNC: ACTIVE
                </span>
                <button style="background: none; border: none; color: white; cursor: pointer;"><i class="ph ph-bell" style="font-size: 1.2rem;"></i></button>
            </div>
        </div>

        <div class="grid-3" style="grid-template-columns: 2fr 1fr;">
            <div style="display: flex; flex-direction: column; gap: 2rem;">
                <!-- Main Chart -->
                <div class="glass-card">
                    <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem;">
                        <div>
                            <h4 class="text-gold mb-1" style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1.5px;">Macro Overview</h4>
                            <h2 style="font-size: 2rem;">Weekly Consumption</h2>
                        </div>
                        <div style="display: flex; gap: 0.5rem;">
                            <button style="background: transparent; color: var(--text-secondary); border: 1px solid var(--glass-border); padding: 0.4rem 1rem; border-radius: 20px; font-size: 0.8rem;">Daily</button>
                            <button style="background: rgba(74, 222, 128, 0.2); color: var(--color-mint); border: 1px solid var(--color-mint); padding: 0.4rem 1rem; border-radius: 20px; font-size: 0.8rem;">Weekly</button>
                        </div>
                    </div>
                    <div style="height: 250px; width: 100%;">
                        <canvas id="weeklyBar"></canvas>
                    </div>
                </div>

                <div class="grid-2">
                    <div class="glass-card">
                        <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.5rem;">
                            <div style="width: 40px; height: 40px; border-radius: 12px; background: rgba(251, 113, 133, 0.1); display: flex; align-items: center; justify-content: center;">
                                <i class="ph-fill ph-fire text-coral" style="font-size: 1.2rem;"></i>
                            </div>
                            <div>
                                <h3 style="font-size: 1.1rem; margin: 0;">Metabolic Efficiency</h3>
                                <div class="text-secondary" style="font-size: 0.8rem;">vs Previous Week</div>
                            </div>
                        </div>
                        <div style="display: flex; align-items: baseline; gap: 0.5rem;">
                            <span style="font-size: 3rem; font-weight: 700;">92</span>
                            <span class="text-mint" style="font-weight: 600;">+4.2%</span>
                        </div>
                        <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; width: 100%; margin-top: 1rem;">
                            <div style="height: 100%; width: 92%; background: linear-gradient(90deg, var(--color-coral), var(--color-mint)); border-radius: 3px;"></div>
                        </div>
                    </div>

                    <div class="glass-card">
                        <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.5rem;">
                            <div style="width: 40px; height: 40px; border-radius: 12px; background: rgba(250, 204, 21, 0.1); display: flex; align-items: center; justify-content: center;">
                                <i class="ph-fill ph-medal text-gold" style="font-size: 1.2rem;"></i>
                            </div>
                            <div>
                                <h3 style="font-size: 1.1rem; margin: 0;">Nutrient Density</h3>
                                <div class="text-secondary" style="font-size: 0.8rem;">Micro-nutrient Index</div>
                            </div>
                        </div>
                        <div style="display: flex; align-items: baseline; gap: 0.5rem; margin-bottom: 1rem;">
                            <span style="font-size: 3rem; font-weight: 700;">A-</span>
                            <span class="text-gold" style="font-weight: 600;">Optimal</span>
                        </div>
                        <div style="display: flex; gap: 0.5rem;">
                            <span style="background: rgba(255,255,255,0.05); padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.7rem;">MAGNESIUM: HIGH</span>
                            <span style="background: rgba(255,255,255,0.05); padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.7rem;">IRON: MID</span>
                        </div>
                    </div>
                </div>

                <div class="grid-2">
                    <div class="glass-card ai-suggestion" style="border-left-color: var(--color-mint); background: linear-gradient(90deg, rgba(74, 222, 128, 0.05) 0%, transparent 100%);">
                        <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                            <i class="ph-fill ph-brain text-mint" style="font-size: 1.5rem;"></i>
                            <h3 style="font-size: 1.1rem;">AI Intelligence Summary</h3>
                        </div>
                        <p class="text-secondary" style="font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.6;">
                            Your consumption of complex carbohydrates increased by 15% this week, correlating with a <span class="text-mint" style="font-weight: 600;">higher cognitive alertness</span> during morning sessions. NutriPantry suggests increasing healthy fat intake on Tuesday to stabilize evening energy dips.
                        </p>
                        <div style="display: flex; gap: 0.5rem;">
                            <span style="border: 1px solid rgba(74, 222, 128, 0.3); color: var(--color-mint); padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.8rem;">Optimization Success</span>
                        </div>
                    </div>
                    
                    <div class="glass-card" style="padding: 0; overflow: hidden; position: relative;">
                        <div style="background: url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80') center/cover; height: 100%; width: 100%; position: absolute; opacity: 0.5;"></div>
                        <div style="position: absolute; bottom: 0; width: 100%; padding: 2rem; background: linear-gradient(to top, rgba(15,23,42,1), transparent);">
                            <span class="text-gold" style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">Recipe Suggestion</span>
                            <h3 style="font-size: 1.5rem; margin-top: 0.5rem; text-shadow: 0 2px 4px rgba(0,0,0,0.5);">Super-Green Detox Quinoa</h3>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Smart Shopping List -->
            <div style="display: flex; flex-direction: column; gap: 2rem;">
                <div class="glass-card" style="flex: 1;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 1rem;">
                        <h2 style="font-size: 1.3rem;">Next Week's List</h2>
                        <i class="ph-fill ph-shopping-cart text-gold" style="font-size: 1.5rem;"></i>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 1.25rem;">
                        <!-- Item 1 -->
                        <div style="display: flex; gap: 1rem; align-items: flex-start;">
                            <input type="checkbox" style="width: 20px; height: 20px; margin-top: 0.2rem; accent-color: var(--color-mint);">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; font-size: 0.95rem;">Organic Kale Bundles</div>
                                <div class="text-secondary" style="font-size: 0.75rem; letter-spacing: 0.5px;">3 UNITS • HIGH PRIORITY</div>
                            </div>
                            <div class="text-secondary" style="font-size: 0.9rem;">$6.49</div>
                        </div>

                        <!-- Item 2 -->
                        <div style="display: flex; gap: 1rem; align-items: flex-start;">
                            <input type="checkbox" style="width: 20px; height: 20px; margin-top: 0.2rem; accent-color: var(--color-mint);">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; font-size: 0.95rem;">Wild Alaskan Salmon</div>
                                <div class="text-secondary" style="font-size: 0.75rem; letter-spacing: 0.5px;">500G • OMEGA-3 BOOST</div>
                            </div>
                            <div class="text-secondary" style="font-size: 0.9rem;">$22.90</div>
                        </div>

                        <!-- Item 3 -->
                        <div style="display: flex; gap: 1rem; align-items: flex-start;">
                            <input type="checkbox" style="width: 20px; height: 20px; margin-top: 0.2rem; accent-color: var(--color-mint);">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; font-size: 0.95rem;">Avocado (Hass)</div>
                                <div class="text-secondary" style="font-size: 0.75rem; letter-spacing: 0.5px;">4 UNITS • HEALTHY FATS</div>
                            </div>
                            <div class="text-secondary" style="font-size: 0.9rem;">$8.00</div>
                        </div>
                    </div>

                    <div style="background: rgba(250, 204, 21, 0.05); border: 1px solid rgba(250, 204, 21, 0.2); border-radius: 12px; padding: 1.25rem; margin-top: 2rem;">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <i class="ph-fill ph-lightning text-gold"></i>
                            <h4 class="text-gold" style="font-size: 0.9rem;">Smart Saver Tip</h4>
                        </div>
                        <p class="text-secondary" style="font-size: 0.8rem; line-height: 1.5;">Buying Salmon in bulk this week saves $4.50 and covers your protein goals for 3 scheduled meals.</p>
                    </div>

                    <button class="btn-primary w-100 mt-4">Order With One-Click</button>
                </div>

                <div class="glass-card">
                    <h3 style="font-size: 1.1rem; margin-bottom: 1.5rem;">Inventory Health</h3>
                    <div style="margin-bottom: 1rem;">
                        <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 0.5rem;">
                            <span class="text-secondary">Pantry Capacity</span>
                            <span>68%</span>
                        </div>
                        <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px;">
                            <div style="height: 100%; width: 68%; background: var(--color-mint); border-radius: 3px;"></div>
                        </div>
                    </div>
                    <div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 0.5rem;">
                            <span class="text-secondary">Waste Level (Week)</span>
                            <span class="text-coral">12%</span>
                        </div>
                        <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px;">
                            <div style="height: 100%; width: 12%; background: var(--color-coral); border-radius: 3px;"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}
