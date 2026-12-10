
// 1 DOM

// const { number } = require("zod")

// 2 SELECTION OF HTML ELEMENT
// let a = document.querySelector("h1");
// console.log(a);
// let a = document.querySelector("p")
// console.log(a);



// 3 HOW TO CHANGE OR MANUPULATE HTML
// let b = document.querySelector('h1');
// b.innerHTML ="hello bahi kis ho ap"
// let par = document.querySelector("p")
// par.innerHTML=(" hello hham ne par ko change kai ha")

// 4 change the style of css   background color and text color
// let style = document.querySelector('h1')
// style.style.backgroundColor=("red")
// let paraStyle = document.querySelector("P")
// paraStyle.style.backgroundColor=("green")

// NOW PROPER WE WILL CHANGE

// let h1Color = document.querySelector("h1")
// h1Color.style.color="white"

// let parColor = document.querySelector('p')
// parColor.style.color=("White")

// Event Listener (event ko kisi sona jiea)
// let btn = document.querySelector("button")
// btn.addEventListener('click',()=>{
// btn.style.backgroundColor="red";
// btn.style.backgroundColor="yellow";
// btn.style.color='green'
// })



// ......try question

// let a = document.querySelector("h1")
// console.log(a);
// a.innerHTML ="how are you bro";
// a.style.backgroundColor="red";
// a.style.color="white",

// let btn = document.querySelector("button")
// btn.addEventListener('click',()=>{
//     btn.style.backgroundColor='red'
// })

// let par = document.querySelector('p')
// par.style.color='green';
// par.style.backgroundColor='red'


// let parClicked = document.querySelector('p')
// parClicked.addEventListener('click',()=>{
//     // parClicked.style.color='red'
//     // alert("hello bro ap ne to click kar lei ha")
//     parClicked.innerHTML='hello you aslo clciked on para so the clicked is apply'
//     parClicked.style.fontSize='50px'
//     parClicked.style.color='red'
// })


// let btn = document.querySelector('button')
// btn.addEventListener('click',()=>{
//     div=document.querySelector('div')
    
//     div.style.backgroundColor='red'
//     // btn.innerHTML='OFF'
 

// })
// let btn2 =document.querySelector('.offBtn')
// btn2.addEventListener('click',()=>{
//     div.style.backgroundColor='black'
// })


// button on and off 

// let btn=document.querySelector('.ON')
// btn.addEventListener('click',()=>{
//     div=document.querySelector('div')
//     div.style.backgroundColor ='red'
// })
// let btn2=document.querySelector('.offBtn')
// btn2.addEventListener('click',()=>{
//     div=document.querySelector('div')
//     div.style.backgroundColor ='black'
// })

// Now Scale OR Zoom the shape
// let btn =document.querySelector('.ON')
// btn.addEventListener('click',()=>{

//     div=document.querySelector('div')
//     div.style.backgroundColor = 'red'
//     div.style.scale ='0.5'
//         div.style.border = '5px solid gray'

// })
// let offBtn =document.querySelector('.offBtn')
// offBtn.addEventListener('click',()=>{

//     div=document.querySelector('div')
//     div.style.backgroundColor = 'black'
//     div.style.border = '5px solid yellow'
//     div.style.scale ='1'
// })
// console.log(window);

// let div = document.querySelector('div')
// console.log(div);
// let div = document.getElementsByTagName('div')
// console.log(div);

// console.log(document);
// console.dir(document)
// let a = document.getElementsByName('div')
// console.log(a);

// let id = document.getElementById('div1')
// id.style.backgroundColor='yellow'
// console.log(id);


// let box = document.getElementsByClassName('box1')
// box[0].style.backgroundColor='black'
// console.log(box);

// let box= document.querySelector('.box1')
// console.log(box);

// let box2 = document.querySelectorAll('box1')
// console.log(box2);
// let div=document.querySelector('.box1')
// console.log(div.firstChild);

// let tagName = document.querySelector('h1');
// console.log(tagName.tagName);
// console.log(tagName.nodeName);
// console.log(tagName.firstChild);
// // tagName.innerHTML=('hello bro')
// console.log(tagName.innerHTML);
// console.log(tagName.textContent);

// let dev = document.querySelector('div')
// let elem = document.createElement('p')
// elem.innerText="hello bro"
// dev.append(elem)

// let box = document.querySelector('div')
// let para = document.createElement('p')
// para.innerText='are you fine'
// box.append(para)


// Now we want to add element at the start
// let box2 = document.querySelector('div')
// let para2 = document.createElement("p")
// para2.innerText = ("this is perpend")
// box2.prepend(para2)


// let a = document.querySelector('div')
// let b =document.createElement('p')
// b.innerHTML=('hello bro')
// a.append(b)

// let c = document.querySelector('div')
// let d =document.createElement('p')
// d.innerHTML=('hellhhhhhho bro')
// a.prepend(d)
// //  before and after
// let a = document.querySelector('div')
// let b = document.createElement('p')
// b.innerHTML='hello are you fine'
// a.before(b)
// a.after(b)
// a.insertAdjacentElement('beforeend',b)

// Remove
// let a  = document.querySelector('div')
// let b = document.createElement('h1')
// b.innerText='hello brrrrrrrrro'
// a.append(b)
// let c = a.children[2];
// c.remove()

// Attribute
// let box = document.querySelector('.box')
// console.log(box.getAttribute('title'));
// box.getAttribute('class','change')

// console.log(box.attributes.class.value);
// question No 1
// let text = document.querySelector('p')
// text.style.backgroundColor='black';
// text.style.color='green'

// let text = document.createElement('p')
// text.innerHTML='ma tum se payar nahi karta ho'
// let body = document.querySelector('body')
// body.append(text)
// // text.style.backgroundColor='black'
// // text.style.color='green'
// text.setAttribute('style','background-color:black;color:green')
// console.log(text);

// let button = document.createElement('button')
// button.innerHTML='click me'
// text.prepend(button)


// let para = document.createElement('p')
// para.innerHTML='hello bro how are you'
// let body = document.querySelector('body')
// body.append(para)
// para.style.backgroundColor='green';
// para.style.color='red';
// let button = document.createElement('button')
// button.innerHTML='click me'
// para.prepend(button)

// let div = document.querySelector('.box')
// div.setAttribute('class',`${div.getAttribute('class')} box2`)
// console.log(div.getAttribute('class'));

// let box = document.querySelector('.box');
// // box.style.backgroundColor ='red'
// // box.setAttribute('style','background-color:yellow')
// box.style.cssText='background-color:red;font-size:40px;color:white;text-align:center;border-radius:30px'



// CSS MANIPULATION IN JS:
// 1) using attribute Method
// let box = document.querySelector('.box')
// // box.setAttribute('style','background-color:red')

//  2) using style
// let box = document.querySelector('.box')
// box.style.backgroundColor='red'

// 3) using text property
// let box = document.querySelector('.box')
// box.style.cssText='background-color:red;font-size:50px; text-align:center;border-radius:30px'
// box.classList('blueBg')



// let node = document.querySelector(".box");

// // Add class
// node.classList.add("red");

// // Check class
// console.log(node.classList.contains("red")); // true

// // Remove class
// node.classList.remove("red");

// // Toggle class
// node.classList.toggle("red");

// let btn  = document.querySelector('button')
// let body = document.querySelector('body');
// let theme = 'light'
// btn.addEventListener('click',()=>{
// if(theme === 'light'){
//     body.style.backgroundColor='black'
//     body.style.color='white'
//     btn.innerText='light'
//     theme = 'black'
// }
// else {
//     body.style.backgroundColor='white'
//     body.style.color='black'
//     btn.innerText='Dark'
//     theme ='light'
// }
// })
// btn.style.backgroundColor=('red')

// let button = document.querySelector('button')
// let body = document.querySelector('body');
// let theme = 'light'
// button.addEventListener('click',()=>{
//     if (theme === 'light'){
//         body.style.backgroundColor='black'
//         body.style.color='white'
//         theme='black'
//     }
//     else{
//         body.style.backgroundColor ='white'
//         body.style.color ='black'
//         theme='light'
//     }
// })



// Question No 1:
// let button = document.querySelector('button')
// let body = document.querySelector('body')
// let theme = 'light'
// button.addEventListener('click',()=>{

// if (theme === 'light'){
//     body.style.backgroundColor='black'
//     body.style.color='white'
//     theme='dark'

// }
// else{
//     body.style.backgroundColor='white'
//     body.style.color='black'
//     theme='light'
// }
// })

// let button=document.querySelector('button')
// let body=document.querySelector('body')
// button.addEventListener('click',()=>{

//     if(body.className==='light'){
//         body.className='dark'
//     }
//     else{
//         body.className='light'
//     }
// })



// let button = document.querySelector('button')
// let body = document.querySelector('body')
// button.addEventListener('click',()=>{
//     if(body.className==='light'){
//         body.className='dark'
//     }
//     else{
//         body.className='light'
//     }
// })


// question no 2:
// let button = document.querySelector('button')
// let body = document.querySelector('body')
// button.addEventListener('click',()=>{
//     body.classList.toggle('dark')
// })
// let button = document.querySelector('.btn2')
// button.onclick= () => {
    // alert("you also click on the button");
// };
// button.addEventListener('click',()=>{
//     alert("hello bro")
// })
// let button = document.querySelector('.btn');

// button.onclick = () => {
//     alert("You clicked the button!");
// };


// ................event object.............
// let button= document.querySelector('button')
// button.addEventListener('click',(Event)=>{
//     alert(Event)
// })

// let button = document.querySelector('button')
// let box = document.querySelector('.box')
// box.addEventListener('mousedown',()=>{
//     console.log('the mouse is down');
//     box.addEventListener('mouseup',()=>{
//         console.log('mouse is up')
//     })
// })
// box.addEventListener('mouseenter',()=>{
//     console.log('mouse enter ho jiea ha');
    
// })
// box.addEventListener('mouseleave',()=>{
//     alert('mouse leave ho jiea ha');
    
// })
// console.log('hello brrror');


// box.addEventListener("mouseup", function () {
//     console.log("Mouse Button Released");
// });
// box.addEventListener("mouseenter", function () {
//     console.log("Mouse Enter");
// });


// let decrement = document.querySelector('.decbtn')
// let increment = document.querySelector('.incbtn')

// let counterValue = document.querySelector('.counterValue')
// // let value = number(counterValue.innerHTML);
// // if(value<=1){
// //     return;
// // }
// decrement.addEventListener('click',()=>{
//     counterValue.innerText=Number( counterValue.innerText )-1;
    
// })
// increment.addEventListener('click',()=>{
//     counterValue.innerText=Number(counterValue.innerText )+1;
    
// })



// let decBtn = document.querySelector('.decbtn');
// let incBtn = document.querySelector('.incbtn');
// let counterValue = document.querySelector('.counterValue');

// decBtn.addEventListener('click', () => {
//     let value = Number(counterValue.innerText);

//     if (value <= 0) {
//         return;
//     }

//     counterValue.innerText = value - 1;
// });

// incBtn.addEventListener('click', () => {
//     counterValue.innerText = Number(counterValue.innerText) + 1;
// });




// let decBtn = document.querySelector('.decBtn')
// let incBtn = document.querySelector('.incBtn')
// let value = document.querySelector('.counterValue')

// incBtn.addEventListener('click',()=>{
    
    
// // incBtn.computedStyleMap.backgroundColor='red'
// })
// decBtn.addEventListener('click',()=>{

// })

// how to change the text of para using js
// let a = document.querySelector('p')
// a.innerHTML = 'my name is khan '

// how  to change css using js

// let a = document.querySelector('p');
// a.style.backgroundColor ='red';
// a.style.color ='yellow';


// let a = document.querySelector('h1');
// a.addEventListener('click',()=>{
// console.log('hello how are you this event click');
// // a.innerHTML='hello bro how are you this event click'/
// a.style.backgroundColor='red'
// a.style.fontFamily ='cursive'

// })

// let a = document.querySelector('button');
// let c = document.querySelector('.OFF');
// a.addEventListener('click',()=>{
//     let b = document.querySelector('p');
//     b.style.backgroundColor='green';
//     b.style.color='white';
//     b.style.fontWeight='bold';

//     b.style.scale='1.2'



    
// })

// c.addEventListener('click',()=>{
//     let d= document.querySelector('p');
//     d.style.backgroundColor='yellow';
//     d.style.color='white';
//     d.style.fontWeight='bold';
//     d.style.scale='0.5'
    

// })

// let a = document.getElementById('para')
// a.innerHTML='hello';
// console.log(a);

// let x =document.getElementsByClassName('text')
// x.innerHTML='ye chnage ha';
// console.log(x);

// console.log(document.getElementsByClassName('text'));



// let h1 = document.querySelector('div')
// h1.createElement('h1')
// h1.innerHTML='hello bro how are you';
// h1.append(h1)

// let div = document.querySelector('div');

// let h1 = document.createElement('h1');

// h1.innerHTML = 'Hello bro, how are you?';

// div.append(h1);




// let h1 = document.createElement('h1');

// h1.innerHTML = 'Hello bro, how are you?';

// document.body.append(h1);


// .... i want to create element under the div tag
// let div = document.querySelector('div');
// let p = document.createElement('p');
// p.innerHTML ='hello bro this element is created under the div tag';
// div.append(p)




// . now i want to create element  without using div tag
// let p = document.createElement('p');
// p.innerHTML = 'hello this is p tag created using js using append method';
// document.body.append(p);

// let text = document.createElement('p')
// text.innerHTML = 'hello this is p tag created using js using prepend method';
// document.body.prepend(text);




//Question No 1  :1. Create a paragraph with text “mai tumse pyar nahi karta hun” and add background color to black and
// font color to green using javascript.
// let p = document.createElement('p');
// p.innerHTML ="mai tumse payar nahi karta ho";
// p.style.backgroundColor='black';
// p.style.color='green';
// document.body.append(p)



// Question No 2: Create a button with text “Click Me” and add it to the paragraph created in question 1 using javascript.
// let button = document.createElement('button');
// button.innerHTML = 'click me';
// p.prepend(button);


// Question No 3: 3. Create a <div> tag in html and give it a class & some styling. Now create a new class in css and try
// to append this class to the <div> element.

// let div = document.querySelector('.box');
// div.setAttribute('class', `${div.getAttribute('class')} box2`);
// console.log(div.getAttribute('class'));

// Challenge 1:
// Create a function that takes node and newTagName and replace the node from the new node with changed tag name in the DOM.
// let node = document.querySelector('.box');
// function replaceNodeWithNewTag(node, newTagName) {
//   const newNode = document.createElement(newTagName);
//   newNode.innerHTML = node.innerHTML; // Copy the content of the old node to the new node
//   node.parentNode.replaceChild(newNode, node); // Replace the old node with the new node
// }
// let newTagName = 'section'; // Example new tag name
// replaceNodeWithNewTag(node, newTagName);
// let replacedNode = document.querySelector(newTagName);
// console.log(replacedNode); // Log the new node to verify the replacement



// Manipulate CSS using JavaScript



// let h3 = document.querySelector('h3');
// h3.style.backgroundColor ='green';
// h3.style.color='white';
// h3.style.fontSize='30px';
// h3.style.textAlign='center';
// h3.style.borderRadius='20px';



let h3 = document.querySelector('h3');
// h3.className='redBg';

// h3.setAttribute('class','redBg');

// h3.setAttribute('style','background-color:green')

// h3.style.backgroundColor ='green';

// h3.style.cssText='background-color:green;color:white;font-size:30px;text-align:center;border-radius:20px';

// h3.classList.add('redBg');  es ma ham multiple class add kar sakte ha

// h3.classList.remove('redBg'); // es ma ham multiple class remove kar sakte ha

// h3.classList.toggle('redBg'); // es ma ham multiple class toggle kar sakte ha

// h3.classList.contains('redBg'); // es ma ham multiple class check kar sakte ha


// let body = document.querySelector('body');
// let button = document.querySelector('button');
// let theme='light';
// button.addEventListener('click',()=>{
//     if(theme==='light'){
//         body.style.backgroundColor='green';
//         body.style.color='white';
//         // button.innerHTML='Dark';
//         theme='dark';
//     }else if(theme==='dark'){
//         body.style.backgroundColor='white';
//         body.style.color='black';
//         // button.innerHTML='Light';
//         theme='yellow';
//     }else if(theme==='yellow'){
//         body.style.backgroundColor='yellow';
//         body.style.color='black';
     
//         theme='blue';
//     }else if(theme==='blue'){
//         body.style.backgroundColor='blue';
//         body.style.color='white';
//         theme='light';
//     }
// }   )






// 1. Create a simple website with theme changing functionality.

// 
// 2. Solve first question by changing css class.

// 3. Solve the first question by toggle css class.
// 



// let firstBtn = document.querySelector('.firstBtn')
// firstBtn.onclick=()=>{
//     console.log('button click ho giea ha');
    
// }


// ...........Event Listener ............
// let btn =document.querySelector('.firstBtn');
// btn.addEventListener('click',()=>{
//     console.log('Click ho giea ha Event listener se ');
    
// })



// ........Event Object ..........
// let btn = document.querySelector('firstBtn');
// btn.addEventListener('click',function(event){
//     console.log(event.type);
    
// })


// Most Used Events:




// let btn1 =document.querySelector('.btn1')
// let btn2 =document.querySelector('.btn2')
// let num =document.querySelector('.num')

// btn1.addEventListener('click',()=>{
//     num.innerHTML=Number(num.innerHTML)+1
// })
// btn2.addEventListener('click',()=>{
//     num.innerHTML=Number(num.innerHTML)-1
// })


// let form =document.querySelector('form')
// let name =document.querySelector('#name')
// let email =document.querySelector('#email')
// let submit =document.querySelector('#submit')
// let body =document.querySelector('body')



// form.addEventListener('click',(event)=>{
//     event.preventDefault();
//     console.log(name.value,email.value);


//     let div =document.createElement('div');
//     div.innerHTML= `<p>${name.value}</p>
//     <p>${name.value}</p>`


//     body.append(div)
    


//
//  })

// let h2 = document.querySelector('h2')
let createElement = document.createElement('h2');
createElement.innerHTML='hello'
document.body.append(createElement)
createElement.style.backgroundColor='red'


let button = document.querySelector('button');
let body = document.querySelector('body')
button.addEventListener('click',()=>{
body.style.backgroundColor='red'
})


// Attributes 
let btn = document.querySelector('button');
btn.setAttribute('class','btn1')
let btn1 = document.querySelector('.btn1');
// btn1.style.backgroundColor='yellow'
btn1.setAttribute('style','background-color:green;color:red')

