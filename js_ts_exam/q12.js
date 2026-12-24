// Create a user-defined exception InvalidPromoCode and demonstrate it when a
// passenger applies an invalid code at checkout.
class InvalidPromoCode extends Error{
    constructor() {
        super();
        this.name = "InvalidPromoCode";
        this.message = "Enter Valid Promo Code";
    }
}
class Passenger extends InvalidPromoCode{
    code = "FREECODE";
    checkout(code){
        if(!code=="FREECODE"){
            throw new InvalidPromoCode();
        } else{
            console.log("Code is Validate");
        }
    }
}
const pass = new Passenger();
pass.checkout();