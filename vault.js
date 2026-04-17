export function renderVault() {
    return `
        <div style="display: flex; height: calc(100vh - 6rem); align-items: center; justify-content: center;">
            <div class="grid-2" style="width: 100%; max-width: 1000px; gap: 4rem; align-items: center;">
                <div>
                    <h1 class="page-title" style="margin-bottom: 1rem;">
                        Precision <span class="text-mint">Intelligence</span> for your Kitchen.
                    </h1>
                    <p class="text-secondary" style="font-size: 1.1rem; margin-bottom: 2rem;">
                        Access your AI-powered kitchen OS. Manage inventory, curate recipes, and optimize your nutrition with the Digital Sommelier.
                    </p>
                </div>
                
                <div class="glass-card">
                    <h2 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Welcome Back</h2>
                    <p class="text-secondary" style="font-size: 0.9rem; margin-bottom: 2rem;">Sign in to your NutriPantry Vault</p>
                    
                    <form onsubmit="event.preventDefault(); window.location.hash='#dashboard';">
                        <div class="mb-4">
                            <label style="display: block; font-size: 0.8rem; letter-spacing: 1px; color: var(--text-secondary); margin-bottom: 0.5rem; text-transform: uppercase;">Email Address</label>
                            <input type="email" class="input-glass" placeholder="@ chef@nutripantry.ai" required>
                        </div>
                        
                        <div class="mb-6">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                <label style="font-size: 0.8rem; letter-spacing: 1px; color: var(--text-secondary); text-transform: uppercase;">Password</label>
                                <a href="#" class="text-mint" style="font-size: 0.8rem;">Forgot?</a>
                            </div>
                            <input type="password" class="input-glass" placeholder="••••••••" required>
                        </div>
                        
                        <button type="submit" class="btn-primary w-100" style="margin-bottom: 1.5rem;">
                            Enter the Vault <i class="ph ph-arrow-right"></i>
                        </button>
                        
                        <div style="text-align: center; position: relative; margin-bottom: 1.5rem;">
                            <hr style="border-color: var(--glass-border); opacity: 0.5;">
                            <span style="position: absolute; top: -10px; left: 50%; transform: translateX(-50%); background: #16243d; padding: 0 10px; font-size: 0.8rem; color: var(--text-secondary);">OR ACTIVATE WITH AI</span>
                        </div>
                        
                        <button type="button" class="btn-secondary w-100" style="display: flex; gap: 0.5rem; justify-content: center; align-items: center;">
                            <i class="ph-fill ph-fingerprint text-gold" style="font-size: 1.2rem;"></i> Continue with Intelligence ID
                        </button>
                    </form>
                    
                    <div style="text-align: center; margin-top: 2rem; font-size: 0.9rem; color: var(--text-secondary);">
                        Don't have an account? <a href="#" class="text-mint">Create Access</a>
                    </div>
                </div>
            </div>
        </div>
    `;
}
