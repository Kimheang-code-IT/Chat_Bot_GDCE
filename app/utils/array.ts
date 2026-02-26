export const getColumns = (items: any, column: any) => {
  return items?.map((item: any) => item[column])
}
