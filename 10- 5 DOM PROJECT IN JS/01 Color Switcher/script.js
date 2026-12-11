// let randomBtn = document.querySelector('.randomBtn')
// let colorInput = document.querySelector('#colorInput')
// let applyBtn = document.querySelector('.applyBtn')
// let currentColorValue = document.querySelector('.currentColorValue')
// let contianer = document.querySelector('.contianer')
// const colorArray = ['red','blue','green','yellow','black','gry','pink','orange']

// const generateRandomColor =()=>{
//     const randomNumber = Math.floor(Math.random()*colorArray.length)
//     return colorArray[randomNumber]
    
    
// }


// generateRandomColor();


// const changeColor =(color)=>{
// contianer.style.backgroundColor = color;
// currentColorValue.innerHTML=color
// }

// const RandomBtnClick = ()=>{
//     // console.log('random button click hova ha');
//    let color = generateRandomColor();
// changeColor(color)   
    
// }


// const applyBtnClick = ()=>{
//     const color =colorInput.value;
//     changeColor(color)
    
// }


// randomBtn.addEventListener('click',RandomBtnClick)
// applyBtn.addEventListener('click',applyBtnClick)




// // changeColor('green');

// let randomBtn = document.querySelector('.randomBtn')
// let colorInput = document.querySelector('#colorInput')
// let applyBtn = document.querySelector('.applyBtn')
// let currentColorValue = document.querySelector('.currentColorValue')
// let contianer = document.querySelector('.contianer')

// const arrayColor = ['red','green','yellow','blue','pink','gary','skyblue']


//  const generateRandomColor = ()=>{
//     const randomNumber =Math.floor( Math.random()* arrayColor.length)
// return arrayColor [randomNumber]    
//  }
// let color = generateRandomColor();
// console.log(color);

// const changeColor =(color)=>{
// contianer.style.backgroundColor = color;
// currentColorValue.innerHTML = color
// }


// const randomBtnClick = ()=>{
//     let color = generateRandomColor();
//     changeColor(color)
//     // const color = 'random buton'
// //    changeColor 
// }
// const applyBtnClick = ()=>{
//     const color =colorInput.value ;
//     changeColor(color)
// }

// randomBtn.addEventListener('click',randomBtnClick)
// applyBtn.addEventListener('click',applyBtnClick)

// // changeColor('red')



// let randomBtn = document.querySelector('.randomBtn');
// let colorInput = document.querySelector('#colorInput');
// let applyBtn = document.querySelector('.applyBtn');
// let currentColorValue = document.querySelector('.currentColorValue');
// let container = document.querySelector('.container');

// const colorArray = [
//     'red',
//     'blue',
//     'green',
//     'yellow',
//     'lightseagreen',
//     'cyan',
//     'tomato',
//     'lightcoral',
//     'aqua',
//     'white',
//     'black'
// ];

// // Generate random color
// const generateRandomColor = () => {

//     const randomNumber = Math.floor(
//         Math.random() * colorArray.length
//     );

//     return colorArray[randomNumber];

// };

// // Change color
// const changeColor = (color) => {

//     container.style.backgroundColor = color;

//     currentColorValue.innerText = color;

// };

// // Handle random button
// const handleRandomBtnClick = () => {

//     let color = generateRandomColor();

//     changeColor(color);

// };

// // Handle apply button
// const handleApplyBtnClick = () => {

//     const color = colorInput.value.trim();

//     if (CSS.supports('color', color)) {
//         changeColor(color);
//     } else {
//         alert('Please enter a valid color!');
//     }

// };

// // Event listeners
// randomBtn.addEventListener('click', handleRandomBtnClick);

// applyBtn.addEventListener('click', handleApplyBtnClick);


let mainContainer =document.querySelector('.mainContainer')
let container2 =document.querySelector('.container2')
let randomBtn =document.querySelector('.randomBtn')
let input =document.querySelector('.input')
let applyBtn =document.querySelector('.applyBtn')
let currentColor =document.querySelector('.currentColor')
let currentColorValue =document.querySelector('.currentColorValue')
let body =document.querySelector('body')

const colorArray =['red','blue','green','yellow','pink','gay','white']

let generateRandomColor =()=>{
    let randomNumber = Math.floor(Math.random()*colorArray.length)
    return colorArray[randomNumber] 
}

let changeColor =(color)=>{
    mainContainer.style.backgroundColor =color
    currentColorValue.innerHTML=color
}
let randomBtnClick=()=>{
   const color = generateRandomColor()
    // let color =input.value;
    changeColor(color)
}
// let color = generateRandomColor();
let applyBtnClick=()=>{
    
    let color =input.value;
    changeColor(color)
}



applyBtn.addEventListener('click',applyBtnClick)
randomBtn.addEventListener('click',randomBtnClick)

// changeColor('black') 