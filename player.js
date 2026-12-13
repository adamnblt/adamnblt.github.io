class Player {
    constructor(name) {
        this.name = name
        this.main = []
    }

    init() {
        let nmbCards = deck.cards.length / game.nmbPlayers
        for (let i = 0; i < nmbCards; i++) {
            this.main.push(deck.cards.pop())
        }
    }

    isStarting() {
        if (this.main.includes(deck.cards.find((c) => c.Value === "Dame" && c.Color === "Coeur"))) {
            return true
        }
        return false
    }

    poserCarte(card) {
        const pose = prompt("Quelle carte voulez-vous poser ?")
        if (pose) {
            const cardIndex = this.main.findIndex((c) => c.Name === pose)
            if (cardIndex !== -1) {
                game.pile.push(this.main.pop(cardIndex))
            }
        }
    }

}