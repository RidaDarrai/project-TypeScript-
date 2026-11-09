import assert from "node:assert/strict";
import test from "node:test";
import { WizardRepository } from "./repository";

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
