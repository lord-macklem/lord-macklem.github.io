const interface = new InterfaceManager();

let currentLocation = "None";

function addNoble(noble) {
    noble.add();
    noble.select();
    interface.selectNoble(noble);
    interface.updateNoble(noble);
    interface.updateStats();
    interface.showNobleTotal(noble);
    interface.showNobleCardStack(noble);
    interface.hideNobleOption(noble);
}

function removeNoble(noble) {
    noble.remove();
    interface.updateStats();
    interface.hideNobleTotal(noble);
    interface.hideNobleCardStack(noble);
    interface.showOrHideCrownCardOptions();
    interface.showNobleOption(noble);
}

function awardCrownCard(noble, crownCard) {
    let index = noble.award(crownCard);
    interface.updateNoble(noble);
    interface.updateStats();
    interface.showOrHideCrownCardOptions();
    interface.addCardToStack(noble, crownCard, index);
}

function revokeCrownCard(noble, crownCard) {
    noble.revoke(crownCard);
    interface.updateNoble(noble);
    interface.updateStats();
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
    interface.updateStats();
}

function changeLocation(location) {
    currentLocation = location;
    interface.updateStats();
}


//Make preset elements interactive





