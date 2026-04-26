import { Price } from '../atoms/Price'

export function SummaryRow({ label, value, amount }) {
  return (
    <div className="summaryRow">
      <div className="summaryRow__left">
        <div className="summaryRow__label">{label}</div>
        {value ? <div className="summaryRow__value">{value}</div> : null}
      </div>
      <div className="summaryRow__right">
        <span className="summaryRow__sign">{amount > 0 ? '+' : ''}</span>
        <Price amount={amount} />
      </div>
    </div>
  )
}

