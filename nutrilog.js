export function renderNutriLog() {
    return `
        <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-end;">
            <div>
                <h4 class="text-secondary mb-2" style="text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem;">Daily Performance</h4>
                <h1 class="page-title" style="margin: 0;">Nutri-Log</h1>
                <p class="page-subtitle mt-2">Precision nutrition tracking. Your biological insights, curated.</p>
            </div>
            <div style="display: flex; gap: 1rem;">
                <div style="text-align: center; background: rgba(250, 204, 21, 0.1); border: 1px solid rgba(250, 204, 21, 0.2); padding: 0.8rem 1.5rem; border-radius: 12px;">
                    <div class="text-secondary" style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px;">Streak</div>
                    <div class="text-gold" style="font-size: 1.2rem; font-weight: 600;">14 Days</div>
                </div>
                <div style="text-align: center; background: rgba(74, 222, 128, 0.1); border: 1px solid rgba(74, 222, 128, 0.2); padding: 0.8rem 1.5rem; border-radius: 12px;">
                    <div class="text-secondary" style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px;">Calories Left</div>
                    <div class="text-mint" style="font-size: 1.2rem; font-weight: 600;">842</div>
                </div>
            </div>
        </div>

        <div class="grid-3" style="grid-template-columns: 2fr 1fr;">
            <div style="display: flex; flex-direction: column; gap: 2rem;">
                <div class="grid-3">
                    <!-- Protein -->
                    <div class="glass-card" style="display: flex; flex-direction: column; align-items: center;">
                        <h3 class="text-secondary" style="font-size: 0.9rem; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 1rem;">Proteins</h3>
                        <div style="width: 150px; height: 150px; position: relative;">
                            <canvas id="chart-protein"></canvas>
                            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700;">142g</div>
                                <div style="font-size: 0.7rem; color: var(--text-secondary);">75% OF GOAL</div>
                            </div>
                        </div>
                        <div style="display: flex; justify-content: space-between; width: 100%; margin-top: 1.5rem; font-size: 0.8rem; align-items: center;">
                            <span class="text-secondary">Target: 190g</span>
                            <button style="background: rgba(255,255,255,0.1); border: none; color: white; width: 24px; height: 24px; border-radius: 50%; cursor: pointer;">+</button>
                        </div>
                    </div>
                    
                    <!-- Carbs -->
                    <div class="glass-card" style="display: flex; flex-direction: column; align-items: center;">
                        <h3 class="text-secondary" style="font-size: 0.9rem; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 1rem;">Carbs</h3>
                        <div style="width: 150px; height: 150px; position: relative;">
                            <canvas id="chart-carbs"></canvas>
                            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700;">210g</div>
                                <div style="font-size: 0.7rem; color: var(--text-secondary);">50% OF GOAL</div>
                            </div>
                        </div>
                        <div style="display: flex; justify-content: space-between; width: 100%; margin-top: 1.5rem; font-size: 0.8rem; align-items: center;">
                            <span class="text-secondary">Target: 420g</span>
                            <button style="background: rgba(255,255,255,0.1); border: none; color: white; width: 24px; height: 24px; border-radius: 50%; cursor: pointer;">+</button>
                        </div>
                    </div>
                    
                    <!-- Fats -->
                    <div class="glass-card" style="display: flex; flex-direction: column; align-items: center;">
                        <h3 class="text-secondary" style="font-size: 0.9rem; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 1rem;">Fats</h3>
                        <div style="width: 150px; height: 150px; position: relative;">
                            <canvas id="chart-fats"></canvas>
                            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700;">45g</div>
                                <div style="font-size: 0.7rem; color: var(--text-secondary);">32% OF GOAL</div>
                            </div>
                        </div>
                        <div style="display: flex; justify-content: space-between; width: 100%; margin-top: 1.5rem; font-size: 0.8rem; align-items: center;">
                            <span class="text-secondary">Target: 140g</span>
                            <button style="background: rgba(255,255,255,0.1); border: none; color: white; width: 24px; height: 24px; border-radius: 50%; cursor: pointer;">+</button>
                        </div>
                    </div>
                </div>

                <div class="glass-card ai-suggestion">
                    <div style="display: flex; gap: 1.5rem; align-items: center;">
                        <div style="width: 50px; height: 50px; border-radius: 50%; background: rgba(250, 204, 21, 0.2); display: flex; align-items: center; justify-content: center;">
                            <i class="ph-fill ph-sparkle text-gold" style="font-size: 1.5rem;"></i>
                        </div>
                        <div style="flex: 1;">
                            <h3 style="font-size: 1.1rem; margin-bottom: 0.25rem;">AI Nutritionist Insight</h3>
                            <p class="text-secondary" style="font-size: 0.9rem;">Your protein intake is high, but we notice a dip in electrolyte balance. Consider adding <span class="text-gold">Spinach</span> or <span class="text-gold">Avocado</span> to your next meal to optimize recovery.</p>
                        </div>
                        <button class="btn-secondary" style="border-color: rgba(250, 204, 21, 0.5); font-size: 0.8rem;">View Suggestion</button>
                    </div>
                </div>

                <div class="glass-card">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                        <h3 style="font-size: 1.2rem;">7-Day Weight Projection</h3>
                        <div style="display: flex; gap: 1rem; font-size: 0.8rem;">
                            <span style="display: flex; align-items: center; gap: 0.5rem;"><div style="width:8px;height:8px;border-radius:50%;background:#4ADE80;"></div> Current Trend</span>
                        </div>
                    </div>
                    <div style="height: 200px; width: 100%;">
                        <canvas id="weightTrend"></canvas>
                    </div>
                </div>
            </div>

            <!-- Daily Log -->
            <div class="glass-card" style="display: flex; flex-direction: column;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <h2 style="font-size: 1.5rem;">Daily Log</h2>
                    <span style="background: rgba(74, 222, 128, 0.1); color: var(--color-mint); padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem;">Today</span>
                </div>

                <div style="display: flex; flex-direction: column; gap: 1rem; flex: 1;">
                    <!-- Item 1 -->
                    <div style="display: flex; gap: 1rem; align-items: center; padding-bottom: 1rem; border-bottom: 1px solid var(--glass-border);">
                        <div style="width: 50px; height: 50px; border-radius: 12px; background: url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&q=80') center/cover;"></div>
                        <div style="flex: 1;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <h4 style="font-size: 0.95rem; margin: 0;">Zen Power Bowl</h4>
                                <span class="text-secondary" style="font-size: 0.8rem;">08:30</span>
                            </div>
                            <div class="text-secondary" style="font-size: 0.75rem; margin-top: 0.2rem;">Breakfast • 420 kcal</div>
                            <div style="display: flex; gap: 0.5rem; margin-top: 0.4rem; font-size: 0.7rem;">
                                <span style="color: var(--color-mint);">P: 28g</span>
                                <span style="color: var(--color-gold);">C: 15g</span>
                            </div>
                        </div>
                    </div>

                    <!-- Item 2 -->
                    <div style="display: flex; gap: 1rem; align-items: center; padding-bottom: 1rem; border-bottom: 1px solid var(--glass-border);">
                        <div style="width: 50px; height: 50px; border-radius: 12px; background: url('https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=100&q=80') center/cover;"></div>
                        <div style="flex: 1;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <h4 style="font-size: 0.95rem; margin: 0;">Grilled Citrine Salad</h4>
                                <span class="text-secondary" style="font-size: 0.8rem;">13:15</span>
                            </div>
                            <div class="text-secondary" style="font-size: 0.75rem; margin-top: 0.2rem;">Lunch • 380 kcal</div>
                            <div style="display: flex; gap: 0.5rem; margin-top: 0.4rem; font-size: 0.7rem;">
                                <span style="color: var(--color-mint);">P: 45g</span>
                                <span style="color: var(--color-gold);">C: 32g</span>
                            </div>
                        </div>
                    </div>

                    <button class="btn-secondary" style="margin-top: auto; border: 1px dashed var(--glass-border); color: var(--text-secondary);"><i class="ph ph-plus"></i> Add New Log Entry</button>
                </div>
            </div>
        </div>
    `;
}
