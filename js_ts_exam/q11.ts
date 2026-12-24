// Using TypeScript, create a class Flight with name, flightId, fare and a
// displayDetails() method. Show how to access and display these details.
class Flight{
    name :string = "AirIndia";
    flightId : number = 7;
    fare : number = 7000;
    displayDetails():void{
        console.log("Flight Details");
        console.log("Name : ",this.name);
        console.log("Flight ID : ",this.flightId);
        console.log("Fare : ",this.fare);
    }
}
const fly = new Flight();
fly.displayDetails();