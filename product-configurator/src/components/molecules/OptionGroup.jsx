import { RadioCard } from '../atoms/RadioCard'

function toTitleCase(str) {
  return String(str)
    .replace(/[_-]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export function OptionGroup({ index, category, options, selectedId, onSelect }) {
  return (
    <section className="optionGroup" aria-labelledby={`heading-${category}`}>
      <div className="optionGroup__head">
        <h3 className="optionGroup__title" id={`heading-${category}`}>
          <span className="optionGroup__step">{index + 1}.</span> {toTitleCase(category)}
        </h3>
        <p className="optionGroup__hint">Choose your preferred {toTitleCase(category).toLowerCase()}</p>
      </div>
      <div className="optionGroup__items">
        {options.map((opt) => (
          <RadioCard
            key={opt.id}
            name={category}
            value={opt.id}
            label={opt.label}
            price={opt.price}
            checked={selectedId === opt.id}
            onChange={(id) => onSelect(category, id)}
          />
        ))}
      </div>
    </section>
  )
}

