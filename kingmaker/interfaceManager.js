//Cache DOM

const noblesList = document.getElementById("nobles-list");

const totalStrengthDiv = document.getElementById("total-strength");
const bonusStrengthDiv = document.getElementById("bonus-strength");
const bonusStrengthWrapperDiv = document.getElementById("bonus-wrapper");

const locationSelection = document.getElementById("location-select");

const battleOddsWinRow = document.getElementById("battle-odds-win");
const battleOddsLoseRow = document.getElementById("battle-odds-lose");

const lordsDiv = document.getElementById("lords");
const commonsDiv = document.getElementById("commons");
const totalVotesDiv = document.getElementById("total-votes");
const townVotesDiv = document.getElementById("town-votes");

const townsSelect = document.getElementById("towns-select");
const citiesSelect = document.getElementById("cities-select");
const seniorHeirSelect = document.getElementById("senior-heir-select");
const soleKingSelect = document.getElementById("sole-king-select");

const nobleSelection = document.getElementById("noble-select");
const cardStacks = document.getElementById("card-stacks");



//Interface Manager
class InterfaceManager {

    constructor() {
        //Pre-built noble selector actually selects nobles
        nobleSelection.addEventListener("change", (event) => {
            const nobleIndex = nobleSelection.selectedIndex - 1;
            const noble = nobles[nobleIndex];
            addNoble(noble);
            nobleSelection.selectedIndex = 0;
        });
        //Build hidden noble elements
        for (let i=0; i<nobles.length; i++) {
            this.addNobleSelectOption(nobles[i]);
            this.addNobleDiv(nobles[i]);
            this.addNobleCardStackDiv(nobles[i]);
        }
        //Location Modifier drop-down
        this.addLocationSelectOptions();
        //Parliament drop-downs
        this.addParliamentOptions();
        //Build hidden crown card selection options
        this.addCrownCardSelectOptions();
        this.showOrHideCrownCardOptions();
    }

    //Initialisation Functions
    

    //Option to add noble
    addNobleSelectOption(noble) {
        let nobleDiv = document.createElement("option");
        nobleDiv.id = "nobleoption-"+noble.id;
        let nobleImg = document.createElement("img");
        nobleImg.src = noble.imgurl;
        nobleDiv.appendChild(nobleImg);
        let nobleName = document.createTextNode(noble.selectionName);
        nobleDiv.appendChild(nobleName);
        nobleSelection.appendChild(nobleDiv);
    }

    //Noble div (displaying coat of arms, name, strength)
    addNobleDiv(noble) {
        var nobleDiv = document.createElement("div");
        nobleDiv.style.display = "none";
        nobleDiv.className = "noble";
        nobleDiv.id = noble.id;
        //Coat of Arms
        var nobleImage = document.createElement("img");
        nobleImage.src = noble.imgurl;
        nobleDiv.appendChild(nobleImage);
        //Name
        var nobleName = document.createElement("h1");
        nobleName.innerText = noble.name;
        if (noble.name.length > 10) {
            nobleName.className = "thin";
        }
        nobleDiv.appendChild(nobleName);
        //Strength Total
        var nobleTotal = document.createElement("p");
        nobleTotal.className = "total"
        nobleTotal.innerText = "0";
        nobleDiv.appendChild(nobleTotal);
        //List of Bonus Strengths
        var nobleBonusList = document.createElement("div");
        nobleBonusList.className = "bonus-list";
        nobleBonusList.id = noble.id+"-bonuslist";
        nobleDiv.appendChild(nobleBonusList);

        noblesList.appendChild(nobleDiv);
        nobleDiv.addEventListener("click", () => {
            toggleNobleSelection(noble);
        });
    }

    addNobleCardStackDiv(noble) {
        //Stack Div
        let stackDiv = document.createElement("div");
        stackDiv.id = noble.id+"-cardstack";
        stackDiv.style.display = "none";
        stackDiv.className = "card-stack";
        
        //Wrapper for Noble & built-in Title Card
        let nobleCardWrapper = document.createElement("div");
        
        //Noble Card
        let nobleCardDiv = document.createElement("div");
        nobleCardDiv.className = "card noble-card";
        nobleCardDiv.innerText = noble.name+" "+noble.strength;
        
        //X Button for Noble Card
        let nobleCardX = document.createElement("span");
        nobleCardX.className = "card-x";
        nobleCardX.innerText = "X";
        nobleCardX.addEventListener("click", () => {
            removeNoble(noble);
        });
        nobleCardDiv.appendChild(nobleCardX);
        nobleCardWrapper.appendChild(nobleCardDiv);
        
        //Built-in Title Card (if applicable)
        if (noble.title != null) {
            let titleDiv = document.createElement("div");
            titleDiv.className = "card title-card";
            titleDiv.innerText = noble.title;
            nobleCardWrapper.appendChild(titleDiv);
        }
        stackDiv.appendChild(nobleCardWrapper);
        
        //Container for awarded Crown Cards
        let crownCardContainer = document.createElement("div");
        crownCardContainer.id = noble.id+"-crowncardcontainer";
        stackDiv.appendChild(crownCardContainer);

        //Drop-down selector for new Crown Cards
        let crownCardSelector = document.createElement("select");
        crownCardSelector.id = noble.id+"-crowncardselector";
        crownCardSelector.className = "crown-card-selector";
        let defaultOption = document.createElement("option");
        defaultOption.innerText = "Award Crown Card";
        defaultOption.style.display = "none";
        crownCardSelector.appendChild(defaultOption);
        stackDiv.appendChild(crownCardSelector);

        crownCardSelector.addEventListener("change", (event) => {
            let crownCard = crownCards[event.target.selectedIndex-1];
            awardCrownCard(noble, crownCard);
            event.target.selectedIndex = 0;
        });

        cardStacks.appendChild(stackDiv);
    }

    addLocationSelectOptions() {
        for (let location of locations) {
            let locationOption = document.createElement("option");
            locationOption.innerText = location;
            locationSelection.appendChild(locationOption);
        }
        locationSelection.addEventListener("change", (event) => {
            let location = locations[event.target.selectedIndex];
            if (event.target.selectedIndex == 0) {
                location = null;
            }
            changeLocation(location);
        });
    }

    addParliamentOptions() {
        //Options already exist, just add event listeners here
        townsSelect.addEventListener("change", (event) => {
            let count = event.target.selectedIndex;
            changeTownCount(count);
        });
        citiesSelect.addEventListener("change", (event) => {
            let count = event.target.selectedIndex;
            changeCityCount(count);
        });
        seniorHeirSelect.addEventListener("change", (event) => {
            let status = event.target.selectedIndex;
            changeSeniorHeirStatus(status);
        });
        soleKingSelect.addEventListener("change", (event) => {
            let status = event.target.selectedIndex;
            changeSoleKingStatus(status);
        });
    }

    addCrownCardSelectOptions() {
        for (let noble of nobles) {
            const crownCardSelector = document.getElementById(noble.id+"-crowncardselector");
            for (let i=0; i<crownCards.length; i++) {
                let crownCard = crownCards[i];
                let cardOption = document.createElement("option");
                cardOption.id = noble.id+"-cardoption-"+crownCard.index;
                cardOption.className = crownCard.type+"-card";
                cardOption.innerText = crownCard.displayString;
                crownCardSelector.appendChild(cardOption);
            }
        }
    }






    //Other Functions

    //Add a blank bonus troop strength to noble div
    addNobleBonus(noble) {
        let bonusList = document.getElementById(noble.id+"-bonuslist");
        let bonusElem = document.createElement("p");
        bonusElem.className = "bonus";
        let bonusValue = document.createElement("span");
        bonusValue.className = "value";
        bonusElem.appendChild(bonusValue);
        let bonusLocation = document.createElement("span");
        bonusLocation.className = "location";
        bonusElem.appendChild(bonusLocation);
        bonusList.appendChild(bonusElem);
    }

    //Update noble bonus strengths
    updateNobleBonuses(noble) {
        let bonusListElem = document.getElementById(noble.id+"-bonuslist");
        let bonusList = noble.bonusList;

        let diff = bonusList.length - bonusListElem.children.length;
        if (diff > 0) {
            for (let i=0; i<diff; i++) {
                this.addNobleBonus(noble);
            }
        }
        let bonusElems = bonusListElem.children;
        for (let i=0; i<bonusElems.length; i++) {
            let bonusElem = bonusElems[i];
            if (i < bonusList.length) {
                //Strength value
                bonusElem.children[0].innerText = bonusList[i][1];
                //Bonus location
                //TODO localize these!
                bonusElem.children[1].innerText = " "+bonusList[i][0];
            } else {
                //Minimise surplus elements instead of deleting them, it's not worth the hassle
                bonusElem.children[0].innerText = "";
                bonusElem.children[1].innerText = "";
            }
        }
    }

    //Add a crown card to a noble's card stack
    addCardToStack(noble, crownCard, index) {
        let cardDiv = document.createElement("div");
        cardDiv.className = "card "+crownCard.type+"-card";
        cardDiv.id = noble.id+"-crowncard-"+crownCard.index;
        cardDiv.innerText = crownCard.displayString;
        let cardX = document.createElement("span");
        cardX.className = "card-x";
        cardX.innerText = "X";
        cardX.addEventListener("click", () => {
            revokeCrownCard(noble, crownCard);
        });
        cardDiv.appendChild(cardX);
        const cardContainerDiv = document.getElementById(noble.id+"-crowncardcontainer");
        let children = cardContainerDiv.children;
        if (index < children.length) {
            let childToDisplace = children[index];
            childToDisplace.insertAdjacentElement('beforebegin', cardDiv);
        } else {
            cardContainerDiv.appendChild(cardDiv);
        }
    }

    //Remove a crown card from a noble's card stack
    removeCardFromStack(noble, crownCard) {
        let cardElem = document.getElementById(noble.id+"-crowncard-"+crownCard.index);
        cardElem.remove();
    }

    
    //Show or hide a noble's main div (total strength)
    showNobleTotal(noble) {
        const nobleDiv = document.getElementById(noble.id);
        nobleDiv.style.display = "inline-block";
    }
    hideNobleTotal(noble) {
        const nobleDiv = document.getElementById(noble.id);
        nobleDiv.style.display = "none";
    }


    //Select or deselect a noble
    selectNoble(noble) {
        const nobleDiv = document.getElementById(noble.id);
        nobleDiv.style.opacity = 1;
    }
    deselectNoble(noble) {
        const nobleDiv = document.getElementById(noble.id);
        nobleDiv.style.opacity = 0.3;
    }
    

    //Show or hide a noble's card stack
    showNobleCardStack(noble) {
        const nobleCardStackDiv = document.getElementById(noble.id+"-cardstack");
        nobleCardStackDiv.style.display = "inline-block";
    }
    hideNobleCardStack(noble) {
        const nobleCardStackDiv = document.getElementById(noble.id+"-cardstack");
        nobleCardStackDiv.style.display = "none";
        //Remove cards
        const nobleCardContainer = document.getElementById(noble.id+"-crowncardcontainer");
        while (nobleCardContainer.firstChild) {
            nobleCardContainer.lastChild.remove();
        }
    }

    //Show or hide a noble's option in the "add new noble" drop-down box
    showNobleOption(noble) {
        const nobleOptionDiv = document.getElementById("nobleoption-"+noble.id);
        nobleOptionDiv.style.display = "block";
    }
    hideNobleOption(noble) {
        const nobleOptionDiv = document.getElementById("nobleoption-"+noble.id);
        nobleOptionDiv.style.display = "none";
    }

    //Show or hide crown cards in the "add crown card" drop-down for each noble, according to whether they can be awarded
    showOrHideCrownCardOptions() {
        for (let noble of nobles) {
            for (let crownCard of crownCards) {
                let selectOptionElem = document.getElementById(noble.id+"-cardoption-"+crownCard.index);
                if (noble.canBeAwarded(crownCard)) {
                    selectOptionElem.style.display = "block";
                } else {
                    selectOptionElem.style.display = "none";
                }
            }
        }
    }

    //Update a noble's total strength and bonuses
    updateNoble(noble) {
        const nobleDiv = document.getElementById(noble.id);
        const strengthDiv = nobleDiv.children[2];
        strengthDiv.innerText = noble.totalStrength;
        this.updateNobleBonuses(noble);
    }

    //Update total strength
    updateTotalStrength() {
        totalStrengthDiv.innerText = totalStrength;
        if (totalBonus > 0 && currentLocation == null) {
            bonusStrengthWrapperDiv.style.display = "inline";
        } else {
            bonusStrengthWrapperDiv.style.display = "none";
        }
        bonusStrengthDiv.innerText = totalBonus;
    }

    //Update battle odds table
    updateBattleOdds() {
        let winTDs = battleOddsWinRow.children;
        let loseTDs = battleOddsLoseRow.children;
        for (let i=0; i<5; i++) {
            winTDs[i+1].innerText = battleOddsWin[i] + ((battleOddsWin[i] == 0) ? "" : "-");
            loseTDs[i+1].innerText = battleOddsLose[i] + ((battleOddsLose[i] == 0) ? "" : "+");
        }
    }

    //Update Parliament vote stats
    updateParliamentStats() {
        lordsDiv.innerText = totalLords;
        commonsDiv.innerText = totalCommons;
        totalVotesDiv.innerText = totalVotes;
        townVotesDiv.innerText = townVotes;
    }

}