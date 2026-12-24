"use strict";
// Using TypeScript, create a class Flight with name, flightId, fare and a
// displayDetails() method. Show how to access and display these details.
class Flight {
    name = "AirIndia";
    flightId = 7;
    fare = 7000;
    displayDetails() {
        console.log("Flight Details");
        console.log(this.name);
        console.log(this.flightId);
        console.log(this.fare);
    }
}
const fly = new Flight();
fly.displayDetails();
