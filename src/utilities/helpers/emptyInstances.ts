export function createEmptyObject<T extends object>(type: new () => T): T {
  const instance = new type()
  const fields = instance as Record<string, unknown>
  // Loop over the object's keys and set them to default values
  Object.keys(instance).forEach((key: string) => {
    const value = fields[key]
    if (Array.isArray(value)) {
      fields[key] = [] // If it's an array, initialize it as an empty array
    } else if (typeof value === 'object' && value !== null) {
      fields[key] = {} // If it's an object, initialize it as an empty object
    } else {
      fields[key] = null // Otherwise, set it to null (or a default value like '' for strings, 0 for numbers)
    }
  })
  return instance
}
