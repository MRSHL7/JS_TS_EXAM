// Using TypeScript, create a class Airline with a static member totalFlights,
// a non-static member flightList, and methods to increment the count and add
// flight details to the list.
class Airline{
    static totalFlights : number = 6;
    flightList : string = "AirIndia";
    static increment() : void{
        this.totalFlights++;
    }
    flightDetails() : void{
        console.log("Total Flights : ",Airline.totalFlights);
        console.log("Flight List : ",this.flightList);
    }
}
const air = new Airline();
air.flightDetails();
Airline.increment();
air.flightDetails();    
