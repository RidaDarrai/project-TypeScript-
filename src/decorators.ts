export function ValidateSpellPower(
  _target: object,
  _propertyKey: string | symbol,
  descriptor: PropertyDescriptor,
): void {
  const original = descriptor.value;
  if (typeof original !== "function") {
    throw new TypeError("ValidateSpellPower can only decorate methods");
  }

  descriptor.value = function (this: object, ...args: unknown[]): unknown {
    const spell = args[0];
    if (
      typeof spell !== "object" ||
      spell === null ||
      !("power" in spell) ||
      typeof spell.power !== "number"
    ) {
      throw new TypeError("A spell with numeric power is required");
    }
    if (spell.power < 0) {
      throw new RangeError("Spell power cannot be negative");
    }

    return Reflect.apply(original, this, args);
  };
}
