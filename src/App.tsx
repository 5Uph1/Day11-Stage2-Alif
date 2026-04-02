import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import { Button } from './components/ui/button'
import { CartProvider } from './contexts/CartProvider'
import {Product} from './pages/product'
import { Cart } from './pages/cart'

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-100">
          
          {/* NAVBAR */}
          <div className="bg-white shadow-sm">
            <div className="max-w-4xl mx-auto px-4 py-3 flex gap-3">
              
              <Button asChild variant="outline">
                <Link to="/product">🛍 Product</Link>
              </Button>

              <Button asChild variant="outline">
                <Link to="/cart">🛒 Cart</Link>
              </Button>

            </div>
          </div>

          {/* CONTENT */}
          <div className="max-w-4xl mx-auto p-4">
            <Routes>
              <Route path="/product" element={<Product />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </div>

        </div>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
