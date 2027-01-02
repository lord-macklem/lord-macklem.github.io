const interface = new InterfaceManager();

let currentLocation = null;
let totalStrength = 0;
let totalBonus = 0;
let totalLords = 0;
let totalCommons = 0;
let totalVotes = 0;
let townVotes = 0;

let townCount = 0;
let cityCount = 0;
let hasSeniorHeir = false;
let seniorHeirPresent = false;
let hasSoleKing = false;
let soleKingExists = true;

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

//Click on a noble to toggle if it's selected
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

//Change battle location modifier
function changeLocation(location) {
    currentLocation = location;
    updateTotalStrength();
    updateBattleOdds();
}


//PARLIAMENT

function changeTownCount(count) {
    townCount = count;
    updateParliamentStats();
}

function changeCityCount(count) {
    cityCount = count;
    updateParliamentStats();
}

function changeSeniorHeirStatus(status) {
    if (status == 0) {
        //Present
        hasSeniorHeir = true;
        seniorHeirPresent = true;
    } else if (status == 1) {
        //Absent
        hasSeniorHeir = true;
        seniorHeirPresent = false;
    } else {
        //Not Controlled
        hasSeniorHeir = false;
        seniorHeirPresent = false;
    }
    updateParliamentStats();
}

function changeSoleKingStatus(status) {
    if (status == 0) {
        //Controlled
        soleKingExists = true;
        hasSoleKing = true;
    } else if (status == 1) {
        //Not Controlled
        soleKingExists = true;
        hasSoleKing = false;
    } else {
        //Doesn't Exist
        soleKingExists = false;
        hasSoleKing = false;
    }
    updateParliamentStats();
}










function updateStats() {
    updateTotalStrength();
    updateBattleOdds();
    updateParliamentStats();
}

function updateTotalStrength() {
    let s = 0;
    let b = 0;
    for (let noble of nobles) {
        if (noble.isOwned && noble.isSelected) {
            if (currentLocation == null) {
                s += noble.totalStrength;
            } else {
                s += noble.strengthAt(currentLocation);
            }
            b += noble.totalBonus;
        }
    }
    totalStrength = s;
    totalBonus = b;
    interface.updateTotalStrength();
}

function updateBattleOdds() {
    for (let i=0; i<5; i++) {
        battleOddsWin[i] = getRatioStrength(totalStrength, battleOdds[i][0], battleOdds[i][1], false);
        battleOddsLose[i] = getRatioStrength(totalStrength, battleOdds[i][1], battleOdds[i][0], true);
    }
    interface.updateBattleOdds();
}

function updateParliamentStats() {
    let l = 0;
    let c = 0;
    let t = 0;
    //From the King
    if (hasSoleKing) {
        c += 20;
    }
    //From a Senior Heir
    if (hasSeniorHeir) {
        c += 10;
        if (seniorHeirPresent) {
            l += 10;
        }
    }
    //From Nobles
    for (let noble of nobles) {
        if (noble.isOwned) {
            //Lords - noble must be present
            if (noble.isSelected) {
                l += noble.lords;
                for (let crownCard of noble.crownCards) {
                    l += crownCard.lords;
                }
            }
            //Commons apply even if noble is not present
            c += noble.commons;
            for (let crownCard of noble.crownCards) {
                c += crownCard.commons;
                if (crownCard.isWarden) {
                    //Lord Warden's commons votes are considered town votes
                    t += crownCard.commons; 
                }
                if (crownCard.isChancellor && soleKingExists == false) {
                    //Chancellor gets 20 votes if there is no sole king
                    c += 20;
                }
            }
        }
    }
    //From Towns and Cities
    c += townCount * 3;
    t += townCount * 3;
    c += cityCount * 4;

    totalCommons = c;
    totalLords = l;
    townVotes = t;
    totalVotes = c + l;
    interface.updateParliamentStats();
}

function getRatioStrength(strength, r1, r2, roundUp) {
    let enemy = Math.round((strength * r2) / r1);
    if (roundUp) {
        enemy += 9;
    }
    enemy -= enemy % 10;
    return enemy;
}




