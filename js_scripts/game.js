class Game {
    constructor(nmbPlayers = 3) {
        this.nmbPlayers = nmbPlayers
        this.deck = new Deck()
        this.pile = []
    }

    createPlayers() {
        this.players = []

        for (let i = 0; i < this.nmbPlayers; i++) {
            const players = new Player(`Joueur ${i + 1}`, i + 1)
            this.players.push(players)
        }
    }

    distrib() {
        let nmbCards = Math.floor(this.deck.cards.length / this.nmbPlayers)
        for (let i = 0; i < nmbCards; i++) {
            for (let j = 0; j < this.nmbPlayers; j++) {
                this.players[j].hand.push(this.deck.cards.splice(0, 1)[0])
            }
        }
    }

    findStartingPlayer() {
        for(let i = 0; i < this.players.length; i++) {
            if(this.players[i].isStarting()) {
                this.currentPlayerIndex = i
                return this.players[i].name
            }
        }
    }

    nextPlayer() {
        this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length
        return this.players[this.currentPlayerIndex]
    }

}

var game = new Game(6)
game.deck.shuffle()
console.log(game.deck.cardNames(game.deck.cards))
game.createPlayers()
game.distrib()
game.players[0].afficheMain()
