import { CacheResult } from "./decorators";
import { SpellRepository, WizardRepository } from "./repository";
import { houses } from "./types";
import type { House, Spell, SpellCastEvent, Wizard } from "./types";

export function handleSpellCast(event: SpellCastEvent): string {
  return `Wizard ${event.wizardId} cast ${event.spellName}`;
}

export function isHouse(value: unknown): value is House {
  return houses.some((house) => house === value);
}

export function isWizard(value: unknown): value is Wizard {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "name" in value &&
    typeof value.name === "string" &&
    "house" in value &&
    isHouse(value.house)
  );
}

export class SpellStatsService {
  private calculations = 0;

  @CacheResult
  getPowerScore(spell: Spell): number {
    this.calculations += 1;
    return spell.power * 2;
  }

  getCalculationCount(): number {
    return this.calculations;
  }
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

  const spells = new SpellRepository();
  const lumos = spells.add({ name: "Lumos", power: 3 });
  const statistics = new SpellStatsService();
  console.log("Lumos power score:", statistics.getPowerScore(lumos));
  console.log("Cached power score:", statistics.getPowerScore(lumos));
}

if (require.main === module) {
  runDemo();
}
