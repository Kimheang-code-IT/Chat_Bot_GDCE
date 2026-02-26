import { useRoute } from 'vue-router'
import _ from 'lodash'

export const convertRoute = (): string[] => {
  const route = useRoute()
  return route.path
    .slice(1)
    .replace(/-/g, ' ')
    .split('/')
    .map((value) => value.charAt(0).toUpperCase() + value.slice(1))
}

export const reportError = (error: unknown) => {
  console.error(error)
}

export const isNotEmpty = <T>(item: T): boolean => {
  return !_.isEmpty(item)
}

export const isActiveRoute = (currentRouteName: string): string => {
  const name = getCurrentRouteName()
  return name.search(currentRouteName) !== -1 ? 'active' : ''
}

export const isFound = (name: string, findString: string): boolean => {
  return name.search(findString) !== -1
}

interface PaginationData {
  content?: unknown
  [key: string]: unknown
}

export const getPagination = (data: PaginationData): PaginationData => {
  delete data.content
  return data
}
