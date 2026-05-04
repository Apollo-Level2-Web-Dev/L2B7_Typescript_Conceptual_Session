// js is a dynamically typed language.
// let a  = 5;
// a = "Ruhan"

let shopName: string = "Rahim Store";
let totalProducts: number = 50;
let isOpen: boolean = true;
let rating: null = null;
let discount: undefined = undefined;

// non-primitive
let baseProducts: string[] = ["Rice", "Oil", "Salt"];

// let prices: number[] = [60,150,40]

const products: {
  name: string;
  price: number;
  category: "grocery" | "electronics";
  discount?: number;
} = {
  name: "Rice",
  price: 60,
  category: "grocery",
};

// void
// function voidBujhi(): void{
//     console.log("this is void")
// }

function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

// console.log(calculateTotal(50, 5)); // 250

// rest operator
function totalCart(...prices: number[]): number {
  return prices.reduce((sum, p) => sum + p, 250);
}

// spread
const newProducts = [...baseProducts, "mustard oil"];

//console.log(newProducts);

// destructuring

const buyer: { CustomerName: string; address: string; contactNumber: number } =
  {
    CustomerName: "Karim",
    address: "Dhaka",
    contactNumber: 17000000000,
  };

const { CustomerName, contactNumber } = buyer;

console.log(CustomerName, contactNumber);

type TProduct = {
  productName: string;
  price: number;
  address: {
    thana: "Boalia";
    zipcode: number;
  };
};

const item: TProduct = {
  productName: "Water Bottle",
  price: 30,
  address: {
    thana: "Boalia",
    zipcode: 6000,
  },
};

type TPaymentMethod = "bkash" | "rocket" | "nagad" | "mcash";

let payment: TPaymentMethod = "bkash";

type TUser = {
  name: string;
};

type TSeller = TUser & {
  shopName: string;
};

const SellerName: TSeller = {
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
let userInput: unknown;

function processInput(input: unknown) {
  // (userInput as string).toUpperCase();
  if (typeof input === "string") {
    input.toUpperCase();
  }
}

function throwError(msg: string): never {
  throw new Error(msg);
}
