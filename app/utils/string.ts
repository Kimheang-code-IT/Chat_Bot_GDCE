export const removeDoubleSlash = (url: string) => {
  return url.replace(/\/\//g, '/')
}
export const toCamelCase = (e: string) =>
  e.replace(/_([a-z])/g, (g) => (g[1] ?? '').toUpperCase())
export const toSnakeCase = (e: string) =>
  e.match(/([A-Z])/g) ? e.replace(/[A-Z]/g, (l) => `_${l.toLowerCase()}`) : e

export const randomString = () => {
  return (Math.random() + 1).toString(36).substring(7)
}

export const stringSplitSpcChar = (str: string) => {
  if (str === null || str === '') {
    return []
  }

  if (typeof str === 'string') {
    const _s = str.split(/[.\-_,]/)
    const _a = _s.map((s) => s.toString().trim())
    return _a
  }
  return []
}

// export const findStringInArray = (
//   array: Array<string>,
//   findString: string,
// ): any => {
//   return array.some((item) => item.includes(findString))
// }

export const findStringInArray = (
  array: string[],
  findString: string,
): boolean => {
  return array.includes(findString)
}

export function toUpper(str: string | null | undefined): string {
  if (!str) return ''
  return String(str).toUpperCase()
}
