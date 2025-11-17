// Initial game state
let cycles = 0;
let threads = 0;
let cores = 0;
let data = 0;
let algorithms = 0;

let manualProcessPower = 1;
let threadCost = 10;
let coreCost = 100;

// Upgrade variables
let manualProcessUpgradeCost = 50;
let threadOptimizationUpgradeCost = 200;
let coreEfficiencyUpgradeCost = 500;
let threadProductionMultiplier = 1.0;
let coreProductionMultiplier = 1.0;

// Module System
const moduleQualities = {
    Common: { weight: 60, color: '#9e9e9e' },
    Uncommon: { weight: 25, color: '#4caf50' },
    Rare: { weight: 10, color: '#2196f3' },
    Epic: { weight: 4, color: '#9c27b0' },
    Legendary: { weight: 1, color: '#ff9800' }
};
const moduleTypes = ['Cycle Optimizer', 'Data Miner', 'Core Efficiency'];
let inventoryModules = [];
let aiCoreSlots = [null, null, null, null];

// Bonus Multipliers from Modules
let cycleBonusMultiplier = 1.0;
let dataBonusMultiplier = 1.0;
let coreCostMultiplier = 1.0;


// DOM Elements
const cyclesDisplay = document.getElementById('cycles');
const threadsDisplay = document.getElementById('threads');
const coresDisplay = document.getElementById('cores');
const dataDisplay = document.getElementById('data');
const algorithmsDisplay = document.getElementById('algorithms');

const runProcessBtn = document.getElementById('run-process');
const buyThreadBtn = document.getElementById('buy-thread');
const buyCoreBtn = document.getElementById('buy-core');
const upgradeManualProcessBtn = document.getElementById('upgrade-manual-process');
const upgradeThreadOptimizationBtn = document.getElementById('upgrade-thread-optimization');
const upgradeCoreEfficiencyBtn = document.getElementById('upgrade-core-efficiency');
const generateAlgorithmBtn = document.getElementById('generate-algorithm');
const createModuleBtn = document.getElementById('create-module');
const generatedModulesContainer = document.getElementById('generated-modules');
const moduleSlotsContainer = document.getElementById('module-slots');


// Game loop - runs every second
setInterval(() => {
    cycles += threads * threadProductionMultiplier * cycleBonusMultiplier;
    threads += cores * coreProductionMultiplier;
    data += (cores * 0.1) * dataBonusMultiplier; // Cores generate data
    updateUI();
}, 1000);

// Event Listeners
runProcessBtn.addEventListener('click', () => {
    cycles += manualProcessPower;
    updateUI();
});

buyThreadBtn.addEventListener('click', () => {
    if (cycles >= threadCost) {
        cycles -= threadCost;
        threads++;
        threadCost = Math.ceil(threadCost * 1.15);
        updateUI();
    }
});

buyCoreBtn.addEventListener('click', () => {
    const currentCoreCost = Math.ceil(coreCost * coreCostMultiplier);
    if (cycles >= currentCoreCost) {
        cycles -= currentCoreCost;
        cores++;
        coreCost = Math.ceil(coreCost * 1.2);
        updateUI();
    }
});

upgradeManualProcessBtn.addEventListener('click', () => {
    if (cycles >= manualProcessUpgradeCost) {
        cycles -= manualProcessUpgradeCost;
        manualProcessPower *= 2;
        manualProcessUpgradeCost = Math.ceil(manualProcessUpgradeCost * 2.5);
        updateUI();
    }
});

upgradeThreadOptimizationBtn.addEventListener('click', () => {
    if (cycles >= threadOptimizationUpgradeCost) {
        cycles -= threadOptimizationUpgradeCost;
        threadProductionMultiplier += 0.1;
        threadOptimizationUpgradeCost = Math.ceil(threadOptimizationUpgradeCost * 3);
        updateUI();
    }
});

upgradeCoreEfficiencyBtn.addEventListener('click', () => {
    if (cycles >= coreEfficiencyUpgradeCost) {
        cycles -= coreEfficiencyUpgradeCost;
        coreProductionMultiplier += 0.1;
        coreEfficiencyUpgradeCost = Math.ceil(coreEfficiencyUpgradeCost * 3.5);
        updateUI();
    }
});

generateAlgorithmBtn.addEventListener('click', () => {
    if (data >= 10) {
        data -= 10;
        algorithms++;
        updateUI();
    }
});

createModuleBtn.addEventListener('click', () => {
    if (algorithms >= 5 && data >= 20) {
        algorithms -= 5;
        data -= 20;
        const newModule = generateRandomModule();
        inventoryModules.push(newModule);
        displayGeneratedModules();
        updateUI();
    }
});

function generateRandomModule() {
    // Determine quality based on weight
    const totalWeight = Object.values(moduleQualities).reduce((sum, quality) => sum + quality.weight, 0);
    let random = Math.random() * totalWeight;
    let quality;
    for (const q in moduleQualities) {
        if (random < moduleQualities[q].weight) {
            quality = q;
            break;
        }
        random -= moduleQualities[q].weight;
    }

    // Determine type
    const type = moduleTypes[Math.floor(Math.random() * moduleTypes.length)];

    // Determine bonus
    const qualityBonusMap = { Common: 1, Uncommon: 2, Rare: 4, Epic: 8, Legendary: 16 };
    let bonusValue = 0;
    let description = '';

    switch(type) {
        case 'Cycle Optimizer':
            bonusValue = 0.05 * qualityBonusMap[quality]; // 5% base
            description = `Increases Cycle production by ${Math.round(bonusValue * 100)}%`;
            break;
        case 'Data Miner':
            bonusValue = 0.02 * qualityBonusMap[quality]; // 2% base
            description = `Increases Data production by ${Math.round(bonusValue * 100)}%`;
            break;
        case 'Core Efficiency':
            bonusValue = 0.03 * qualityBonusMap[quality]; // 3% base
            description = `Reduces Core cost by ${Math.round(bonusValue * 100)}%`;
            break;
    }

    return { id: Date.now(), quality, type, bonusValue, description };
}

function displayGeneratedModules() {
    generatedModulesContainer.innerHTML = '<h3>Inventory</h3>';
    inventoryModules.forEach(module => {
        const moduleDiv = document.createElement('div');
        moduleDiv.classList.add('module-item');
        moduleDiv.style.border = `1px solid ${moduleQualities[module.quality].color}`;
        moduleDiv.innerHTML = `
            <p style="color: ${moduleQualities[module.quality].color}; margin: 0; font-weight: bold;">${module.quality} ${module.type}</p>
            <p style="margin: 5px 0 0 0;">${module.description}</p>
        `;
        moduleDiv.onclick = () => equipModule(module.id);
        generatedModulesContainer.appendChild(moduleDiv);
    });
}

function displayEquippedModules() {
    moduleSlotsContainer.innerHTML = '';
    aiCoreSlots.forEach((module, index) => {
        const slotDiv = document.createElement('div');
        slotDiv.classList.add('module-slot');
        if (module) {
            slotDiv.style.border = `1px solid ${moduleQualities[module.quality].color}`;
            slotDiv.innerHTML = `
                <p style="color: ${moduleQualities[module.quality].color}; margin: 0; font-weight: bold;">${module.quality} ${module.type}</p>
                <p style="margin: 5px 0 0 0;">${module.description}</p>
            `;
            slotDiv.onclick = () => unequipModule(index);
        } else {
            slotDiv.textContent = 'Empty';
        }
        moduleSlotsContainer.appendChild(slotDiv);
    });
}

function equipModule(moduleId) {
    const emptySlotIndex = aiCoreSlots.findIndex(slot => slot === null);
    if (emptySlotIndex !== -1) {
        const moduleIndex = inventoryModules.findIndex(m => m.id === moduleId);
        const moduleToEquip = inventoryModules.splice(moduleIndex, 1)[0];
        aiCoreSlots[emptySlotIndex] = moduleToEquip;

        applyModuleBonuses();
        displayGeneratedModules();
        displayEquippedModules();
    }
}

function unequipModule(slotIndex) {
    if (aiCoreSlots[slotIndex]) {
        const moduleToUnequip = aiCoreSlots.splice(slotIndex, 1, null)[0];
        inventoryModules.push(moduleToUnequip);

        applyModuleBonuses();
        displayGeneratedModules();
        displayEquippedModules();
    }
}

function applyModuleBonuses() {
    // Reset bonuses
    cycleBonusMultiplier = 1.0;
    dataBonusMultiplier = 1.0;
    coreCostMultiplier = 1.0;

    aiCoreSlots.forEach(module => {
        if (module) {
            switch (module.type) {
                case 'Cycle Optimizer':
                    cycleBonusMultiplier += module.bonusValue;
                    break;
                case 'Data Miner':
                    dataBonusMultiplier += module.bonusValue;
                    break;
                case 'Core Efficiency':
                    coreCostMultiplier -= module.bonusValue;
                    break;
            }
        }
    });
}


// UI Update Function
function updateUI() {
    cyclesDisplay.textContent = Math.floor(cycles);
    threadsDisplay.textContent = Math.floor(threads);
    coresDisplay.textContent = Math.floor(cores);
    dataDisplay.textContent = Math.floor(data);
    algorithmsDisplay.textContent = Math.floor(algorithms);

    const currentCoreCost = Math.ceil(coreCost * coreCostMultiplier);
    buyThreadBtn.textContent = `Buy Thread (Cost: ${threadCost} Cycles)`;
    buyCoreBtn.textContent = `Buy Core (Cost: ${currentCoreCost} Cycles)`;
    upgradeManualProcessBtn.textContent = `Manual Process Optimization (Cost: ${manualProcessUpgradeCost} Cycles)`;
    upgradeThreadOptimizationBtn.textContent = `Thread Optimization (Cost: ${threadOptimizationUpgradeCost} Cycles)`;
    upgradeCoreEfficiencyBtn.textContent = `Core Efficiency (Cost: ${coreEfficiencyUpgradeCost} Cycles)`;


    runProcessBtn.disabled = false; // This is always enabled for now
    buyThreadBtn.disabled = cycles < threadCost;
    buyCoreBtn.disabled = cycles < currentCoreCost;
    upgradeManualProcessBtn.disabled = cycles < manualProcessUpgradeCost;
    upgradeThreadOptimizationBtn.disabled = cycles < threadOptimizationUpgradeCost;
    upgradeCoreEfficiencyBtn.disabled = cycles < coreEfficiencyUpgradeCost;
    generateAlgorithmBtn.disabled = data < 10;
    createModuleBtn.disabled = algorithms < 5 || data < 20;
}

// Initial UI update
updateUI();
displayEquippedModules();
