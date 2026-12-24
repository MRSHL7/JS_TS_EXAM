"use strict";
// Using TypeScript, define a class Passenger with name, passengerId,
// seatNumber and address. Include a method displayInfo() that prints all the
// details.
class Passenger {
    name = "Sahil";
    passengerId = 7;
    seatNumber = "A07";
    address = "Bhayandar";
    displayInfo() {
        console.log("Passenger Details -");
        console.log("Name : ", this.name);
        console.log("Passenger ID : ", this.passengerId);
        console.log("Seat Number : ", this.seatNumber);
        console.log("Address : ", this.address);
    }
}
const pass = new Passenger();
pass.displayInfo();
