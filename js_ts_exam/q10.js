// Use array destructuring to extract destinations from an array of flights, and object
// destructuring to extract details from a flight object.
const flights = ["AirIndia","Indigo","mrshl"]
const {a} = flights;
console.log(flights);
console.log(a);

const flightObject = {
    "flightname" : "AirIndia",
    "flightnumber" : 7
}
const {flightname, flightnumber} = flightObject;
console.log(flightname);
console.log(flightnumber);

