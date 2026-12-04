import { useEffect, useMemo, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage'
import { CartContext } from './cartContext'

export function CartProvider({ children }) {
  const [lines, setLines] = useState(() => readStorage('christyanah-cart', []))

  useEffect(() => {
    writeStorage('christyanah-cart', lines)
  }, [lines])

  const addLine = (line) => {
    setLines((current) => [
      ...current,
      { ...line, id: `${line.product.id}-${Date.now()}-${current.length}` },
    ])
  }

  const removeLine = (lineId) => setLines((current) => current.filter((line) => line.id !== lineId))
  const updateLine = (lineId, changes) => setLines((current) =>
    current.map((line) => line.id === lineId ? { ...line, ...changes } : line),
  )

  const value = useMemo(() => ({
    lines,
    cartCount: lines.reduce((sum, line) => sum + Number(line.quantity || 1), 0),
    addLine,
    removeLine,
    updateLine,
  }), [lines])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

