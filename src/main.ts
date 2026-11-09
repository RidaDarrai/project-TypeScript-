import { WizardRepository } from "./repository";

const wizards = new WizardRepository();
const harry = wizards.addWizard({ name: "Harry Potter", house: "Gryffindor" });

console.log(`Saved ${harry.name} with ID ${harry.id}`);
console.log("Gryffindor wizards:", wizards.findByHouse("Gryffindor"));
