// Write a program to find the total baggage weight of all passengers on a flight.
const passenger = [20,35,40,50]
const   findTotalBaggageWeight = (passenger) => {
    return passenger.reduce((total, weight) => total + weight, 0);
}
console.log(findTotalBaggageWeight(passenger));