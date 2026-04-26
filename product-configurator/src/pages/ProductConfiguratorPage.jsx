import { useConfigurator } from '../context/ConfiguratorContext'
import { PageHeader } from '../components/organisms/PageHeader'
import { ProductGallery } from '../components/organisms/ProductGallery'
import { ConfiguratorPanel } from '../components/organisms/ConfiguratorPanel'
import { SummaryPanel } from '../components/organisms/SummaryPanel'

export function ProductConfiguratorPage() {
  const { product } = useConfigurator()

  return (
    <main className="appShell">
      <div className="outerCard">
        <PageHeader
          title={product.name}
          subtitle="Configure your chair and see the price update in real-time."
        />

        <div className="outerCard__grid">
          <ProductGallery alt={product.name} />
          <ConfiguratorPanel />
          <SummaryPanel />
        </div>
      </div>
    </main>
  )
}

