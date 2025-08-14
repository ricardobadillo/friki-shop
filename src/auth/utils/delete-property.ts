export function deleteProperty<T extends object, K extends keyof T>(
  obj: T,
  property: K,
): Omit<T, K> {
  const { [property]: _, ...objectWithoutProperty } = obj;
  console.log(_);
  return objectWithoutProperty;
}
