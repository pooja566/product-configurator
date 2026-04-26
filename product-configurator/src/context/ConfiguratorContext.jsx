import { createContext, useContext, useMemo, useState } from 'react'
import { productData } from '../data/productData'
import {
  buildSelectedOptions,
  calcOptionsTotal,
  getInitialSelections,
} from '../utils/pricing'

const ConfiguratorContext = createContext(null)

export function ConfiguratorProvider({ children }) {
  const product = productData
  const [selections, setSelections] = useState(() => getInitialSelections(product))

  const selectedOptions = useMemo(
    () => buildSelectedOptions(product, selections),
    [product, selections],
  )

  const optionsTotal = useMemo(() => calcOptionsTotal(selectedOptions), [selectedOptions])
  const totalPrice = product.basePrice + optionsTotal

  const categories = useMemo(() => Object.keys(product.options ?? {}), [product])

  function selectOption(category, optionId) {
    setSelections((prev) => {
      if (prev?.[category] === optionId) return prev
      return { ...prev, [category]: optionId }
    })
  }

  function reset() {
    setSelections(getInitialSelections(product))
  }

  const value = useMemo(
    () => ({
      product,
      categories,
      selections,
      selectedOptions,
      optionsTotal,
      totalPrice,
      selectOption,
      reset,
    }),
    [product, categories, selections, selectedOptions, optionsTotal, totalPrice],
  )

  return <ConfiguratorContext.Provider value={value}>{children}</ConfiguratorContext.Provider>
}

export function useConfigurator() {
  const ctx = useContext(ConfiguratorContext)
  if (!ctx) throw new Error('useConfigurator must be used within ConfiguratorProvider')
  return ctx
}

