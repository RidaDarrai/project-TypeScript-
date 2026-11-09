import { WizardRepository } from "./repository";
import type { SpellCastEvent } from "./types";

export function handleSpellCast(event: SpellCastEvent): string {
  return `Wizard ${event.wizardId} cast ${event.spellName}`;
}

function runDemo(): void {
  const wizards = new WizardRepository();
  const harry = wizards.addWizard({
    name: "Harry Potter",
    house: "Gryffindor",
  });

  console.log(`Saved ${harry.name} with ID ${harry.id}`);
  console.log("Gryffindor wizards:", wizards.findByHouse("Gryffindor"));
  console.log(
    handleSpellCast({
      type: "spell-cast",
      wizardId: harry.id,
      spellName: "Expelliarmus",
    }),
  );
}

if (require.main === module) {
  runDemo();
}
