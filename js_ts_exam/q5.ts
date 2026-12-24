// Using TypeScript, create a generic function getFlightInfo<T>(info: T): T
// that returns any type of flight information, such as flight number, destination or
// gate.

function getFlightInfo<T>(info: T): T{
    return info;
}

console.log("Destination : ",getFlightInfo <string>("MUMBAI"));
console.log("Flight Number : ",getFlightInfo <number>(7));
console.log("Gate : ",getFlightInfo <number>(1));
 