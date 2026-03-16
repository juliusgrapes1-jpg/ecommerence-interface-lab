// Lab 4: Problem 1 - Strict Type Checker
function checkVariable(input) {
    switch (typeof input) {
        case "string": return "string"
        case "number": return "number"
        case "boolean": return "boolean"
        case "bigint": return "bigint"
        case "undefined": return "undefined"
        case "object": return "object" // includes null
        default: return "unknown"
    }
}

// Lab 4: Problem 2 - Secure ID Generator
function generateIDs(count) {
    const ids = []
    for (let i = 0; i < count; i++) {
        if (i === 5) continue
        ids.push(`ID-${i}`)
    }
    return ids
}

// Lab 4: Problem 3 - Functional Sum
function calculateTotal(...numbers) {
    if (!numbers.every(n => typeof n === "number")) {
        throw new TypeError("Invalid input: All arguments must be numbers")
    }
    return numbers.reduce((sum, n) => sum + n, 0)
}

// Lab 4: Problem 4 - Leaderboard Filter
function getTopScorers(playerList) {
    return playerList
        .filter(p => p.score > 8)
        .map(p => p.name)
        .join(", ")
}

// Lab 4: Problem 5 - Private Inventory Class
class Item {
    #discount = 0.1
    constructor(name, price) {
        this.name = name
        this.price = price
    }
    get finalPrice() {
        return this.price - (this.price * this.#discount)
    }
}

// Lab 4: Problem 6 - Robust Division
function safeDivide(a, b) {
    try {
        if (b === 0) throw new Error("Cannot divide by zero")
        return a / b
    } catch (error) {
        return error.message
    } finally {
        console.log("Operation attempted")
    }
}

// Lab 4: Test Outputs
console.log("Problem 1:", checkVariable("Hello")) 
console.log("Problem 2:", generateIDs(7))         
console.log("Problem 3:", calculateTotal(2, 5, 3)) 

const players = [
    {name: "Bob", score: 10},
    {name: "Stuart", score: 5},
    {name: "Kevin", score: 9}
]
console.log("Problem 4:", getTopScorers(players))

const apple = new Item("Apple", 100)
console.log("Problem 5:", apple.finalPrice)     

console.log("Problem 6:", safeDivide(10, 2))      
console.log("Problem 6:", safeDivide(10, 0))      
