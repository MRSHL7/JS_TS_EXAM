// Using TypeScript, define an abstract class CrewMember with abstract methods
// getDetails() and getRole(). Implement them in the derived classes Pilot
// and CabinCrew.

abstract class CrewMember{
    name : string;
    role : string;
    constructor(name:string,role:string){
        this.name= name;
        this.role= role;
    }
    getDetails():void{};
    getRole():void{};
}
class Pilot extends CrewMember{
    
    getDetails(): void {
        console.log("Name : ",this.name);
    }
    getRole(): void {
         console.log("Role : ",this.role);
    }
}

class CabinCrew extends CrewMember{
    
    getDetails(): void {
        console.log("Name : ",this.name);
    }
    getRole(): void {
         console.log("Role : ",this.role);
    }
}
console.log("Pilot Details");
const pil = new Pilot("MRSHL","PILOT");
pil.getDetails();
pil.getRole();

console.log("CabinCrew Details");
const cab = new CabinCrew("SAHIL","CABIN CREW");
cab.getDetails();
cab.getRole();
