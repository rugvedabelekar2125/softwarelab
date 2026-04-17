export function renderDashboard(state) {
    const alerts = state.inventory.filter(item => item.daysLeft <= 3);

    return `
        <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-end;">
            <div>
                <h4 class="text-secondary mb-2" style="text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem;">Live Command Center</h4>
                <h1 class="page-title" style="margin: 0;">Dashboard</h1>
            </div>
            <div style="text-align: right;">
                <div class="text-secondary" style="font-size: 0.9rem;">Current Phase</div>
                <div class="text-mint" style="font-weight: 600; font-size: 1.1rem;">Metabolic Burn</div>
            </div>
        </div>

        <div class="grid-3" style="grid-template-columns: 1fr 1fr 1.5fr;">
            <!-- Nutrient Ring -->
            <div class="glass-card" style="display: flex; flex-direction: column;">
                <h3 style="font-size: 1.1rem; margin-bottom: 1rem; color: var(--text-secondary);">Daily Nutrient Ring</h3>
                <div class="chart-container" style="flex: 1; position: relative;">
                    <canvas id="nutrientRing"></canvas>
                    <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center;">
                        <div style="font-size: 2rem; font-weight: 700;">842</div>
                        <div style="font-size: 0.8rem; color: var(--text-secondary);">KCAL LEFT</div>
                    </div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-top: 1rem; font-size: 0.8rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem;"><div style="width:8px;height:8px;border-radius:50%;background:#4ADE80;"></div> Protein</div>
                    <div style="display: flex; align-items: center; gap: 0.5rem;"><div style="width:8px;height:8px;border-radius:50%;background:#FACC15;"></div> Carbs</div>
                    <div style="display: flex; align-items: center; gap: 0.5rem;"><div style="width:8px;height:8px;border-radius:50%;background:#FB7185;"></div> Fats</div>
                </div>
            </div>

            <!-- Live Inventory Alerts -->
            <div class="glass-card">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <h3 style="font-size: 1.1rem; color: var(--text-secondary);">Live Alerts</h3>
                    <i class="ph-fill ph-bell text-coral"></i>
                </div>
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    ${alerts.map(item => `
                        <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: rgba(251, 113, 133, 0.1); border: 1px solid rgba(251, 113, 133, 0.2); border-radius: 12px;">
                            <i class="ph ${item.icon} text-coral" style="font-size: 1.5rem;"></i>
                            <div style="flex: 1;">
                                <div style="font-weight: 600;">${item.name}</div>
                                <div class="text-coral" style="font-size: 0.8rem;">Expires in ${item.daysLeft} days</div>
                            </div>
                            <button class="btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">Use</button>
                        </div>
                    `).join('')}
                    ${alerts.length === 0 ? '<div class="text-secondary text-center" style="padding: 2rem;">No pending alerts. Pantry is optimal.</div>' : ''}
                </div>
            </div>

            <!-- Recipe of the Day -->
            <div class="glass-card" style="position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; background: linear-gradient(135deg, rgba(250,204,21,0.1), rgba(0,0,0,0.4));">
                <div style="position: absolute; top: -20px; right: -20px; font-size: 10rem; opacity: 0.05; color: var(--color-gold);">
                    <i class="ph-fill ph-cooking-pot"></i>
                </div>
                <div>
                    <span style="background: rgba(250,204,21,0.2); color: var(--color-gold); padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.8rem; font-weight: 600;">AI CURATED</span>
                    <h2 style="font-size: 2rem; margin: 1rem 0 0.5rem; line-height: 1.2;">Grilled Citrine Salad</h2>
                    <p class="text-secondary" style="font-size: 0.9rem; max-width: 80%;">Utilizes your expiring Spinach and Salmon for optimal protein absorption.</p>
                </div>
                <div style="display: flex; align-items: center; gap: 2rem; margin-top: 2rem;">
                    <div>
                        <div class="text-secondary" style="font-size: 0.8rem; text-transform: uppercase;">Prep Time</div>
                        <div style="font-weight: 600; font-size: 1.2rem;">15 Min</div>
                    </div>
                    <div>
                        <div class="text-secondary" style="font-size: 0.8rem; text-transform: uppercase;">Calories</div>
                        <div style="font-weight: 600; font-size: 1.2rem;">420 kcal</div>
                    </div>
                    <button class="btn-primary" style="margin-left: auto;">View Recipe</button>
                </div>
            </div>
        </div>
    `;
}
