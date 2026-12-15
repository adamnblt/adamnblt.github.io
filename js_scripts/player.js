class Player {
    constructor(name, id) {
        this.name = name
        this.id = id
        this.hand = []
    }

    isStarting() {
        return this.hand.some(
            c => c.Value === "Dame" && c.Color === "Coeur"
        )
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

}
