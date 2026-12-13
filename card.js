const COLORS = ["Carreau", "Coeur", "Trefle", "Pique"]
const VALUES = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'Valet', 'Dame', 'Roi', 'As']
//const trueValues = [13, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

class Card {
    constructor(color, value) {
        this.Color = color
        this.Value = value
    }

    get Color() {
        return this._color
    }

    get Value() {
        return this._value
    }

    get Name() {
        return this.Value + " de " + this.Color
    }

    /*get trueValue() {
        return trueValues[VALUES.indexOf(this._value)]
    }*/

    set Color(color) {
        if (COLORS.includes(color)) {
            this._color = color;
        }
    }

    set Value(value) {
        if (VALUES.includes(value)) {
            this._value = value;
        }
    }
}

class Deck {
    constructor() {
        this.cards = []
    }

    init() {
        this.cards = []
        
        for (let j = 0; j < COLORS.length; j++) {
            for (let i = 0; i < VALUES.length; i++) {
                const card = new Card(COLORS[j], VALUES[i])
                this.cards.push(card)
            }
        }
    }

    shuffle() {
        this.init()
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
        return ("Deck shuffled !")
    }

    cardNames() {
        const names = []
        for (let i = 0; i < this.cards.length; i++) {
            names.push(this.cards[i].Name)
        }
        return names
    }
}

var deck = new Deck()
console.log(deck.shuffle())
console.log(deck.cardNames())