//Required abilities of a calculator
//accept user inputs of number, operator and another number
//should accept decimal numbers
//recognize inputs and perform calculations
//return a result



//optional features
//should accept longer arithmetic operations
//display all inputs as it is being entered
//store previous total as part of next operation
//clear button should clear all entries
//should prevent invalid inputs(operators next to each other, two decimal points)

const keys = document.querySelector('.calculatorButton');
    keys.addEventListener('click', event => {
    const {target} = event;
    const {value} = target;
    if(!target.matches('button')){
        return;
    }else{
        //pass to parse method
        //console.log(value)
    }
})

const calculator = {
    displayText: '0',
    prevTotal: null,
}
