import { useConfigurator } from '../../context/ConfiguratorContext'
import { Card } from '../atoms/Card'
import { OptionGroup } from '../molecules/OptionGroup'

export function ConfiguratorPanel() {
  const { product, categories, selections, selectOption } = useConfigurator()

  return (
    <Card className="panel">
      <h2 className="panel__title">Configuration</h2>
      <div className="panel__content">
        {categories.map((category, idx) => (
          <OptionGroup
            key={category}
            index={idx}
            category={category}
            options={product.options[category]}
            selectedId={selections[category]}
            onSelect={selectOption}
          />
        ))}
      </div>
    </Card>
  )
}

