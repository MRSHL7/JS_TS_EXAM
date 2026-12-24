// Use a Promise to simulate fetching flight details (number, fare, availability) from an
// airline's server.
function getFlightDetails() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let flight = {
                number: "A7",
                fare: 5500,
                availability: 25
            };

            resolve(flight);

        }, 2000);

    });
}

getFlightDetails()
    .then((flight) => {
        console.log("Flight Details:");
        console.log("Flight Number:", flight.number);
        console.log("Fare:", flight.fare);
        console.log("Available Seats:", flight.availability);
    })
    .catch((error) => {
        console.log("Error:", error);
    });
