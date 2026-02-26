export function leapYear(year: number) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}
export function checkFalsePositiveDates(dateString: string) {
  if (dateString.length === 10) {
    const normalizedDate = dateString.replace('.', '-').replace('/', '-')
    const parts = normalizedDate.split('-')
    if (parts.length === 3) {
      const yStr = parts[0]
      const mStr = parts[1]
      const dStr = parts[2]
      if (yStr?.length === 4 && mStr !== undefined && dStr !== undefined) {
        const y = parseInt(yStr, 10)
        const m = parseInt(mStr, 10)
        const d = parseInt(dStr, 10)
        if (m === 2) {
          if (leapYear(y)) {
            if (d > 29) {
              return false
            }
          } else {
            if (d > 28) {
              return false
            }
          }
        }
        if (m === 4 || m === 6 || m === 9 || m === 11) {
          if (d > 30) {
            return false
          }
        }
      }
    }
    return true
  }
  return true
}

export function isValidDate(dateString: string | number): boolean {
  if (typeof dateString === 'number') {
    const testDate = new Date(dateString)
    return !Number.isNaN(testDate.getTime())
  }
  const testDate = new Date(dateString)
  if (testDate.toString() === 'Invalid Date') {
    return false
  }
  return checkFalsePositiveDates(String(dateString))
}
