/*delivery.js
პროგრამა ითვლის მიტანის სერვისს.
თუ მომხმარებელი წევრია ან შეკვეთით თანხა:
50 ლარი ან მეტია, მიტანა უფასოა
სხვა შემთხვევაში მიტანა ღირს 3 ლარი 
და თიტოეულ კილომეტრზე ემატება 0.5 ლარი
*/

//CASE 1
const orderTotal = 42
const distanceKm = 6
const isMember = true
//calculation
let isFeeDelivery = 3 + distanceKm * 0.5 

//decision
let isFreeDelivery = false;

if (isMember || ordertotal >=50) {
    deviveryFree = 0;
    isFreeDelivery = true
} else {
    deliveryFree = 3 + distanceKm * 0.5
}

//result
console.log(`შეკვეთის თანხა: ${orderTotal} ლარი. მიტანა: ${isFreeDelivery ? "უფასოა" : deliveryFree + " ლარი"}.`);

//CASE 2
const orderTotal2 = 75
const distanceKm2 = 4
const isMember2 = false
//calculation
let isFeeDelivery2 = 3 + distanceKm * 0.5 

//decision
let isFreeDelivery2 = false;

if (isMember2 || orderTotal2 >=50) {
    deviveryFree2 = 0;
    isFreeDelivery2 = true
} else {
    deliveryFree2 = 3 + distanceKm * 0.5
}
//result
console.log(`შეკვეთის თანხა: ${orderTotal2} ლარი. მიტანა: ${isFreeDelivery2 ? "უფასოა" : deliveryFree2 + " ლარი"}.`);

//CASE 3
const orderTotal3 = 25
const distanceKm3 = 5
const isMember3 = false
//calculation
let isFeeDelivery3 = 3 + distanceKm * 0.5 

//decision
let isFreeDelivery3 = false;

if (isMember3 || orderTotal3 >=50) {
    deviveryFree3 = 0;
    isFreeDelivery3 = true
} else {
    deliveryFree3 = 3 + distanceKm3 * 0.5
}
//result
console.log(`შეკვეთის თანხა: ${orderTotal3} ლარი. მიტანა: ${isFreeDelivery3 ? "უფასოა" : deliveryFree3 + " ლარი"}.`);

