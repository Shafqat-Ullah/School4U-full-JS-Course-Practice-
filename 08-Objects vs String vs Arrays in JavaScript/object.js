// .....................Object .......................
// let car ={
//     brand : "honda",
//     color : "red",
//     maxSpeed : 200,
//     stop : ()=>{
//         console.log("stop the car");
//         return 1;

const { object } = require("zod")

//     },
//     start : function(){
//         console.log("Starting the Car");
//         return "Start Successfull"
//     }
// }
// console.log(car);
// console.log(car.brand);
// car.start();
// car.stop()
// console.log(car["brand"]);

// car ["start"]


// let obj = new Object({
//     name : "Shafqat Ullah"
// })
// let obj2 = {
//     number : 123,
//     city: "pakistan"
// }
// obj.age = 19
// console.log(obj);
// console.log(obj2);

// let obj = {
//     name : "Shafqat Ullah",
//     age : 23

// }
// console.log(obj);

// let obj = {
//     name :"shafqat",
//     greet : function(){
//         console.log(`hello this ${this.name}`)
        
//     } ,
// }
// obj.greet()

// let obj = {
// name: "Manas Kumar Lal",
// greet : function(){
// console.log(this.name)
// },
// }
// obj.greet() // Manas Kumar Lal


// let intro = {
//     name : "shafqat ullah",
//     age : 20,
//     fun : function (){
// console.log(`the into of ${this.name}`);

//     },
// }
//     intro.fun()


// let obj = {
//     name : "Shafqat Ullah",
//     age  : 30,

// }
// let keys = Object.keys(obj)
// console.log(keys)
// let value = Object.values(obj)
// console.log(value)
// let obj ={
//     name :"Shafqat Ullah",
//     age : 30
// }
// let name = obj.name;
// let age = obj.age;
// console.log(name,age);


// let obj ={
//     name :"Ahmad",
//     age : 12,
//     address : "kpk"
// }
// let {name ,age,address}=obj;
// console.log(name,age,address);


// ................Question .........

// let person = {
//     name : "ali",
//     age : 20,
//     city : "kpk",
    
// }
// person.email = "ali@gmail.com"


// for(let key in person){
//     console.log(`Value of ${key} is ${person[key]}`);
    
// }

// ......question 2
// let obj ={
//     fullName : "Shafqat ",
//     middleName : "Ullah",

//     lastName : "Salih"
// }
// let convertofullname  = (obj)=>{

// }
// console.log(obj);


// let arr = [
//     {name :"a" ,role : "admain"},
//      {name :"b", role : "user"},
//       {name :"c", role : "admain"},
// ]
// let filterditem = arr.filter((item) => {
//     console.log(item);
    
// })


// let car = {
    
//     model : "honda",
//     color : "red",
//     speed : 120,
    
//     stop:()=>{
//         console.log("Stop the car");
//         return 1;
//     },
//     start:()=>{
//         console.log("Start the car");
        
//     }

// }
// console.log(car.speed);
// car["start"]()
// console.log(car.start);


// let obj = new Object({ 
//     name :"khan"
// })
// let obj2 ={
//     address : "pakistan",
//     phone : 12321
// }
// let obj3 = {
//     car : "honda",
//     speed : 120
// }
// obj.name="khan"
// delete obj.name 
// console.log(obj);
// console.log(obj2);
// console.log(obj3) ; 



// let obj = {
//     Name :"Shafqat Ullah",
//     fun: function(){
// console.log(`This name ${this.Name}`);

//     }
// }
// obj.fun()


// let obj ={
//     Name : "Shafqat Ullah",
//     age : 22,
// }
// let key =Object.keys(obj);
// console.log(key);

// let Values = Object.values(obj)
// console.log(Values);

// for (let test in obj)
//     console.log(test);
    




// .................... Obj topic ....................
// let car ={
//     model :"Honad",
//     speed : "120",
//     color : "black",
//     price : 1230000
// }
// // console.log("the output of the car obj is :",car);
// // console.log(car.price);

// // console.log(car.color);
// // console.log(car["model"]);
// car.color="White"
// car.year=2026;
// delete car.color;
// console.log(car);

// console.log(car.color);/

// let person = {
//     name :"Shafqat Ullah",
//     age : 21,
//     isStudetnt : true,
//     marks : 400,
//     address : "peshawar"
// }
// console.log(person);



// let student = {
//     name :"Shafqat Ullah",
//     address :{
//         city : "Peshawar",
//         country :"Pakistan"
//     }
// };
// console.log(student);

// let student ={
//     Name :"Shafqat Ullah",
//     Skill : ["HTML","CSS","JAVASCRIPT"]
// }
// // console.log(student);
// console.log(student.Skill[1]);



// let Students =[
//     {
//         Name :"Ali",
//         Class :"5th",
//         age : 20,
//     },
//     {
//         Name :"Khan",
//         Class :"4th",
//         age : 22,
        
//     },
//     {
//         Name :"Shafqat Ullah",
//         Class :"4th",
//         age : 22,
        
//     }
// ];
// // console.log(Students[1]);
// console.log(Students[2].Name);

// let student ={

// }



// let Students ={
//     name :"Ali",
//     age : 20,
//     city : "Peshawar"
// }
// for (let key in Students){
//     console.log(Students[key]);
    
// }

// let students ={
//     name : "Shafqat Ullah",
//     address : "peshawar",
//     age : 20,
    
// };
// for(let key in students){
//     console.log(students[key]);
    
// }



// Object Methods (Function Inside Object)

// let boy={
//     name:"Ahmad",
//     helloboy:function(){
//         console.log("Hello boy");
        
//     }
// };
// boy.helloboy()

// let boy = {
//     name :"khan",
//     sayhello(){
//         console.log("Hello");
        

//     }
// }
// boy.sayhello()

// this Keyword
// let boy={
//     name:"Ahmad Khan",
//     age : 20,
//     address:  "peshawar",
//     intro(){
//         console.log(`My name is ${this.name}`);
        
//     }
// }
// boy.intro()



// Built-in Object Methods   Object.keys()
// let student ={
//     name :"ali khan",
//     age : 20,
//     city : "peshawar"
// };
// console.log(Object.keys(student));


// Object.entries()     Keys aur values dono array ki form mein return karta hai.

// let student ={
//     name :"ali khan",
//     age : 20,
//     city : "peshawar"
// };
// console.log(Object.hasOwn(student,"name"));

// Question 
// Print:

// Name

// // Department

// let student = {

// name:"Shafqat",

// age:22,

// department:"BSCS",

// semester:4

// }
// console.log(student.name);
// console.log(student.department);

// q2 update the value of price
// let car = {

// company:"Honda",

// model:"Civic",

// price:6000000

// }
// car.price = 5500000;
// console.log(car);


// Q3 ADD THE COLOR AND STORAGE
// let phone = {

// brand:"Samsung",

// model:"A55"

// }
// phone.color="red";
// phone.storage = 128;
// console.log(phone);

// Create an object with a nested object: Print only the city.
// let employee = {
//     name: "Ali",
//     address: {
//         city: "Peshawar",
//         country: "Pakistan"
//     }
// };
// console.log(employee.address["city"]);



// Create an array of objects: Print:

// Second student's name
// Third student's marks

// let students = [
//     { name: "Ali", marks: 85 },
//     { name: "Sara", marks: 92 },
//     { name: "Ahmed", marks: 78 }
// ];
// console.log(students[1]);
// console.log(students[2]);


// let car ={
//     name :"honad",
//     model :2025,
//     speed : 200
// }
// // Object.freeze(car)

// car.name="aaaa"
// console.log(car.hasOwnProperty('name'));

// let car2 ={
//     ...car
// }
// console.log(car2.hasOwan("name,honad"));

// console.log(car2);
// console.log(car2.hasOwan(name,"honda"));


// let car ={
//     model : "honda",
//     speed : "200",
//     color :"red"
// }
// console.log(car.model,car.speed);



// Destructuring

// const person = {
// name: 'Alice',
// age: 25,
// city: 'New York'

// };
// const {name,age,city}=person
// console.log(age);

// let student={
// name :"Shafqat Ullah",
// age :20,
// city : "peshawar"

// }
// student.email="abc@email.com"
// delete student .city
// for (let value in student){
//     console.log(`value of ${value} is ${student[value]}`);
    
// }

// Create a function that takes an object with firstName, middleName, lastName properties and returns 
// the full name.


// let obj ={
//     fristName : "Shafqat ",
//     middalName: "Ullah",
//     lastName :"Salih"
// }
// let concate=(obj)=>{
//   console.log(` full name is ${obj.fristName}${obj.middalName}${obj.lastName}`);
  
// }
// concate(obj);

// 3. Write a function that takes object and returns the number of properties in an object.

// let obj ={
//     name :"Ali",
//     age : 22,
//     city:"peshawar"
// }
// let keyes =Object.keys(obj).length;
// console.log(keyes);

// 4.

// Write a function that returns an array of names of users who have the role "admin".

// let arr = [
//     {name: "a", role: "admin"},
//     {name: "b", role: "user"},
//     {name: "c", role: "admin"},
//     {name: "d", role: "superAdmin"},
//     {name: "e", role: "admin"},
// ]

// function filterArray(arr, role){
//     let filteredItem = arr.filter((item)=>{
//         return item.role === role
//     })
//     let resultArray = filteredItem.map(item=>{
//         return item.name
//     })
//     return resultArray
// }

// let resultArray = filterArray(arr, 'superAdmin')
// console.log(resultArray)



// const users = [
//   { name: "Alice", role: "admin" },
//   { name: "Bob", role: "user" },
//   { name: "Charlie", role: "admin" }
// ];

// function getAdmins() {

//   let adminNames = [];

//   for(let i = 0; i < users.length; i++) {

//     if(users[i].role == "admin") {

//       adminNames.push(users[i].name);

//     }

//   }

//   return adminNames;
// }

// console.log(getAdmins());


// 5. Write a function searchProducts(products, keyword) that returns an array of products whose name
// includes the given keyword (case-insensitive).

// const products = [
// { id: 1, name: "iPhone 14" },
// { id: 2, name: "Samsung Galaxy" },
// { id: 3, name: "Google Pixel" }]

//  function search (products,search_item){
//     products.filter((obj)=>{

//         console.log(obj);
//     })
    
// }
// search(products)


// let products = [
//     {id:1, name: "samsung Galaxy"},
//     {id:2, name: "poco m24"},
//     {id:3, name: "apple m2"}
// ]

// function search(products, searchKeyword){
//     let filteredArray = products.filter(obj=>{
//         return obj.name.toLowerCase().includes(searchKeyword.toLowerCase())
//     })
//     console.log(filteredArray)
// }

// search(products, "2");


// // questin 6:

// let comments = [
//     { postId: 1, comment: "hello" },
//     { postId: 2, comment: "owesome video bhaiya" },
//     { postId: 1, comment: "how are you" },
//     { postId: 1, comment: "hello" },
//     { postId: 2, comment: "owesome video bhaiya" },
//     { postId: 1, comment: "how are you" }
// ]


// function groupByPost(comments) {
//     let groupedComments = {}

//     comments.forEach(obj => {
//         let { postId, comment } = obj;
//         if (groupedComments.hasOwnProperty(postId)) {
//             groupedComments[postId].push(comment)
//         } else {
//             groupedComments[postId] = [comment]
//         }
//     });

//     console.log(groupedComments)

// }

// groupByPost(comments)

// // question 7:

// let params = {
//     search: "alpha",
//     page: 2,
//     sort: 'asc',
//     falna: 'aldsjf',
// }

// function createUrl(params){
//     let url = "";
//     for(let key in params){
//         url = url + `${key}=${params[key]}&`
//     }
//     let finalUrl = url.slice(0, url.length-1)
//     return finalUrl
// }


// let url = createUrl(params)
// console.log(url)



// ............object topic .................;
// let car ={
//     color   : "yellow",
//     speed : 150,
//     brand : ' honda'
// }
// console.log(car.speed);


// let student ={
//     name : "shafqat ullah",
//     city :'islamabad',
//     age : 20,
//     class : "BSCS"
// }
// console.log(student);
// delete student.age;
// console.log(student);

// 8. Can an Object contain different data types?
// Yes! An object can contain strings, numbers, booleans, arrays, functions, and even other objects.

// let student={
//     name : 'shafqat ullah',
//     age : 20,
//     isStudent : true,
//     skills : ['HTML','CSS','JavaScript'],
//     address : {
//         city : 'peshawar',
//     }
// }
// console.log(student);
// console.log(student.skills[0]);
// console.log(student.address.city);


// let user = {
//     name: "Shafqat",
//     address: {
//         city: "Peshawar",
//         country: "Pakistan"
//     }
// };

// console.log(user.address.city);


// let user2 ={
//     name : "shafqat",
//     address :{
//         city : 'kpk',
//         country : 'pak',
//     }
// }
// console.log(user2.name);

// Object with an Array
// let student = {
//     name: "Shafqat",
//     subjects: ["JavaScript", "React", "Node.js"]
// };

// console.log(student.subjects[2]); // Node.js


// 11. Object with a Function (Methods)

// let car = {
//     brand: "Honda",
//     color: "Red",
//     maxSpeed: 200,
//     start: function() {
//         console.log("Starting the car");    
// }   
// }
// car.start(); // Starting the car

// The this keyword in Objects
// let person = {
//     name: "Shafqat",
//     greet: function() {
//         console.log(`Hello, my name is ${this.name}`);
//     }
// };
// person.greet(); // Hello, my name is Shafqat



// Object.keys()
// let student = {
//     name: "Shafqat",
//     age: 20,
//     city: "Peshawar"
// };

// console.log(Object.keys(student)); // ["name", "age", "city"]

// // B. Object.values()
// console.log(Object.values(student)); // ["Shafqat", 20, "Peshawar"]

// // C. Object.entries()
// console.log(Object.entries(student)); // [["name", "Shafqat"], ["age", 20], ["city", "Peshawar"]]

// D. Object.assign()
// console.log(Object.assign({}, student)); // { name: "Shafqat", age: 20, city: "Peshawar" }


// let car ={
//     color :'red',
//     brand : 'honda',
//     price : 200000000,
//     stop : ()=>{
//         console.log('stop the car');
//         return ('stop successfully')
//     },
//     start : ()=>{
//         console.log('now you can go');
//         return ('start successfully')
        
//     }

// }
// console.log(car.color);
// console.log(car.start());
// delete car.price;
// console.log(car);



// let car ={
//     color :'red',
//     brand : 'honda',
//     price : 200000000,
//    greet : function(){

//     console.log('the car color is :'+this.color);
    
//    }

// }
// car.greet()

// let car ={
//     color :'red',
//     brand : 'honda',
//     price : 200000000,
   
// }
// let keys = Object.keys(car);
// console.log(keys);

// let value = Object.values(car);
// console.log(value);

// let entries = Object.entries(car);
// console.log(entries);




// let obj1 ={
//     color :'red',
//     brand : 'honda',
//     price : 200000000,
   
// }

// let obj2 ={
//     ...obj1
// }
// Object.freeze(obj1)
// delete obj1.color
// console.log(obj1);

// let obj2 ={}

//     Object.assign(obj2, obj1)

// console.log(obj2);





// let car ={
//     color :'red',
//     speed :50,
//     brand : 'honda',
// }
// // Object.freeze(car);
// Object.seal(car);
// car.speed=100;
// console.log(car.speed);
// // car.hasOwnProperty('color');
// console.log(car.hasOwnProperty('color'));


// let car ={
//     speed :200,
//     color :'yellow',
//     brand : 'tota',
// };
// let {speed,color,brand} = car
// console.log(speed,color,brand);


// ............Questions ....................
// 1. Create a person object with properties: name, age, and city. Then
// a) Log each property as: value of “name” property is “manas” using loop.
// b) Add a new property called email to the person object.
// c) Delete “city” property from person object.

// let person = {
//     name : "Shafqat Ullah",
//     age : 20,
//     city : "peshawar"
// }

// // a) Log each property using a loop
// for (let key in person) {
//     console.log(`value of "${key}" property is "${person[key]}"`);
// }

// // b) Add a new property called email
// person.email = "shafqat@example.com";

// // c) Delete "city" property
// delete person.city; 




// Q2 Create a function that takes an object with firstName, middleName, lastName properties and returns
// the full name.
// let obj= {
//     firstName :"ali",
//     middleName : 'ahmad',
//     lastName : 'khan'
// }
// let fullName =(obj)=>{
//     return `${obj.firstName} ${obj.middleName} ${obj.lastName}`;
// }
// console.log(fullName(obj));



// Q3. Write a function that takes object and returns the number of properties in an object.
// let car = {
//     color :'red',
//     brand : 'honda',
//     price : 200000000,
// }
// let propertyCount =(car)=>{
//     return Object.keys(car).length
// }
// console.log(propertyCount(car));



// Q4. Write a function that returns an array of names of users who have the role “admin”.

// let users = [
//     { name: "Alice", role: "admin" },
//     { name: "Bob", role: "user" },
//     { name: "Charlie", role: "admin" },
//     { name: "David", role: "user" }
// ];

// let getAdminNames = (usersArray) => {
//     return usersArray
//         .filter(user => user.role === "admin")
//         .map(user => user.name);
// };

// console.log(getAdminNames(users));


// Q5 5. Write a function searchProducts(products, keyword) that returns an array of products whose name
// includes the given keyword (case-insensitive).
// let products = [
//     { id: 1, name: "iPhone 14" },
//     { id: 2, name: "Samsung Galaxy" },
//     { id: 3, name: "Google Pixel" }
// ];

// let searchProducts = (productsArray, keyword) => {
//     return productsArray.filter(product =>
//         product.name.toLowerCase().includes(keyword.toLowerCase())
//     );
// };

// console.log(searchProducts(products, "iPhone"));



// Q6. Write a function groupByPost(comments) that returns an object grouping comments by postId:
// let comments = [
//     { postId: 1, comment: "hello" },
//     { postId: 2, comment: "awesome video bhaiya" }, 
//     { postId: 1, comment: "how are you" },
//     { postId: 1, comment: "hello" },
//     { postId: 2, comment: "awesome video bhaiya" },
//     { postId: 1, comment: "how are you" }
// ];

// let groupByPost = (commentsArray) => {
//     return commentsArray.reduce((grouped, comment) => {
//         if (!grouped[comment.postId]) {
//             grouped[comment.postId] = [];
//         }
//         grouped[comment.postId].push(comment);
//         return grouped;
//     }, {});
// };

// console.log(groupByPost(comments));

// 7 7.

// Write a function buildQuery(params) that returns

// const params = { search: "laptop", page: 2, sort: "price" }; 
// let params = {
//     search: "laptop",
//     page: 2,
//     sort: "price"
// };
// let buildQuery = (params) => {
//     return Object.entries(params)
//         .map(([key, value]) => `${key}=${value}`)
//         .join('&');
// }
// console.log(buildQuery(params));