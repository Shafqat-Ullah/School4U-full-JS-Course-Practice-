// 
// 

// let theme = "light";
// let color = prompt("Enter the color name that you want to select them for your side ,(white,black,green)");
// if (theme===`light`){
//     color = 'white'
//     console.log(color);
    
// }
// else if(theme === 'dark' ){
//     color = 'black'
//     console.log(color);
    
// }
// else if (theme === 'green' ){
//     color='green';
//     console.log(color);
    
// }else{
//     console.log("invalid Color try Again")
    
// }

// let num1 = +prompt("Enter The num1 ");
// let num2 = +prompt("enter the num2 ");
// console.log(`The * of num1 and num2 ${num1*num2}\ the + of num1 and num2 ${num1 +num2} \ the - of num1 and num2 is ${num1-num2}\the dev / of num1 and num2 is ${num1/num2}`);




// let color = "light";
// let theme = prompt("Enter the name of the color for your theme (light ,dark , green)")
// if (theme === "light"){
//     color =`white`
// }else if (theme=== 'dark'){
//     color = "black"
// }else if (theme === 'green'){
//     color = 'green'
// }else{

//     console.log('invalid color');
    
// }
// if (theme!=='light' &&theme!=='dark'&&theme!=="green"){
//     console.log('invalid color selection');
    
// }
//    else 
// {
//         console.log(`your select them is ${theme} and color is :${color}`);
    
// }

// - Find the smallest of three numbers. Numbers are given by the user
// let num1 = +prompt("Enter the value of num1 to find the smallest number")
// let num2 = +prompt("Enter the value of num2 to find the smallest number")
// let num3 = +prompt("Enter the value of num3 to find the smallest number")
// if(num1<num2&&num1<num3){
//     console.log('the smallest number is num1');
    
// }else if (num2<num1 &&num2<num3){
//     console.log('The smallest number is num2');
    
// }else{
//     console.log('smallest number is num3');
    
// }


// Write a program to manage Role-Based Access Control
// Given a user role ("admin", "editor", "viewer")
// let userRoll ="Admain";
// switch(userRoll){
//     case "Admain":
//         console.log("full access");
//         break;
//         case "editor":
//             console.log("editor access");
//             break;
//             case "viewer":
//                 console.log("read only");
//                 break;
//                 default:
//                 console.log("invalid roll");
                
                
            
        
// }
// let num = 35;
// if(num % 3 === 0 && num %5 ===0){
//     console.log("fizzbuzz");
    
// }else if (num % 3 ===0 ){
//     console.log("pizz");
    
// }else if (num % 5 ===0){
//     console.log("buzz");
    
// }
// else{
//     console.log("neither divisible by 3 nor by 5");
    
// }



// Q.5- Create a simple calculator. Take two numbers and an operator (+, -, *, /) and calculate the result using switch.
// let num1 = 20;
// let num2 = 40;
// let operator = "*"
// switch(operator){
//     case "+":
//         console.log("The sum of num1 and num2 :",num1 +num2);
//         break;
//         case "*":
//             console.log("The * of num1 and num2 :",num1 *num2);
//             break;
//             case "/":
//                 console.log("The / of num1 and num2 :",num1/num2);
//                 break;
//                 case ("-"):
//                     console.log( "The - of num1 and num2 :",num1 - num2);
//                     break;
//                     default:
//                         console.log("invalid operator");
                        
                    
                
            
        
// }

// Create a simple ATM program. 
// User can choose:
// 1. Check Balance
// 2. Deposit
// 3. Withdraw
// 4. Exit
// Note that in case of “Deposit” if deposit amount is less than 1Rs produce error otherwise deposit the amount and show 
// the message with a new balance. And in case of “Withdraw” if withdraw amount is greater than balance then or less 
// than 1Rs then produce error otherwise withdraw amount and show remaining balance.
// let totalBalance = 10000;
// let userChoice = +prompt("Enter You Choice 1[check balance ] 2[deposit]3[withdraw]4[exit]")
// if (userChoice === 1){
//     console.log("your total balance",totalBalance);
    
// }else  if (userChoice === 2){
//    let deposit =  +prompt("Enter YOUr deposit amount ");
//     if (deposit>0){
//         totalBalance+=deposit;
//             console.log("deposit Successfull!");

//         console.log( "your current balance is ",totalBalance);
        
//     }
//     else {
//         console.log("Please enter valid amount");
        
//     }
// } else if (userChoice === 3){
//     let withdraw = +prompt("please enter the amount that you want to withdraw");
//    if (withdraw >0 &&withdraw< totalBalance){
//     totalBalance -= withdraw;
//     console.log("withdraw Successfull!");
    
//             console.log( "your current balance is ",totalBalance);

//    }
//    else{
//     console.log("please enter  a valid withdraw amount");
    
//    }
    
// }
// else {
//     console.log("Thanks for comming");
    
// }



// ........Switch Statement...........
// let color = 'green';
// switch(color){
//     case 'yellow':
//     console.log('ready');
//     break;
//     case 'red':
//     console.log('stop');
//     break ;
//     case 'green':
//         console.log('go');
//         break;
//         default:
//         console.log('invalid color');

    
// }

// Scenario: A website gives discounts based on the total shopping cart amount.

// Question:
// Write a program where:

// If the cart value is less than $50, no discount is applied.
// If the cart value is between $50 and $100, apply a 10% discount.
// If the cart value is more than $100, apply a 20% discount.
// Display the final cart total after the discount.

// let  cardValue = 100;
//  if(cardValue<50){
//     console.log("No discount applied. Final cart total: $", cardValue);
//  }else if (cardValue>= 50 && cardValue<=100){
//     let discount = cardValue * 0.10;
//     let finalTotal = cardValue - discount;
//     console.log("10% discount applied. Final cart total: $", finalTotal);   


//  }
//  else if (cardValue>100){
//     let discount = cardValue * 0.20;
//     let finalTotal = cardValue - discount;
//     console.log("20% discount applied. Final cart total: $", finalTotal);   
//  }
//  else{
//     console.log("Invalid cart value");
//  }


// Scenario: On a video-streaming platform, verify user access to premium content.

// Question:
// Write a program to check if a user has a valid subscription. If the user has a subscription,

// If "premium", display "Access to all content".
// If "standard", display "Access to limited content".
// If the user doesn't have a subscription, display "Please subscribe to access content.".
//  let hasSubscribation = true;
//  let subscribationType = "premium";
//  if(hasSubscribation) {
//     if(subscribationType === "premium"){
//         console.log("Access to all content");
//     }       
//    else if(subscribationType === "standard"){
//         console.log("Access to limited content");
//     }
//     else{
//         console.log("Please subscribe to access content.");
//     }
    
//  }





// Q1Give choice to the user to select theme color and set the selected theme color and console it.

// let theme = 'green';
// // let theme = prompt("Enter the theme color (light, dark, green)");
// if(theme === 'light'){
//     console.log("Selected theme color is light");
// }else if(theme === 'dark'){
//     console.log("Selected theme color is dark");
// }else if(theme === 'green'){
//     console.log("Selected theme color is green");
// }   else{
//     console.log("Invalid theme color selected");
// }


// Q2Find the smallest of three numbers. Numbers are given by the user.

// let num1 = +prompt("Enter the first number:");
// let num2 = +prompt("Enter the second number:");
// let num3 = +prompt("Enter the third number:");  
// if(num1<num2 && num2<num3){
//     console.log("num1 is lass then",num1)
// }else if(num2<num1&& num2<num3){
//     console.log("num2 is lees then",num2)
// }else{
//     console.log("num3 is less then",num3)
// }

// Q.3- Write a program to manage Role-Based Access Control
// Given a user role ("admin", "editor", "viewer"):
// Admin: full access
// Editor: edit access
// Viewer: read-only
// Any other: no access
// Use switch.

// let userRole = prompt("Enter your role (admin, editor, viewer):");
// switch(userRole){
//     case 'admin':
//         console.log('full access')
//         break;
//         case 'editor':
//             console.log('edit access')
//             break;
//             case 'viewer':
//                 console.log('read only access')
//                 break;
//                 default:
//                     console.log('no access')
// }



// Q.4- Check if Number is Divisible by 3 or 5 or Both. Print "Fizz" for multiples of 3,"Buzz" for multiples of 5,
// "FizzBuzz" for both.

// let num = +prompt("Enter a number to check divisibility by 3 or 5:");
// if(num % 3 === 0 && num % 5 === 0){
//     console.log("FizzBuzz");
// }else if ( num % 5 === 0){
//     console.log("Buzz");
// }else if (num % 3 === 0){
//     console.log("Fizz");        

// }
// else   {
//     console.log("The number is neither divisible by 3 nor by 5");
// }


// Q.5- Create a simple calculator. Take two numbers and an operator (+, -, *, /) and calculate the result using switch.

let num1 = +prompt("Enter the first number:");
let num2 = +prompt("Enter the second number:");
let operator = prompt("Enter an operator (+, -, *, /):");
switch(operator){
    case '+':
        console.log("The sum of num1 and num2 is:", num1 + num2);       
        break;
    case '-':
        console.log("The difference of num1 and num2 is:", num1 - num2);    
    break;
    case '*':
        console.log("The product of num1 and num2 is:", num1 * num2)    
        break;  
    case '/':
        if(num2 !== 0){
            console.log("The quotient of num1 and num2 is:", num1 / num2);
        }else{
            console.log("Error: Division by zero is not allowed.");}
            break;
            default:
            console.log("Invalid operator. Please use +, -, *, or /."); 
        }