let container = document.querySelector('.container');

// container.childNodes.forEach((event)=>{
//     event.addEventListener("click",()=>{
//         console.log(event.innerText);
        
//     })
// })

// Event Delegation
container.addEventListener("click",function(event){
    let targetElem =event.target;
    if (targetElem.className==="box"){
        console.log(targetElem.innerText);
    }
})
















// container.childNodes.forEach((elem)=>{
// elem.addEventListener('click', ()=>{
//     // console.log('Box clicked!');
//     console.log(elem.innerText);
    
// });
// });




