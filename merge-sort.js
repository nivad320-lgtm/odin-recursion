const mergeSorts = (arr) => {
    let sorted = [];
    if(arr.length <= 1) { // base Case
        sorted.push(...arr);
        return sorted
    }

    // split array in half
    let halfLength = Math.floor(arr.length / 2)
    let arrayLeftHalf = arr.slice(0, halfLength)
    let arrayRightHalf = arr.slice(halfLength, arr.length)
    

    // Sort Left
    let sortedLeft = mergeSorts(arrayLeftHalf)
    
    // Sort Right
    let sortedRight = mergeSorts(arrayRightHalf)

    // Merge Sort Halves
    let leftIndex = 0;
    let rightIndex = 0;
    while(sortedLeft.length !== leftIndex && sortedRight.length !== rightIndex) {
        if (sortedLeft[leftIndex] <= sortedRight[rightIndex]) {
            sorted.push(sortedLeft[leftIndex]);
            leftIndex+=1
        } else if (sortedLeft[leftIndex] >= sortedRight[rightIndex]) {
            sorted.push(sortedRight[rightIndex]);
            rightIndex+=1
        } 
    }

    sorted.push(...sortedRight.slice(rightIndex))
    sorted.push(...sortedLeft.slice(leftIndex))
    return sorted
}




console.log(mergeSorts([1,2,3,3]))
// console.log([arrayLeftHalf, arrayRightHalf])