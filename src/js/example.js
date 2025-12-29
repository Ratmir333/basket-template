function example(target, numbers) {
    return numbers.find(number => {
        return number === target
    })
}


console.log(example(3, [1, 2, 3, 4, 5]))