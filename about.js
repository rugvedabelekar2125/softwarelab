export function renderAbout() {
    return `
        <div class="page-header">
            <h4 class="text-mint mb-2" style="text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem;">Ecosystem Intelligence</h4>
            <h1 class="page-title">
                Precision Nutrition meets <span class="text-mint">Zero Waste</span>.
            </h1>
            <p class="page-subtitle">
                NutriPantry leverages AI-driven kitchen orchestration to synchronize your body's metabolic demands with your inventory's shelf-life.
            </p>
        </div>

        <div class="grid-2">
            <div class="glass-card">
                <i class="ph ph-heartbeat text-mint mb-4" style="font-size: 2rem;"></i>
                <h2 style="font-size: 1.5rem; margin-bottom: 1rem;">Health Optimization</h2>
                <p class="text-secondary mb-4">
                    Our bio-sync engine analyzes your activity levels and nutritional gaps in real-time. By curating recipes that utilize exactly what you have, we ensure your cellular energy is peaked without excessive intake.
                </p>
                <div style="display: flex; gap: 1rem;">
                    <span style="font-size: 0.8rem; padding: 0.3rem 0.8rem; border: 1px solid var(--glass-border); border-radius: 20px;">Biometric Sync</span>
                    <span style="font-size: 0.8rem; padding: 0.3rem 0.8rem; border: 1px solid var(--glass-border); border-radius: 20px;">Macronutrient Precision</span>
                </div>
            </div>

            <div class="glass-card" style="display: flex; flex-direction: column; justify-content: center;">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem;">
                    <i class="ph-fill ph-leaf text-mint" style="font-size: 2rem;"></i>
                    <div>
                        <h4 class="text-secondary" style="font-size: 0.9rem;">Impact Score</h4>
                        <div style="font-size: 3rem; font-weight: 700; color: var(--color-mint); line-height: 1;">94%</div>
                        <span class="text-secondary" style="font-size: 0.8rem; letter-spacing: 1px;">WASTE REDUCTION EFFICIENCY</span>
                    </div>
                </div>
                <div style="height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px; width: 100%;">
                    <div style="height: 100%; width: 94%; background: var(--color-mint); border-radius: 2px;"></div>
                </div>
            </div>
            
            <div class="glass-card" style="grid-column: span 2;">
                <div style="display: flex; align-items: flex-start; gap: 3rem;">
                    <div style="flex: 1;">
                        <i class="ph ph-recycle text-coral mb-4" style="font-size: 2rem;"></i>
                        <h2 style="font-size: 1.5rem; margin-bottom: 1rem;">Zero-Waste Curating</h2>
                        <p class="text-secondary">
                            The average household wastes 30% of their groceries. NutriPantry's AI predicts expiration windows, suggesting 'Use-it-Now' recipes that turn potential waste into culinary masterpieces.
                        </p>
                    </div>
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 1rem;">
                        <div style="display: flex; justify-content: space-between; padding-bottom: 1rem; border-bottom: 1px solid var(--glass-border);">
                            <span>Predictive Shelf Life</span>
                            <i class="ph-bold ph-check text-mint"></i>
                        </div>
                        <div style="display: flex; justify-content: space-between; padding-bottom: 1rem; border-bottom: 1px solid var(--glass-border);">
                            <span>Portion Control AI</span>
                            <i class="ph-bold ph-check text-mint"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}
