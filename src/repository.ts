import { ValidateSpellPower } from "./decorators";
import type { House, NewWizard, Spell, Wizard } from "./types";

export class GenericRepository<T extends { id: number }> {
  private readonly items: T[] = [];
  private nextId = 1;

  add(item: Omit<T, "id">): T {
    const savedItem = { ...item, id: this.nextId++ } as T;
    this.items.push(savedItem);
    return { ...savedItem };
  }

  findAll(): T[] {
    return this.items.map((item) => ({ ...item }));
  }
}

export class WizardRepository extends GenericRepository<Wizard> {
  addWizard(wizard: NewWizard): Wizard {
    return this.add(wizard);
  }

  findByHouse(house: House): Wizard[] {
    return this.findAll().filter((wizard) => wizard.house === house);
  }
}

export class SpellRepository extends GenericRepository<Spell> {
  @ValidateSpellPower
  override add(spell: Omit<Spell, "id">): Spell {
    return super.add(spell);
  }
}
