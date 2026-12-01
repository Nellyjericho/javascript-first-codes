// function without parameters and return value
function square(){
    let num = 7
    let square = num * num
    console.log(square)
}
square()

// to add numbers
function addTwoNumbers(){
    let numOne = 10
    let numTwo = 20
    let sum = numOne + numTwo
    console.log(sum)
}
addTwoNumbers()

// function returning a value
function printFullName(){
    let firstName = 'Asabeneh'
    let lastName = 'Yetayeh'
    let space = ' '
    let fullName = firstName + space + lastName
    return fullName
}
console.log (printFullName())

function addTwoNumbers(){
    let numOne = 10
    let numTwo = 20
    let sum = numOne + numTwo
    return sum
}
console.log(addTwoNumbers())

// function with parameters
function areaOfCircle(r){
    let area = Math.PI * r * r
    return area
}
console.log(areaOfCircle(7))

function sq(num){
    return num * num
}
console.log(sq(7))