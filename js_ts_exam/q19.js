// Assign an anonymous function to a variable increaseFares that takes an array
// of fares and increases each by 500.
const fares = [1000, 1500, 2000, 2500];
const increaseFares = (fares) => {
    return fares.map(fare => fare + 500);
}
console.log(increaseFares(fares));
