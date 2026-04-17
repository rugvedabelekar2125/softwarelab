export function renderAIChef(state) {
    return `
        <div class="page-header">
            <h4 class="text-secondary mb-2" style="text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem;">Digital Sommelier</h4>
            <h1 class="page-title">AI Recipe Curator</h1>
            <p class="page-subtitle">Dynamic suggestions based on what is actually available in your pantry.</p>
        </div>

        <div class="grid-3">
            <div class="glass-card" style="grid-column: span 2;">
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--glass-border); padding-bottom: 1rem; margin-bottom: 2rem;">
                    <h2 style="font-size: 1.5rem;">Curated For You</h2>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.8rem;">Breakfast</button>
                        <button class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.8rem;">Lunch</button>
                        <button class="btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.8rem;">Dinner</button>
                    </div>
                </div>

                <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                    <!-- Recipe 1 -->
                    <div style="display: flex; gap: 2rem; background: rgba(0,0,0,0.2); padding: 1.5rem; border-radius: 16px; border: 1px solid var(--glass-border);">
                        <div style="width: 120px; height: 120px; background: url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80') center/cover; border-radius: 12px;"></div>
                        <div style="flex: 1; display: flex; flex-direction: column; justify-content: center;">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                                <div>
                                    <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem;">Power Spinach Salad</h3>
                                    <div class="text-secondary" style="font-size: 0.9rem; margin-bottom: 1rem;">Uses: Spinach (Expiring Soon), Quinoa</div>
                                </div>
                                <span class="text-mint" style="font-weight: 600;">98% Match</span>
                            </div>
                            <div style="display: flex; gap: 1rem; font-size: 0.8rem;">
                                <span style="background: rgba(255,255,255,0.05); padding: 0.3rem 0.8rem; border-radius: 8px;"><i class="ph ph-clock"></i> 10 Min</span>
                                <span style="background: rgba(255,255,255,0.05); padding: 0.3rem 0.8rem; border-radius: 8px;"><i class="ph ph-fire"></i> 320 kcal</span>
                                <span style="background: rgba(74, 222, 128, 0.1); color: var(--color-mint); padding: 0.3rem 0.8rem; border-radius: 8px;"><i class="ph ph-leaf"></i> High Iron</span>
                            </div>
                        </div>
                    </div>

                    <!-- Recipe 2 -->
                    <div style="display: flex; gap: 2rem; background: rgba(0,0,0,0.2); padding: 1.5rem; border-radius: 16px; border: 1px solid var(--glass-border);">
                        <div style="width: 120px; height: 120px; background: url('https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80') center/cover; border-radius: 12px;"></div>
                        <div style="flex: 1; display: flex; flex-direction: column; justify-content: center;">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                                <div>
                                    <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem;">Pan-Seared Salmon & Greens</h3>
                                    <div class="text-secondary" style="font-size: 0.9rem; margin-bottom: 1rem;">Uses: Salmon (Expiring Tomorrow), Spinach</div>
                                </div>
                                <span class="text-mint" style="font-weight: 600;">95% Match</span>
                            </div>
                            <div style="display: flex; gap: 1rem; font-size: 0.8rem;">
                                <span style="background: rgba(255,255,255,0.05); padding: 0.3rem 0.8rem; border-radius: 8px;"><i class="ph ph-clock"></i> 20 Min</span>
                                <span style="background: rgba(255,255,255,0.05); padding: 0.3rem 0.8rem; border-radius: 8px;"><i class="ph ph-fire"></i> 450 kcal</span>
                                <span style="background: rgba(74, 222, 128, 0.1); color: var(--color-mint); padding: 0.3rem 0.8rem; border-radius: 8px;"><i class="ph ph-brain"></i> Omega-3</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 2rem;">
                <div class="glass-card ai-suggestion">
                    <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                        <i class="ph-fill ph-sparkle text-gold" style="font-size: 1.5rem;"></i>
                        <h3 class="text-gold" style="font-size: 1rem;">AI Smart Suggestion</h3>
                    </div>
                    <p style="font-size: 1.1rem; line-height: 1.5;">"You are low on Magnesium today. Try the Power Spinach Salad to boost your cognitive alertness for your afternoon meetings."</p>
                    <button class="btn-primary w-100 mt-4" style="background: rgba(250, 204, 21, 0.2); color: var(--color-gold); box-shadow: none;">Add to Meal Plan</button>
                </div>

                <div class="glass-card">
                    <h3 style="font-size: 1.1rem; margin-bottom: 1.5rem;">Pantry Sync Status</h3>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                        <span class="text-secondary">Ingredients Found</span>
                        <span style="font-weight: 600;">24</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                        <span class="text-secondary">Possible Recipes</span>
                        <span style="font-weight: 600;">142</span>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                        <span class="text-secondary">Expiring Elements</span>
                        <span class="text-coral" style="font-weight: 600;">2</span>
                    </div>
                    
                    <button class="btn-secondary w-100 mt-4" style="display: flex; gap: 0.5rem; justify-content: center; align-items: center;">
                        <i class="ph ph-arrows-clockwise"></i> Force Sync
                    </button>
                </div>
            </div>
        </div>
    `;
}
