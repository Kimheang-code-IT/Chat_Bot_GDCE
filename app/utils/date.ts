import { addMinutes, endOfMonth, format, isAfter, startOfMonth } from 'date-fns'

export type DateInput = Date | string | number

export const getDate = (
  date: DateInput = new Date(),
  formatDate = 'yyyy-MM-dd',
): string => {
  return format(new Date(date), formatDate)
}

export const getDateTime = (
  date: DateInput = new Date(),
  formatDate = 'yyyy-MM-dd HH:mm:ss',
): string => {
  return format(new Date(date), formatDate)
}

export const cIsAfter = (
  date: DateInput,
  compareDate: DateInput,
  formatDate = 'yyyy-MM-dd HH:mm:ss',
): boolean => {
  const d1 = parseDate(date, formatDate)
  const d2 = parseDate(compareDate, formatDate)
  if (d1 === '' || d2 === '') return false
  return isAfter(new Date(d1), new Date(d2))
}

export const cAddMinutes = (minute: number, date: DateInput = new Date()): Date => {
  return addMinutes(new Date(date), minute)
}

export const parseDate = (date: DateInput | undefined | null, formatDate = 'yyyy-MM-dd'): string => {
  return typeof date === 'undefined' || date === null || date === ''
    ? ''
    : format(new Date(date), formatDate)
}

export const parseDateTime = (
  date: DateInput | undefined | null,
  formatDate = 'yyyy-MM-dd HH:mm:ss',
): string => {
  return typeof date === 'undefined' || date === null || date === ''
    ? ''
    : format(new Date(date), formatDate)
}

export const getFDateOfYear = (
  date: DateInput = new Date(),
  formatDate = 'yyyy-MM-dd',
): string => {
  const d = new Date(date)
  return format(new Date(d.getFullYear(), 0, 1), formatDate)
}

export const getEDateOfYear = (
  date: DateInput = new Date(),
  formatDate = 'yyyy-MM-dd',
): string => {
  const d = new Date(date)
  return format(new Date(d.getFullYear(), 11, 31), formatDate)
}

export interface FullDateInfo {
  date: string
  year: string
  month: string
  day: string
  yearAndMonth: string
  startDate: string
  endDate: string
  numDayOfMonth: number
  dayLists: (number | null)[]
}

export const getFullDate = (date: DateInput = new Date()): FullDateInfo => {
  const yearStr = getYear(date)
  const monthStr = getMonth(date)
  const yearNum = Number(yearStr)
  const monthNum = Number(monthStr)
  const numDayOfMonth = getNumDayOfMonth(yearNum, monthNum)
  const firstDay = new Date(yearNum, monthNum - 1, 1).getDay()
  return {
    date: getDate(date),
    year: yearStr,
    month: monthStr,
    day: getDate(date, 'dd'),
    yearAndMonth: getYearAndMonth(date),
    startDate: getDate(new Date(yearNum, monthNum - 1, 1)),
    endDate: getDate(new Date(yearNum, monthNum, 0)),
    numDayOfMonth,
    dayLists: getDayListsInMonth(yearNum, monthNum, numDayOfMonth, firstDay),
  }
}

function getDayListsInMonth(
  _year: number,
  _month: number,
  numDayOfMonth: number,
  firstDay: number,
): (number | null)[] {
  const daysArray: (number | null)[] = []

  for (let i = 0; i < firstDay; i++) {
    daysArray.push(null)
  }

  for (let day = 1; day <= numDayOfMonth; day++) {
    daysArray.push(day)
  }

  return daysArray
}

export const getYear = (date: DateInput = new Date(), formatDate = 'yyyy'): string => {
  return getDate(date, formatDate)
}

export const getMonth = (date: DateInput = new Date(), formatDate = 'MM'): string => {
  return getDate(date, formatDate)
}

export const getMonthNumber = (
  date: DateInput = new Date(),
  formatDate = 'MM',
): number => {
  return Number(getMonth(date, formatDate))
}

export const getDay = (date: DateInput = new Date(), formatDate = 'dd'): string => {
  return getDate(date, formatDate)
}

export const getYearAndMonth = (
  date: DateInput = new Date(),
  formatDate = 'yyyy-MM',
): string => {
  return getDate(date, formatDate)
}

export const getNumDayOfMonth = (
  year: number | string = Number(getYear()),
  month: number | string = Number(getMonth()),
): number => {
  return new Date(Number(year), Number(month), 0).getDate()
}

export interface WeekInfo {
  id: number
  title: string
  from: string
  to: string
  selectedWeek: boolean
}

export const getWeeksInMonth = (date: DateInput = new Date()): WeekInfo[] => {
  const fullDate = getFullDate(date)
  const today = Number(getDay(date))
  const numOfWeek = 4
  const numDayOfMonth = fullDate.numDayOfMonth
  let remainingDay = numDayOfMonth % 7

  const selectWeeks: WeekInfo[] = []
  let from = 0
  let to = 0
  for (let i = 1; i <= numOfWeek; i++) {
    from = to + 1
    to = to + 7

    if (remainingDay) {
      to += 1
      remainingDay -= 1
    }

    const selectedWeek = from <= today && today <= to

    const zeroFrom = from < 10 ? '0' + from : String(from)
    const zeroTo = to < 10 ? '0' + to : String(to)

    selectWeeks.push({
      id: i,
      title: 'common.week.week_' + i,
      from: fullDate.yearAndMonth + '-' + zeroFrom,
      to: fullDate.yearAndMonth + '-' + zeroTo,
      selectedWeek,
    })
  }
  return selectWeeks
}

/**
 * Get first date of month
 * @param date any valid date, defaults to today
 * @param formatDate output format, defaults to 'yyyy-MM-dd'
 */
export const getFirstDateOfMonth = (
  date: DateInput = new Date(),
  formatDate = 'yyyy-MM-dd',
): string => {
  return format(startOfMonth(new Date(date)), formatDate)
}

/**
 * Get last date of month
 * @param date any valid date, defaults to today
 * @param formatDate output format, defaults to 'yyyy-MM-dd'
 */
export const getLastDateOfMonth = (
  date: DateInput = new Date(),
  formatDate = 'yyyy-MM-dd',
): string => {
  return format(endOfMonth(new Date(date)), formatDate)
}
