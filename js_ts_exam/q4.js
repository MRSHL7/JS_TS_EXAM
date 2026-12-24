"use strict";
// Using TypeScript, define an abstract class CrewMember with abstract methods
// getDetails() and getRole(). Implement them in the derived classes Pilot
// and CabinCrew.
class CrewMember {
    name;
    role;
    constructor(name, role) {
        this.name = name;
        this.role = role;
    }
    getDetails() { }
    ;
    getRole() { }
    ;
}
class Pilot extends CrewMember {
    getDetails() {
        console.log("Name : ", this.name);
    }
    getRole() {
        console.log("Role : ", this.role);
    }
}
class CabinCrew extends CrewMember {
    getDetails() {
        console.log("Name : ", this.name);
    }
    getRole() {
        console.log("Role : ", this.role);
    }
}
console.log("Pilot Details");
const pil = new Pilot("MRSHL", "PILOT");
pil.getDetails();
pil.getRole();
console.log("CabinCrew Details");
const cab = new CabinCrew("SAHIL", "CABIN CREW");
cab.getDetails();
cab.getRole();
