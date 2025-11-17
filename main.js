// Initial game state
let cycles = 0;
let threads = 0;
let cores = 0;

let manualProcessPower = 1;
let threadCost = 10;
let coreCost = 100;

// Upgrade variables
let manualProcessUpgradeCost = 50;
let threadOptimizationUpgradeCost = 200;
let coreEfficiencyUpgradeCost = 500;
let threadProductionMultiplier = 1.0;
let coreProductionMultiplier = 1.0;

// DOM Elements
const cyclesDisplay = document.getElementById('cycles');
const threadsDisplay = document.getElementById('threads');
const coresDisplay = document.getElementById('cores');

const runProcessBtn = document.getElementById('run-process');
const buyThreadBtn = document.getElementById('buy-thread');
const buyCoreBtn = document.getElementById('buy-core');
const upgradeManualProcessBtn = document.getElementById('upgrade-manual-process');
const upgradeThreadOptimizationBtn = document.getElementById('upgrade-thread-optimization');
const upgradeCoreEfficiencyBtn = document.getElementById('upgrade-core-efficiency');


// Game loop - runs every second
setInterval(() => {
    cycles += threads * threadProductionMultiplier;
    threads += cores * coreProductionMultiplier;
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
    if (cycles >= coreCost) {
        cycles -= coreCost;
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


// UI Update Function
function updateUI() {
    cyclesDisplay.textContent = Math.floor(cycles);
    threadsDisplay.textContent = Math.floor(threads);
    coresDisplay.textContent = Math.floor(cores);

    buyThreadBtn.textContent = `Buy Thread (Cost: ${threadCost} Cycles)`;
    buyCoreBtn.textContent = `Buy Core (Cost: ${coreCost} Cycles)`;
    upgradeManualProcessBtn.textContent = `Manual Process Optimization (Cost: ${manualProcessUpgradeCost} Cycles)`;
    upgradeThreadOptimizationBtn.textContent = `Thread Optimization (Cost: ${threadOptimizationUpgradeCost} Cycles)`;
    upgradeCoreEfficiencyBtn.textContent = `Core Efficiency (Cost: ${coreEfficiencyUpgradeCost} Cycles)`;


    runProcessBtn.disabled = false; // This is always enabled for now
    buyThreadBtn.disabled = cycles < threadCost;
    buyCoreBtn.disabled = cycles < coreCost;
    upgradeManualProcessBtn.disabled = cycles < manualProcessUpgradeCost;
    upgradeThreadOptimizationBtn.disabled = cycles < threadOptimizationUpgradeCost;
    upgradeCoreEfficiencyBtn.disabled = cycles < coreEfficiencyUpgradeCost;
}

// Initial UI update
updateUI();
