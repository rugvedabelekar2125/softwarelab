export function renderInventory(state) {
    const getStatusColor = (days) => {
        if (days <= 2) return 'var(--color-coral)';
        if (days <= 5) return 'var(--color-gold)';
        return 'var(--color-mint)';
    };

    return `
        <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-end;">
            <div>
                <h4 class="text-secondary mb-2" style="text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem;">Macromolecular Tracking</h4>
                <h1 class="page-title" style="margin: 0;">Inventory Manager</h1>
            </div>
            <div style="display: flex; gap: 1rem;">
                <div class="input-glass" style="display: flex; align-items: center; gap: 0.5rem; width: 250px; padding: 0.5rem 1rem;">
                    <i class="ph ph-magnifying-glass text-secondary"></i>
                    <input type="text" placeholder="Search ingredients..." style="background: transparent; border: none; color: white; outline: none; width: 100%;">
                </div>
                <button class="btn-primary"><i class="ph ph-plus"></i> Add Item</button>
            </div>
        </div>

        <div class="grid-4">
            ${state.inventory.map(item => `
                <div class="glass-card inventory-item">
                    <div style="position: absolute; top: 1rem; right: 1rem; font-size: 0.8rem; font-weight: 600; color: ${getStatusColor(item.daysLeft)}; background: rgba(0,0,0,0.3); padding: 0.2rem 0.6rem; border-radius: 12px;">
                        ${item.daysLeft} Days
                    </div>
                    
                    <div class="inventory-icon-wrap" style="color: ${getStatusColor(item.daysLeft)}; border-color: ${getStatusColor(item.daysLeft)};">
                        <i class="ph ${item.icon}"></i>
                    </div>
                    
                    <div>
                        <h3 style="font-size: 1.2rem; margin-bottom: 0.25rem;">${item.name}</h3>
                        <div class="text-secondary" style="font-size: 0.9rem;">Remaining</div>
                    </div>
                    
                    <div class="inventory-controls">
                        <button class="inventory-btn" data-action="sub" data-id="${item.id}">-</button>
                        <div style="font-weight: 600; font-size: 1.1rem; width: 40px;"><span id="qty-${item.id}">${item.quantity}</span><span style="font-size: 0.7rem; color: var(--text-secondary); margin-left: 2px;">${item.unit}</span></div>
                        <button class="inventory-btn" data-action="add" data-id="${item.id}">+</button>
                    </div>
                </div>
            `).join('')}
            
            <div class="glass-card inventory-item" style="border: 1px dashed var(--glass-border); cursor: pointer; justify-content: center;">
                <div class="inventory-icon-wrap" style="color: var(--text-secondary); border: none; background: transparent;">
                    <i class="ph ph-plus" style="font-size: 3rem;"></i>
                </div>
                <h3 class="text-secondary">Scan Receipt</h3>
            </div>
        </div>
    `;
}
