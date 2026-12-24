// Write a function that throws an exception if the number of available seats on a
// flight falls below 5
class SeatsUnavailable extends Error{
     constructor() {
        super();
        this.name = "SeatsUnavailable";
        this.message = "Seats are unavailable";
    }
}

function checkAvailableSeats(seats) {
    if (seats < 5) {
        throw new SeatsUnavailable();
    } else {
        console.log("Seats are available");
    }
}
checkAvailableSeats(4);