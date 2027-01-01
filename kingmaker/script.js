const interface = new InterfaceManager();

let currentLocation = null;
let totalStrength = 0;
let totalBonus = 0;
let totalLords = 0;
let totalCommons = 0;

const battleOdds = [[5,4], [3,2], [2,1], [3,1], [4,1]];
let battleOddsWin = [0, 0, 0, 0, 0];
let battleOddsLose = [0, 0, 0, 0, 0];

function addNoble(noble) {
    noble.add();
    noble.select();
    updateStats();
    interface.selectNoble(noble);
    interface.updateNoble(noble);
    interface.showNobleTotal(noble);
    interface.showNobleCardStack(noble);
    interface.hideNobleOption(noble);
}

function removeNoble(noble) {
    noble.remove();
    updateStats();
    interface.hideNobleTotal(noble);
    interface.hideNobleCardStack(noble);
    interface.showOrHideCrownCardOptions();
    interface.showNobleOption(noble);
}

function awardCrownCard(noble, crownCard) {
    let index = noble.award(crownCard);
    updateStats();
    interface.updateNoble(noble);
    interface.showOrHideCrownCardOptions();
    interface.addCardToStack(noble, crownCard, index);
}

function revokeCrownCard(noble, crownCard) {
    noble.revoke(crownCard);
    updateStats();
    interface.updateNoble(noble);
    interface.showOrHideCrownCardOptions();
    interface.removeCardFromStack(noble, crownCard);
}

function toggleNobleSelection(noble) {
    if (noble.isSelected) {
        noble.deselect();
        interface.deselectNoble(noble);
    } else {
        noble.select();
        interface.selectNoble(noble);
    }
    updateStats();
}





function changeLocation(location) {
    currentLocation = location;
    updateStats();
}

function updateStats() {
    let s = 0;
    let b = 0;
    let l = 0;
    let c = 0;
    for (let noble of nobles) {
        if (noble.isOwned) {
            if (noble.isSelected) {
                if (currentLocation == null) {
                    s += noble.totalStrength;
                } else {
                    s += noble.strengthAt(currentLocation);
                }
                b += noble.totalBonus;
                l += noble.lords;
                for (let crownCard of noble.crownCards) {
                    l += crownCard.lords;
                }
            }
            //Nobles get to vote in the commons
            c += noble.commons;
            for (let crownCard of noble.crownCards) {
                c += crownCard.commons;
            }
        }
    }
    totalStrength = s;
    totalBonus = b;
    totalLords = l;
    totalCommons = c;
    interface.updateStats();
    updateBattleOdds();
}

function updateBattleOdds() {
    for (let i=0; i<5; i++) {
        battleOddsWin[i] = getRatioStrength(totalStrength, battleOdds[i][0], battleOdds[i][1], false);
        battleOddsLose[i] = getRatioStrength(totalStrength, battleOdds[i][1], battleOdds[i][0], true);
    }
    interface.updateBattleOdds();
}


function getRatioStrength(strength, r1, r2, roundUp) {
    let enemy = Math.round((strength * r2) / r1);
    if (roundUp) {
        enemy += 9;
    }
    enemy -= enemy % 10;
    return enemy;
}




