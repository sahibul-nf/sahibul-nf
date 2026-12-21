import { createRoot } from 'react-dom/client'
import './index.css'
import { ProductPage } from './components/ProductPage'
import { products } from './data/products'

const id = document.body.dataset.product ?? ''
const product = products[id]
const container = document.getElementById('root')

if (product && container) {
  createRoot(container).render(<ProductPage product={product} />)
}
