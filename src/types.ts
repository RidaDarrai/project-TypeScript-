export const houses = [
  "Gryffindor",
  "Slytherin",
  "Ravenclaw",
  "Hufflepuff",
] as const;

export type House = (typeof houses)[number];

export type Wizard = {
  id: number;
  name: string;
  house: House;
};

export type NewWizard = Omit<Wizard, "id">;

export type Spell = {
  id: number;
  name: string;
  power: number;
};

export type AcademyEvent =
  | { type: "spell-cast"; wizardId: number; spellName: string }
  | { type: "level-up"; wizardId: number; newLevel: number }
  | { type: "wizard-expelled"; wizardId: number };

export type SpellCastEvent = Extract<AcademyEvent, { type: "spell-cast" }>;
