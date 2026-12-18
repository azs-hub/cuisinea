export function createEmptyObject<T>(type: new () => T): T {
  const instance = new type()
  // Loop over the object's keys and set them to default values
  Object.keys(instance).forEach((key: string) => {
    const value = instance[key]
    if (Array.isArray(value)) {
      instance[key] = [] as any // If it's an array, initialize it as an empty array
    } else if (typeof value === 'object' && value !== null) {
      instance[key] = {} // If it's an object, initialize it as an empty object
    } else {
      instance[key] = null // Otherwise, set it to null (or a default value like '' for strings, 0 for numbers)
    }
  })
  return instance
}
