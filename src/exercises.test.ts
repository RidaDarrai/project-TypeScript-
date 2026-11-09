import assert from "node:assert/strict";
import test from "node:test";
import { handleSpellCast } from "./main";
import { SpellRepository, WizardRepository } from "./repository";
import type { AcademyEvent, SpellCastEvent } from "./types";

test("exercise 1: assigns IDs when creating wizards", () => {
  const repository = new WizardRepository();

  const wizard = repository.addWizard({
    name: "Hermione Granger",
    house: "Gryffindor",
  });

  assert.equal(wizard.id, 1);
  assert.deepEqual(repository.findAll(), [wizard]);
});

test("exercise 2: finds only wizards from the requested house", () => {
  const repository = new WizardRepository();
  repository.addWizard({ name: "Harry Potter", house: "Gryffindor" });
  repository.addWizard({ name: "Draco Malfoy", house: "Slytherin" });

  assert.deepEqual(
    repository.findByHouse("Gryffindor").map((wizard) => wizard.name),
    ["Harry Potter"],
  );
  assert.deepEqual(repository.findByHouse("Hufflepuff"), []);
});

test("exercise 3: extracts and handles only spell-cast events", () => {
  const event: AcademyEvent = {
    type: "spell-cast",
    wizardId: 7,
    spellName: "Expelliarmus",
  };
  const spellCast: SpellCastEvent = event;

  assert.equal(handleSpellCast(spellCast), "Wizard 7 cast Expelliarmus");

  // @ts-expect-error A level-up event is not a spell-cast event.
  handleSpellCast({ type: "level-up", wizardId: 7, newLevel: 2 });
});

test("exercise 4: rejects spells with negative power", () => {
  const repository = new SpellRepository();

  assert.deepEqual(repository.add({ name: "Lumos", power: 3 }), {
    id: 1,
    name: "Lumos",
    power: 3,
  });
  assert.throws(
    () => repository.add({ name: "Invalid spell", power: -1 }),
    RangeError,
  );
  assert.equal(repository.findAll().length, 1);
});
