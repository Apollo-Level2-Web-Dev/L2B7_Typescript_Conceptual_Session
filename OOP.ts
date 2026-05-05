// --> data and method --> blueprint
// class is a blueprint which is used to create instances --> object ber korar machine
// object real instance

// Ride
class Ride {
  rider: string;
  distance: number;

  constructor(bikeRider: string, bikeDistance: number) {
    this.rider = bikeRider;
    this.distance = bikeDistance;
  }

  calculateOil() {
    return this.distance * 0.5;
  }

  calculateFare(distance: number) {
    return distance * 10;
  }
}

const ride1 = new Ride("karim", 20);
const ride2 = new Ride("Rakib", 200);
// console.log(ride1, ride2);
// console.log(ride1.calculateOil());
// console.log(ride2.calculateFare(200));

// type guard
function printId(id: string | number) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id.toFixed(2));
  }
}

// printId(10);

type TDriver = { driverName: string };
type TAdmin = { role: string };

const driver: TDriver = { driverName: "Mokhles" };
const admin: TAdmin = { role: "superAdmin" };

function checkUser(user: TDriver | TAdmin) {
  if ("role" in user) {
    console.log(admin.role);
  } else {
    console.log(driver.driverName);
  }
}

// checkUser(driver);

// instanceof

class Car {
  drive() {
    console.log("Driving car");
  }
}

class Bike {
  ride() {
    console.log("Ridding bike");
  }
}

function operate(vehicle: Car | Bike) {
  if (vehicle instanceof Car) {
    vehicle.drive();
  } else {
    vehicle.ride();
  }
}

// operate(new Car());
// operate(new Bike());

// access modifier

class Driver {
  public name: string;
  private nid: string;
  protected earnings: number;

  constructor(name: string, nid: string, earnings: number) {
    this.name = name;
    this.nid = nid;
    this.earnings = earnings;
  }
}

const driver1 = new Driver("Bulbul", "nidbd125689", 25000);

// console.log(driver1.name);

class ProDriver extends Driver {
  certifiedDriver() {
    console.log("He is a pro driver!!!");
  }

  constructor() {
    super("chulbul", "nidbd125689", 25000);
    this.earnings = 30000;
  }
}

const nextGenDriver = new ProDriver();

// console.log(nextGenDriver);
// console.log(nextGenDriver.certifiedDriver());

class Wallet {
  private _balance: number = 0;

  get balance() {
    return this._balance;
  }

  set deposit(amount: number) {
    if (amount > 0) {
      this._balance = this._balance + amount;
    }
  }
}

const wlt = new Wallet();

wlt.deposit = 500;
// console.log("goriber banker balance: ", wlt.balance);

// Polymorphism
class SpecialVehicle {
  calculateFare(distance: number): number {
    return distance * 10;
  }
}

class SpecialCar extends SpecialVehicle {
  calculateFare(distance: number): number {
    return distance * 500;
  }
}

class PathaoBike extends SpecialVehicle {
  calculateFare(distance: number): number {
    return distance * 15;
  }
}

const instance1 = new SpecialVehicle();
const instance2 = new SpecialCar();
const instance3 = new PathaoBike();

// console.log("1", instance1.calculateFare(10));
// console.log("2", instance2.calculateFare(10));
// console.log("3", instance3.calculateFare(10));

abstract class Payment {
  abstract pay(amount: number): void;

  // printReceipt() {
  //   console.log("Payment done");
  // }
}

class BkashPayment extends Payment {
  pay(amount: number) {
    console.log(`paid ${amount} via bkash`);
  }
}

const checkBkash = new BkashPayment();

// checkBkash.pay(5000);

//encapsulation
class Account {
  private _balance: number = 0;

  deposit(amount: number) {
    amount > 0 ? this._balance + amount : this._balance;
  }

  getBalance() {
    return this._balance;
  }
}

const checkAcc = new Account();

