import currency from 'currency.js'

export default class CurrencyTransformer {
  static baseCurrency(val: number | string, isNumber = false): number | string {
    const result = currency(val).divide(1000)
    return isNumber
      ? result.value
      : result.format({
          pattern: '#!',
          precision: 0,
          symbol: '',
          separator: ',',
        })
  }

  static normalCurrency(val: number | string): string {
    return currency(val, {
      pattern: '#!',
      precision: 0,
      symbol: '',
      separator: ',',
    }).format()
  }

  static percentSign(val: number | string): string {
    return currency(Number(val) * 100, {
      pattern: '#!',
      negativePattern: '-#!',
      precision: 1,
      symbol: '%',
      separator: ',',
    }).format()
  }

  static khCurrency(val: number | string): string {
    return currency(val, {
      pattern: '#!',
      precision: 0,
      symbol: ' លានរៀល',
      separator: ',',
    }).format()
  }
}
