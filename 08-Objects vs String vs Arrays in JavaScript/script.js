// let a = "Ahmad";
// let b = "khan";
// let concat = `${a} ${b}`; // template literals 
// console.log(concat);

const { use } = require("react");

// const { use } = require("react");


//   .................

// new string object ma convert karta ha 

// let str = new String("Shafqat Ullah")
// console.log(str, typeof (str));

// let a = "Shafqat ullah ";
// let b = "Shafqat \n ullah";
// console.log(a, b, b.length);

// let str = " hello word";
// let str2 = " ";
// for (let ch of str){
//     str2 =str2 + ch +" ";
// }
// console.log(str2);


// ..............................method.....................//
// let str = "  Shafqat Ullah";
// console.log(str, str.length);

// console.log(str,str.toUpperCase());

// console.log(str , str.toLowerCase());

// console.log( str.trim() );

// let check = str.includes("hafqat")
// console.log(check);

// let index = str.indexOf("S");
// console.log(index);

// let charAt = str.charAt(5,6,7)
// console.log(charAt);

// let replace = str.replace("Shafqat","Asid")
// console.log(replace);


// let slice = str.slice(5,10);
// console.log(slice);

// console.log(str.slice(-8,19));
// console.log(str.substring(-8,19));

// console.log(str.split(" "));



// ..........................


// 1. Create a program to take full name from user and generate a username start 
// with @, followed by their full name and ends with underscore followed by the 
// length of full name.





// count how many times that character appears in the string.

// let str = prompt("Enter any string");
// let ch = prompt("Enter any Character");
// let count = 0;
// for(let val of str ){
//     if(val === ch)
//         count++;
// }console.log(count);

// Case-Insensitive Version


// practice Question 

// let name = prompt("Enter Your Name");
// let age = prompt("Enter Your Age");
// let sentence = `My name is ${name}\n and im ${age} year old`;
// console.log(sentence);


// 🔹 3. Escape Sequences
// let text = "Shafqat \n Ullah";
// console.log(text);


// 🔹 4. String Constructor
// let str = new String("Hello this me Shafqt Ullah");
// console.log(str);

// let words = "hello words";
// console.log(words[4]);


// 6. String Properties & Methods

// let length = "Shafqat Ullah";
// console.log(length.length);

// let x = 10;
// console.log(x)

// let a = "cat,dog,monkey";
// console.log(a.split(","));

// ✅ Question 1: Username Generator
// Task:

// Take full name from user

// Username format:

// @fullname_length

// let fullName = prompt("Enter Your Name");
// let name = fullName.replaceAll(" ","");
// let user=`@${name}_${fullName.length}`;
// console.log(user);


// a) Count character occurrences
// let str = prompt("Enter a string");
// let ch = prompt("Enter a character");

// let count = 0;

// for (let i = 1; i < str.length; i++) {
//     if (str[i] === ch) {
//         count++;
//     }
// }

// console.log("Count:", count);

// let sentence = prompt("Enter a sentence");

// sentence = sentence.trim();
// let words = sentence.split("");

// console.log("Total words:", words.length);

// let arr =[1,2,3,4,5,6,"hello","this is arr"]
// console.log(arr);

// let arr2 = (1,2,3,4,5,"khan");
// console.log(arr2);

// let arr = [1,2,3,4,5,"hello",88];
// console.log(arr,arr.length);
// let push = arr.push(877);
// console.log(arr,arr.length);
// let pop = arr.pop();
// console.log(arr);

// let unshift = arr.unshift(7);
// console.log(arr,unshift);
// let shift = arr.shift(8);
// console.log(arr,shift);

// ............................push.............
// let a = [2,3,4,5,6]
// let push = a.push(3,5);
// console.log(a);

// console.log(push);


// ...........pop............
// let a = [6,4,3,5,6,6,5,6]
// let pop = a.pop()
// console.log(a);

// unshift

// let a = [4,4,5,6,7,8,];
// let unshift = a.unshift(1,2,3);
// console.log(a);

// let a = [2,3,4,5,6,7];
// let shift = a.shift();
// console.log(a);
// console.log(shift);

// let arr = [1, 2, 3, 4, 5];
// // Remove 2 elements starting from index 1, and add 8, 9
// let removed = arr.splice(1,2);
// console.log(arr);     // [1, 8, 9, 4, 5]
// console.log(removed); // [2, 3]


// let a = [1,2,3,4,5];
// let b = [6,7,8,9,10];
// let concat = a.concat(b);
// console.log(concat);

// let a = ["shafqat Ullah"];
// // let b = ["Ullah"];
// let join = a.join();
// console.log(join);

// slice vs splice 
// splice 
// let nums = [1,2,3,4,5];
// nums.splice(2,2,20)
// console.log(nums)

// slice 
// let newNums = [1,2,3,4,5];
// let result = newNums.slice(1);
// console.log(result)


// let num = [1,2,34,5,6,77]
// let num2 = num.splice(2,3,20)
// console.log(num);


// let new = [1,2,3,45,6];


// let arr = [1,2,34,5,6,7];
// let ok = arr.slice(2,3);
// console.log(arr);
// console.log(ok);


// let arr = [1,2,3,4,5,6];
// let ok = arr.splice(1,3,10,20);
// console.log(arr);


// let str = "Hello i am shafqat";
// console.log(str.split(" "))
// console.log(str.charAt(0))

// let intro = "my name is shafqat shafqat";
// console.log(intro.replace("shafqat", "mehran"))
 

// let str2 = new String ("Hello");
// console.log(str2)

// function generateUSerName(fullname){
//     return "@" + fullname + "_" + fullname.length
// }
// console.log(generateUSerName("ShafqatUllah"))
// console.log(generateUSerName("sam"))



// Method In String
// let a = "Shafqat Ullah";
// console.log(a.toLocaleUpperCase());

// let a = "   shafqat ullah";
// let b = " how are you"
// console.log(a.length); //tell how many characters are in a string
// console.log(a.includes( "ull")); check the string is include are not
// console.log(a.toUpperCase());
// console.log(a.toLocaleLowerCase());
// console.log(a.concat(b)); join the 2 string
// console.log( a.trim());
// console.log(a.trimEnd());
// console.log(a.trimStart());
// console.log(a.charAt("f"));
// console.log(a.replace("shafqat","Ahmad"));
// console.log(a.replaceAll("a","z"));
// console.log(a.indexOf("f"));
// console.log(a.slice( 5,11));
// console.log(a.split(" "));
// 
 
// let userName = prompt("Enter Your full Name ");
// let fullName = `@ ${userName.trim() }${userName.length}`
// console.log(fullName);





// let str = prompt("Enter any string");
// let ch = prompt("Enter any character");

// let count=0;
// for (let val of str)
// if (val === ch) {
// count++;



// console.log(count)
// }



// let myName = "shafqat";
// console.log(myName.length)

// console.log(myName.includes("s"))
// console.log(myName.indexOf("s"))
// console.log(myName.charAt(0))
// console.log(myName.replace("s", "a"))
// console.log(myName.replaceAll("a", "b"))

// console.log(myName.slice(1, 4))

// console.log(myName.split(""))

// console.log("My name is", myName)
// console.log(`My name is ${myName}`)



// function add (a,b){
//     // return a+b;
//     console.log(a+b);
    

// }add (20,30)
// let x = add (10,20)
// console.log(x);

// let Name = "Shafqat Ullah"
// // console.log(Name.toLocaleUpperCase());
// // console.log(Name.includes("Ullahjj"));
// console.log(Name.slice(0,5));

// let Name = "Shafqat Ullah";
// let LastName = "Salih";
// console.log(Name.concat(LastName));
// console.log(Name.indexOf("S"));
// console.log(Name.charAt(5));
// console.log(Name.replace("Ullah","Khan"));
// console.log(Name.slice(1,5));

// console.log(Name.split());


// let Name = prompt(("Enter Your Name"))

// console.log(`The user name is : ${Name}`);



// let Name = prompt("Enter Your Name");

// let userName = `@${Name}_${Name.length}`;

// console.log(userName);

// let a = 'hello bro how are you';
// console.log(a.toLocaleUpperCase());

// let name = 'Shafqat Ullah';
// console.log(name.slice(0,7));


// let str = 'hello bro how are you ';
// console.log(str.split(" "));

// 1. Create a program to take full name from user and generate a username start
// with @, followed by their full name and ends with underscore followed by the
// length of full name.
// let userName = 'hello';
// console.log('@'+userName+userName.length);


// 2. Take a string and a character from the user and:
// a) count how many times that character appears in the string.
// b) Case-Insensitive Version
// c) Find All Occurrence Positions

// let str = 'hello';
// let ch ='l';
// let count =0;
// for(let val of str){
//     if(val===ch)
//     {
        
//         count++;
//     }

// }
// console.log(count);


// let str ='hello i am a boy';

// console.log(str.split(" ").length);
