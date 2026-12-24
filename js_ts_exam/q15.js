// Use async and await to simulate fetching and displaying a passenger's booking
// history.
async function getBookingHistory() {

    let bookings = await new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 101, name: "Sahil", from: "Mumbai", to: "Delhi" },
                { id: 102, name: "Scout", from: "Pune", to: "Goa" },
            ]);
        }, 2000);
    });

    console.log("Passenger Booking History:");

    bookings.forEach((booking) => {
        console.log(booking);
    });
}

getBookingHistory();