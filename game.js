class Game {
    constructor(nmbPlayers = 3) {
        this.players = []
        this.nmbPlayers = nmbPlayers
        this.deck = new Deck()
        this.pile = []
    }

    set Players(nmbPlayers) {
        for (let i = 0; i < nmbPlayers; i++) {
            const players = new Player()
            this.players.push(players)
        }
    }

    

}