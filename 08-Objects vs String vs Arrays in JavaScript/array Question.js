// Question:1 For an array with marks of students, find the average marks of the entire class.
// let marks =[90,56,44,77];
// let total = marks.reduce((sum,marks)=>{
//     return sum+marks
// },0)
// let average = total/marks.length;
// console.log(average);

// Question 2: Create an array with given length (n) and fill with 0;

// let arr = new Array(5).fill(0);
// console.log(arr);

// Question 3: Create an array with natural numbers from 1 to n;

// let n = 5;

// let arr = Array.from({ length: n }, (_, index) => index + 1);

// console.log(arr);


// // Question 4: MCU Heroes Array;

// let heroes = [
//     "ironman",
//     "captain",
//     "black widow",
//     "wanda",
//     "hulk",
//     "black panther"
// ];
// heroes.push(   "spiderman");
// heroes.unshift("thor");
// heroes.splice(3,1,"Hawkeye")
// console.log(heroes);;
// console.log(heroes.includes("captain"));


// Question 5: How to check if something is an array or not?

// let name = [ 'ali','khan','ahmad','shafqat'];
// // console.log(Array.isArray(name));


// 6. We have three variables a, b, c, d contains any number, b contains any string, c contains any object,
// and d contains any array. Can we create an array from all these four variables? If yes, How?

// let a = 100;

// let b = "Shafqat";

// let c = {
//     age: 22
// };

// let d = [1, 2, 3];

// let result = [a, b, c, d];

// console.log(result);


// // Question 7: Check whether a given string is palindrome or not;
// let word = "madam";

// let reversed = word.split("").reverse().join("");

// console.log(reversed);

// Question 8: Capitalize the first letter of every word in a sentence
// let sentence = "hello world my name is shafqat";

// let result = sentence.split(" ").map(word => {
//     return word[0].toUpperCase() + word.slice(1);
// });

// console.log(result);