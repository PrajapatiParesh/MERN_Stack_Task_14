// Take 5 random number between 1 to 200.
for(let i = 1; i <= 5; i++)
{
    const number = Math.floor(Math.random() * 200) + 1;
    
    // Print Number
    console.log("Number :-", number);
    console.log("Sum of first", number, "is:", SumOfFirstNNumbers(number));
    PrintTableOfNumber(number);
    console.log("Sum of its digits: ",SumOfDigits(number));
    console.log("Is it an Armstrong number?", IsArmstrongNumber(number) ? "Yes" : "No");
    console.log("Is it a Prime number:", IsPrimeNumber(number) ?  "Yes" : "No");
    console.log("Factors: ", findFactorsOfNumber(number));
    console.log("======================================================================================");
    
}


// Function to find sum of first n numbers
function SumOfFirstNNumbers(num){
    return (num*(num + 1))/2;
} 

// Function to print table of number
function PrintTableOfNumber(num){
    console.log("Table of : ", num);
    
    for(let i = 1; i <= 10; i++)
    {
        console.log(num + " * " + i + " = ", num*i);        
    }
}

// Function to find sum of digits
function SumOfDigits(num)
{
    let sum = 0;
    while(num > 0)
    {
        if(num % 10 === 0){
            break;
        }

        sum += num % 10;
        num -= num % 10; 
        num /= 10;
    }
    return sum;
}


// Function to check the Number is Armstrong number or not
function IsArmstrongNumber(num){
    let numLength = String(num).length;
    let sumOfNumbers = 0;
    let tempNumber = num;
    while(tempNumber > 0)
    {
        if(tempNumber % 10 === 0){
            break;
        }

        sumOfNumbers += (tempNumber % 10)**numLength;
        tempNumber -= tempNumber % 10; 
        tempNumber /= 10;
    }

    return num === sumOfNumbers;
}

// Function to check the number is Prime number or not
function IsPrimeNumber(num){
    if(num < 1)
        return false;

    if(num === 2 || num === 3)
        return false;

    if(num % 2 === 0 || num % 3 === 0)
        return false;

    for(let i = 5 ; i*i <= num ; i+=6)
    {
        if(num % i === 0 || num % (i + 2) === 0)
            return false;
    }

    return true;
}

// Find Factors of number
function findFactorsOfNumber(num){    
    let factors = [];
    factors.push(num)
    let i = 2;
    while(num > 1){
        if(num % i === 0){
            num /= i;
            factors.push(num);
        }
        else{
            i+=1;
        }
    }

    return factors.reverse().join(",");
}