import { useMemo } from 'react'
import { useConfigurator } from '../../context/ConfiguratorContext'
import { Card } from '../atoms/Card'
import { Button } from '../atoms/Button'
import { Price } from '../atoms/Price'
import { SummaryRow } from '../molecules/SummaryRow'

function toTitleCase(str) {
  return String(str)
    .replace(/[_-]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export function SummaryPanel() {
  const { product, categories, selectedOptions, optionsTotal, totalPrice, reset } =
    useConfigurator()

  const rows = useMemo(
    () =>
      categories.map((category) => ({
        category,
        label: toTitleCase(category),
        value: selectedOptions?.[category]?.label ?? '—',
        amount: selectedOptions?.[category]?.price ?? 0,
      })),
    [categories, selectedOptions],
  )

  return (
    <Card className="panel">
      <div className="summaryHeader">
        <h2 className="panel__title">Configuration Summary</h2>
        <button type="button" className="summaryHeader__iconBtn" aria-label="Summary">
          <span aria-hidden="true">⋯</span>
        </button>
      </div>

      <div className="panel__content">
        <div className="summaryRows">
          {rows.map((r) => (
            <SummaryRow key={r.category} label={r.label} value={r.value} amount={r.amount} />
          ))}
        </div>

        <div className="summaryTotalBox">
          <div className="summaryTotalBox__label">Total Price</div>
          <div className="summaryTotalBox__value">
            <Price amount={totalPrice} className="summaryTotalBox__price" />
          </div>
          <div className="summaryTotalBox__meta muted">
            (Base <Price amount={product.basePrice} /> + Options <Price amount={optionsTotal} />)
          </div>
        </div>

        <div className="summaryBreakdown">
          <div className="summaryBreakdown__line">
            <span className="muted">Base Price</span>
            <Price amount={product.basePrice} />
          </div>
          <div className="summaryBreakdown__line">
            <span className="muted">Options Total</span>
            <Price amount={optionsTotal} />
          </div>
          <div className="summaryBreakdown__line">
            <span className="muted">You Save</span>
            <span className="muted">—</span>
          </div>
        </div>

        <div className="summaryActions">
          <Button type="button" onClick={() => alert('Added to cart (demo)')} variant="primary">
            Add to Cart
          </Button>
          <button type="button" className="summaryReset" onClick={reset}>
            Reset Configuration
          </button>
        </div>
      </div>
    </Card>
  )
}

