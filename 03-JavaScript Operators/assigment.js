// let a = 5;
// console.log(a);
// a = a+5;
// console.log(a);
// a = a +6;
// console.log(a);


// a+= 7;  //(a+=7 are = to like a= a+7)
// console.log(a);

// a-= 10;
// console.log("the - of a is :",a);


// 	Example
// =	x = 5
// +=	x += 3
// -=	x -= 2
// *=	x *= 2


// 2. Can you chain assignment operators?

// let num1,num2,num3;
// num1=num2=num3=10;
// console.log(num1,num2 ,num3);



// Challenge1:
// On a shopping website, calculate the total cost of a product when given the price per item (price = 150) and the quantity (quantity = 3).
// Also, calculate a 10% discount on the total cost and display the discounted price.

let price = 150;
let quantity = 3;
let totalCost = price * quantity;
let discount = totalCost /10;
let discountedPrice = totalCost - discount;
console.log(totalCost);
console.log(discountedPrice);
