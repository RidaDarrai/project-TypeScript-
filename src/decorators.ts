const methodCaches = new WeakMap<object, Map<string, unknown>>();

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

export function CacheResult(
  _target: object,
  _propertyKey: string | symbol,
  descriptor: PropertyDescriptor,
): void {
  const original = descriptor.value;
  if (typeof original !== "function") {
    throw new TypeError("CacheResult can only decorate methods");
  }

  descriptor.value = function (this: object, ...args: unknown[]): unknown {
    const cacheKey = JSON.stringify(args);
    if (cacheKey === undefined) {
      throw new TypeError("Method arguments could not be serialized");
    }

    let instanceCache = methodCaches.get(this);
    if (instanceCache === undefined) {
      instanceCache = new Map<string, unknown>();
      methodCaches.set(this, instanceCache);
    }
    if (instanceCache.has(cacheKey)) {
      return instanceCache.get(cacheKey);
    }

    const result: unknown = Reflect.apply(original, this, args);
    instanceCache.set(cacheKey, result);
    return result;
  };
}
