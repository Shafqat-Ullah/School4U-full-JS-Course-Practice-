// let num = +(prompt("Enter a number"))
// let sum = 0;
// for (let i = 0; i<= num; i++){
//     sum = sum +i;
// }
// console.log("the sum of num is ",sum);

// const { Component } = require("react");



// question no 2
// Calculate the sum of numbers from ‘m’ to ‘n
// let m = +(prompt(`Enter the value of m`))
// let n = +(prompt("Enter the value of n"))
// let sum= 0;
// for(let i = m; i<=n ; i++){
//     sum = sum + i;
// }
// console.log(sum);


// let n = 50;
// for(let i = 1; i<= n; i++){
//     if(i % 2 !== 0){
//         console.log(i);
        
//     }
// }


// Create a “Number Knock” game. (ask the user to keep guessing the number 
// until the user enters correct guess) .

// let coumputerNumber = 8;
// let guess = null;
// while(guess !== coumputerNumber){
//     let guess = +(prompt("Gusse a number"));
// if (isNaN(guess)){
//     alert("Please Enter valid number")
    
// }else if (guess < coumputerNumber){
//     alert("Your guess number is too low plz try again");
    
// }else if (guess > coumputerNumber){
//    alert("Your guess num is to high plz try again");
    
// }else{
//  alert("Congratulation your guess is correct");
    
// }
// }



// let password = "Shafqat Ullah";
// let noOfattempts = 0;
// let UserPassword = null;
// while(password !== UserPassword && noOfattempts <=3){
//     UserPassword = prompt("Enter your password ");
//     noOfattempts++;
//     if(UserPassword== password){
//         alert("Congrualation You password is correct")
//     }
//     else if (noOfattempts > 3){
//         alert("Your Attempts is over plz try again letter");
        
//     }
//     else{
//         alert("You password is incorrect plz try again")
//     }
// }

// question 6
// find the factorial of the number 
// let num = 10;
// let fact = 1;
// for( let i =1 ; i<= num; i++){
//     fact = fact*i;
//     // console.log(fact);
    
// }
// console.log(fact);

// let n = 5;
// for (let i = 1; i<=5; i++){
//     let str = " ";
//     for (let j=1; j<=i ; j++){
//         str = str +j
//     }
//     console.log(str);
    
// }
// simple game 



// let playAgain = 'yes';

// while (playAgain === 'yes') {
//     alert("You wake up in the dark forest!");

//     let userChoice = prompt("Do you want to go left or right? ");

//     if (userChoice === 'left') {
//         alert("You see something shiny in the mud!");
//         userChoice = prompt("Do you pick it up? (yes or no) ");
//         if (userChoice === 'yes') {
//             alert("It is a magical stone! you are teleported to safety, you win!");
//         } else {
//             alert("mar gya tu!")
//         }
//     } else {
//         alert("you find a cave!");
//         userChoice = prompt("Do you enter the cave? (yes or no) ")
//         if (userChoice === 'yes') {
//             alert("you barely escape!")
//         } else {
//             alert("acha raat beetega apka!");
//         }
//     }

//     userChoice = prompt("Do you want to play again? (yes or no)")
//     if(userChoice === 'no'){
//         playAgain = 'no';
//         alert("Thanks for playing!")
//     }
// }


// for (let i = 0; i<=100; i++){
//     if(i%2 ===0){
//         console.log(i);
//     }
// }

// calculate how many vowels and consonents are in a given string using for of loop

// let str = "Hello World";
// let vowels = 0;
// let consonents = 0;

// for(let char of str.toLocaleLowerCase()){
//     if(char === 'a'||  char  === 'e'||char === 'i'||char === 'o' || char === 'u'){

//         vowels++;
//     }else{
//         consonents++;
//     }
// }
// console.log("Vowels:", vowels);
// console.log("Consonants:", consonents);

// 1. Calculate sum of first ‘n’ numbers.
// let n = 10;
// let sum = 0;
// for(let i =1; i<=n; i++){
//     sum+=i;
// }
// console.log("Sum:", sum);

// Calculate the sum of numbers from ‘m’ to ‘n’.
// let m=10;
// let n= 10;
// let sum=0;
// for(let i =m ; i<=n; i++){
//     sum+=i;
// }
// console.log("Sum:", sum);

// 3. Print all odd numbers from 0 to ‘n’.
// let n =10;
// let oddNumbers = [];
// for(let i = 0; i<=n; i++){
//     if(i%2 !==0){
//         oddNumbers.push(i);
//     }
// }
// console.log("Odd Numbers:", oddNumbers);
 

// Q4 Create a “Number Knock” game. (ask the user to keep guessing the number
// until the user enters correct guess) .

// let computerNumber = 6;
// let  guess=null;

// while(guess!==computerNumber){
// guess = (prompt('Enter correct number'))
// if(guess>computerNumber){
//     console.log('guess Number is to high plz try again');
    
// }else if (guess<computerNumber){
//     console.log('number is too low plz try again');
    
// }else if(guess==computerNumber){
//     console.log('congralation your guess is correct');
    
// }
// else{
// console.log('plz try valid number')
// }
// }


// Q5. Simple Password Checker (Fixed Attempts)
// let password = '123';
// let userPassword =null

// let attempts=0;
// while(password !== userPassword &&attempts<3){
//         userPassword = prompt('enter the correct password')
//         attempts++;
// if(userPassword==password){

//     alert('login Successfully');
    
// }else if(attempts>=3){
//     console.log('your attempts is over plz try again');
    
// }
// else {
//     alert('plz enter correct password');
    
// }
// }
// Q6 find the factorial of n;
// let n =5;
// let fact =1;
// for(let i=1; i<=5;i++)  {
//     fact*=i;
// }
// console.log("factorial",fact);
