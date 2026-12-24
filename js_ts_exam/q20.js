const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db",
});
db.connect((err) => {
    if (err) {
        throw new err;
    } else{
        "Connected to the server"
    }

});
function insertData(flightName,fare,destination) {
    const query = "INSERT INTO flight (flightName, fare, destination) VALUES (?,?,?)";
    db.query(query, [flightName, fare, destination], (err, result) => {
        if (err) {
            throw new err;
        } else {
            console.log("Data inserted successfully",result.insertId);
        }
    }) 
 }
 function updateData(id,destination) {
    const query = "Update flight set destination where id=?";
    db.query(query, [id, destination], (err, result) => {
        if (err) {
            throw new err;
        } else {
            console.log("Data Updated successfully",result);
        }
    }) 
 }
 function deleteData(id) {
    const query = "Delete from flight where id=?";
    db.query(query, [id], (err, result) => {
        if (err) {
            throw new err;
        } else {
            console.log("Data Deleted successfully",result);
        }
    }) 
 }
function showData() {
    const query = "Select * from FLIGHTS";
    db.query(query, (err, result) => {
        if (err) {
            throw new err;
        } else {
            console.log("Data Showed",result);
        }
    }) 
 }
 function searchData(id) {
    const query = "Update flight set destination where id=?";
    db.query(query, [id], (err, result) => {
        if (err) {
            throw new err;
        } else {
            console.log("Data Searched ",result);
        }
    }) 
 }

// insertData("AirIndia",5000,"Mumbai");
// insertData("Indigo",7000,"Bali");
// insertData("mrshl",4500,"Delhi");
// deleteData(3);
// showData();
searchData(2);