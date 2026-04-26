import { Price } from './Price'

export function RadioCard({
  name,
  value,
  label,
  price = 0,
  checked = false,
  onChange,
}) {
  const inputId = `${name}-${value}`

  return (
    <label className={`radioCard ${checked ? 'radioCard--checked' : ''}`.trim()} htmlFor={inputId}>
      <span className="radioCard__main">
        <span className="radioCard__label">{label}</span>
        <span className="radioCard__meta">
          <span className="radioCard__delta">{price > 0 ? '+' : ''}</span>
          <Price amount={price} />
        </span>
      </span>
      <input
        id={inputId}
        className="radioCard__input"
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
      />
      <span className="radioCard__dot" aria-hidden="true" />
    </label>
  )
}

