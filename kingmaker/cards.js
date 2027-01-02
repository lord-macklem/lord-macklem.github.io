




class CrownCard {
    constructor(type, name, strength, bonus, bonusLocation, lords, commons) {
        this.type = type;
        this.name = name;
        this.strength = strength;
        this.bonus = bonus;
        this.bonusLocation = bonusLocation;
        this.lords = lords;
        this.commons = commons;
        this.allocated = false;
        this.noble = null;
        this.isChancellor = false;
        this.isWarden = false;
    }
    get displayString() {
        let string = this.name;
        if (this.strength > 0) {
            string += " " + this.strength;
        }
        if (this.bonus > 0) {
            string += " (+" + this.bonus + ")";
        }
        return string;
    }
    allocate(noble) {
        this.allocated = true;
        this.noble = noble;
    }
    disallocate() {
        this.allocated = false;
        this.noble = null;
    }
}


const chancellor = new CrownCard("office", "Chancellor of England", 50, 0, null, 0, 0);
chancellor.isChancellor = true;
const warden = new CrownCard("office", "Warden of the Cinque Ports", 50, 0, null, 0, 5);
warden.isWarden = true;

const crownCards = [
    //Titles
    new CrownCard("title", "Earl of Kent", 30, 0, null, 0, 1),
    new CrownCard("title", "Earl of Westmorland", 40, 0, null, 0, 1),
    new CrownCard("title", "Earl of Essex", 20, 0, null, 0, 1),
    new CrownCard("title", "Earl of Richmond", 40, 0, null, 0, 1),
    new CrownCard("title", "Earl of Worcester", 30, 0, null, 0, 1),
    new CrownCard("title", "Earl of Wiltshire", 30, 0, null, 0, 1),
    new CrownCard("title", "Duke of Exeter", 20, 0, null, 0, 1),
    new CrownCard("title", "Earl of Salisbury", 30, 0, null, 0, 1),
    
    //Offices
    chancellor,
    new CrownCard("office", "Marshal of England", 100, 0, null, 0, 0),
    new CrownCard("office", "Treasurer of England", 50, 0, null, 0, 0),
    new CrownCard("office", "Steward of the Royal Household", 50, 0, null, 0, 0),
    new CrownCard("office", "Constable of Dover Castle", 50, 0, null, 0, 0),
    new CrownCard("office", "Constable of the Tower", 50, 200, "London", 0, 3),
    new CrownCard("office", "Chancellor of Cornwall", 50, 100, "Devon and Cornwall", 0, 2),
    new CrownCard("office", "Chamberlain of Chester", 50, 200, "Wales", 0, 0),
    new CrownCard("office", "Chancellor of Lancaster", 50, 100, "Conway", 0, 3),
    new CrownCard("office", "Warden of the Marches", 50, 100, "Tees", 0, 2),
    new CrownCard("office", "Lieutenant of Ireland", 50, 200, "Ireland", 0, 0),
    new CrownCard("office", "Captain of Calais", 50, 300, "Calais", 0, 0),
    warden,
    new CrownCard("office", "Admiral of England", 50, 0, null, 0, 0),

    //Mercenaries
    new CrownCard("mercenary", "Burgundian Crossbowmen", 30, 0, null, 0, 0),
    new CrownCard("mercenary", "Burgundian Crossbowmen", 30, 0, null, 0, 0),
    new CrownCard("mercenary", "Flemish Crossbowmen", 20, 0, null, 0, 0),
    new CrownCard("mercenary", "Flemish Crossbowmen", 20, 0, null, 0, 0),
    new CrownCard("mercenary", "Saxons", 10, 0, null, 0, 0),
    new CrownCard("mercenary", "Saxons", 10, 0, null, 0, 0),
    new CrownCard("mercenary", "Scots Archers", 20, 0, null, 0, 0),
    new CrownCard("mercenary", "Scots Archers", 20, 0, null, 0, 0),
    new CrownCard("mercenary", "French Foot Soldiers", 100, 0, null, 0, 0),
    new CrownCard("mercenary", "Scottish Foot Soldiers", 100, 0, null, 0, 0),

    //Bishops
    new CrownCard("bishop", "Archbishop of Canterbury", 0, 0, null, 7, 0),
    new CrownCard("bishop", "Archbishop of York", 0, 30, "Trent", 5, 0),
    new CrownCard("bishop", "Bishop of Durham", 0, 30, "Trent", 4, 0),
    new CrownCard("bishop", "Bishop of Carlisle", 0, 30, "Trent", 3, 0),
    new CrownCard("bishop", "Bishop of Lincoln", 0, 0, null, 2, 0),
    new CrownCard("bishop", "Bishop of Norwich", 0, 0, null, 2, 0),
    
    //Town Cards
    new CrownCard("town", "Bristol", 0, 0, null, 0, 4),
    new CrownCard("town", "Carisbrooke", 0, 0, null, 0, 0),
    new CrownCard("town", "Coventry", 0, 0, null, 0, 0),
    new CrownCard("town", "Ipswich", 0, 0, null, 0, 0),
    new CrownCard("town", "Lancaster", 0, 0, null, 0, 0),
    new CrownCard("town", "Leicester", 0, 0, null, 0, 0),
    new CrownCard("town", "Newcastle", 0, 0, null, 0, 0),
    new CrownCard("town", "Northampton", 0, 0, null, 0, 0),
    new CrownCard("town", "Nottingham", 0, 0, null, 0, 0),
    new CrownCard("town", "Shrewsbury", 0, 0, null, 0, 0),
    new CrownCard("town", "Swansea", 0, 0, null, 0, 0),
    
    //Ship Cards
    new CrownCard("ship", "Le Swan", 0, 0, null, 0, 0),
    new CrownCard("ship", "Le Rose", 0, 0, null, 0, 0),
    new CrownCard("ship", "Le Michael", 0, 0, null, 0, 0),
    new CrownCard("ship", "Le Nicholas", 0, 0, null, 0, 0),
    new CrownCard("ship", "Le Lucas", 0, 0, null, 0, 0),
];

for (let i=0; i<crownCards.length; i++) {
    crownCards[i].index = i;
}


//Make list of all unique locations
let locations = [];
locations.push("None");
for (let crownCard of crownCards) {
    if (crownCard.bonusLocation != null) {
        if (!locations.includes(crownCard.bonusLocation)) {
            locations.push(crownCard.bonusLocation);
        }
    }
}