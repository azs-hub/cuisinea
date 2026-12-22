export const getParamValue = (param: string | string[]) => {
  if (Array.isArray(param)) {
    return param[0]
  }
  return param
}

// "Anna Smith" -> "AS", "anna" -> "A"
export const getInitials = (name: string) =>
  name
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')
