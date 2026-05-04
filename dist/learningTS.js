"use strict";
// js is a dynamically typed language.
// let a  = 5;
// a = "Ruhan"
Object.defineProperty(exports, "__esModule", { value: true });
let shopName = "Rahim Store";
let totalProducts = 50;
let isOpen = true;
let rating = null;
let discount = undefined;
// non-primitive
let baseProducts = ["Rice", "Oil", "Salt"];
// let prices: number[] = [60,150,40]
const products = {
    name: "Rice",
    price: 60,
    category: "grocery",
};
// void
// function voidBujhi(): void{
//     console.log("this is void")
// }
function calculateTotal(price, quantity) {
    return price * quantity;
}
// console.log(calculateTotal(50, 5)); // 250
// rest operator
function totalCart(...prices) {
    return prices.reduce((sum, p) => sum + p, 250);
}
// spread
const newProducts = [...baseProducts, "mustard oil"];
//console.log(newProducts);
// destructuring
const buyer = {
    CustomerName: "Karim",
    address: "Dhaka",
    contactNumber: 17000000000,
};
const { CustomerName, contactNumber } = buyer;
console.log(CustomerName, contactNumber);
const item = {
    productName: "Water Bottle",
    price: 30,
    address: {
        thana: "Boalia",
        zipcode: 6000,
    },
};
let payment = "bkash";
const SellerName = {
    name: "Rahim",
    shopName: "Mayer Doya Dokan",
};
// Ternary, Nullish, Optional chaining
const stock = 0;
// ternary
const PrdctStatus = stock > 0 ? "available" : "out of stock";
// nullish
const discountPrice = products.discount ?? 0;
//optional chaining
const sellerName = products?.name;
//
let userInput;
function processInput(input) {
    // (userInput as string).toUpperCase();
    if (typeof input === "string") {
        input.toUpperCase();
    }
}
function throwError(msg) {
    throw new Error(msg);
}
// api response
let apiData = "Rahim";
let userName = apiData.length;
const prdct1 = {
    productName: "Pressure medicine",
    price: 10,
};
// Generics
function identity(value) {
    return value;
}
// any
// const paracetamol = identity("Napa");
const paracetamol = identity(12);
const res = {
    success: true,
    data: ["rice", "oil"],
};
// Constraints
function getName(param) {
    return param?.name;
}
// keyof
function getProperty(obj, key) {
    return obj[key]; //obj.name, obj[name] = value -> key er kaan dhore value k ana
}
// api
// constraints means badha boundary
// enum
var OrderStatus;
(function (OrderStatus) {
    OrderStatus[OrderStatus["Pending"] = 0] = "Pending";
    OrderStatus[OrderStatus["Shipped"] = 1] = "Shipped";
    OrderStatus[OrderStatus["Delivered"] = 2] = "Delivered";
})(OrderStatus || (OrderStatus = {}));
let orderStat = OrderStatus.Delivered;
const Status = {
    PENDING: "PENDING",
    SHIPPED: "SHIPPED",
};
const typebosiye = "PENDING";
console.log("last", typebosiye);
//# sourceMappingURL=learningTS.js.map