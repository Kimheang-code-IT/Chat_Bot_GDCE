import { useRouter } from 'vue-router'

export const getCurrentRoute = () => {
  const router = useRouter()
  return router.currentRoute.value
}

export const getCurrentRouteName = () => {
  const { name }: any = getCurrentRoute()
  return name
}

export const getCurrentRoutePath = () => {
  const { path }: any = getCurrentRoute()
  return path
}

export const getCurrentRouteQuery = () => {
  const { query }: any = getCurrentRoute()
  return query
}

export const routerPush = (payload: any) => {
  const router = useRouter()
  return router.push(payload)
}
