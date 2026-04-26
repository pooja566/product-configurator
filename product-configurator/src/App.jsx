import { ConfiguratorProvider } from './context/ConfiguratorContext'
import { ProductConfiguratorPage } from './pages/ProductConfiguratorPage'
import './styles/app.css'

export default function App() {
  return (
    <ConfiguratorProvider>
      <ProductConfiguratorPage />
    </ConfiguratorProvider>
  )
}
