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
}
