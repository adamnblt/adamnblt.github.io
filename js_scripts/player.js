class Player {
    constructor(name, id) {
        this.name = name
        this.id = id
        this.hand = []
        this.hasPassed = false
        this.isStarting = false
    }

    isStarting() {
        return this.hand.some(
            c => c.Value === "Dame" && c.Color === "Coeur"
        )
    }

    isFinished() {
        return this.hand.length === 0
    }

    pass() {
        this.hasPassed = true
    }

    poserCarte(card) {
        const pose = prompt("Quelle carte voulez-vous poser ?")
        if (pose) {
            const cardIndex = this.hand.findIndex((c) => c.Name === pose)
            if (cardIndex !== -1) {
                const card = this.hand.splice(cardIndex, 1)[0]
                game.pile.push(card)
            }
        }
    }

    afficheMain() {
        console.log(game.deck.cardNames(this.hand))
    }

    trierMain() {
        this.hand.sort((a, b) => {
            return a.trueValue - b.trueValue
        })
    }
}
