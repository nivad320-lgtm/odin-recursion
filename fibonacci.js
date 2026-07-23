// Iteration version of fibonacci
const fibs = (n) => {

    let arr = []
    for (let i = 0; i < n; i++) {
        if (i === 0) {
             arr.push(0)
        } else if (i === 1) {
             arr.push(1)
        } else 
        arr.push(arr[arr.length-2]+arr[arr.length-1])
    }
    return arr
}

// Recursive version
const fibsRec = (n) => {
    console.log("This is printed Recursively")
    if (n <= 0) {
        return []
    }
    if (n === 1) {
        return [0]
    }
    if (n === 2) {
        return [0,1]
    } else {
        let previous = fibsRec(n-1)
        previous.push(previous.at(-1)+previous.at(-2))
        return previous }
    }

console.log(fibsRec(8))