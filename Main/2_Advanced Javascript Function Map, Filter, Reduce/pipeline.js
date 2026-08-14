let players = [
    { age: 5,  score: 70 },
    { age: 10, score: 80 },
    { age: 18, score: 90 },
    { age: 19, score: 85 },
    { age: 21, score: 70 },
    { age: 30, score: 60 },
]

console.log(players)

function addScore(score, players) {
    return players.map(player => ({
        ...player,
        score : player.score + score
    }))
}

function filterAge(age, players){
    return players.filter(e => e.age >= age)
}

function totalScore(players){
    return players.reduce((acc,cur) => acc + cur.score, 0)
}

console.log(addScore(10, players))
console.log(filterAge(18, players))
console.log(totalScore(players))

const A = addScore(5, players)
const B = filterAge(19, A)
console.log(totalScore(B))
