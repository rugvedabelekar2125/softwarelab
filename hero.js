export function renderHero() {
    return `
        <div class="page-header text-center" style="margin-top: 10vh;">
            <div class="mb-4">
                <i class="ph-fill ph-leaf text-mint" style="font-size: 4rem;"></i>
            </div>
            <h1 class="page-title" style="font-size: 4.5rem;">
                Know Your <span class="text-mint">Stock</span>.<br>
                Fuel Your <span class="text-gold">Life</span>.
            </h1>
            <p class="page-subtitle mx-auto" style="margin: 0 auto; margin-top: 1.5rem; font-size: 1.25rem;">
                Elevate your kitchen with NutriPantry. Our AI-driven OS tracks every ingredient, curates molecularly balanced recipes, and optimizes your health in real-time.
            </p>
            <div class="mt-4" style="display: flex; gap: 1rem; justify-content: center; margin-top: 3rem;">
                <a href="#vault" class="btn-primary" style="padding: 1rem 2rem; font-size: 1.1rem;">
                    Initialize Pantry
                </a>
                <a href="#about" class="btn-secondary" style="padding: 1rem 2rem; font-size: 1.1rem;">
                    Explore Intelligence
                </a>
            </div>
        </div>
        
        <div class="glass-card mt-4" style="max-width: 800px; margin: 4rem auto; text-align: center; border-color: rgba(250, 204, 21, 0.3);">
            <div style="display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(74, 222, 128, 0.2); display: flex; align-items: center; justify-content: center;">
                        <i class="ph ph-bowl-food text-mint" style="font-size: 1.5rem;"></i>
                    </div>
                    <div style="text-align: left;">
                        <h4 style="margin: 0; font-size: 1rem;">Suggested Recipe</h4>
                        <span class="text-secondary" style="font-size: 0.8rem;">AI Curated based on current pantry</span>
                    </div>
                </div>
                <div style="text-align: right;">
                    <div class="text-mint" style="font-weight: 600;">READY IN 12 MIN</div>
                    <span class="text-secondary" style="font-size: 0.8rem;">Nutri-Score: A</span>
                </div>
            </div>
        </div>
    `;
}
