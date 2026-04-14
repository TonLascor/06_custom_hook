
import './App.css';
import { useCart } from './hooks/useCart';
import { products } from './data/products';
import ProductCart from './components/ProductCart';
import Cart from './components/Cart';

function App() {

  const { cart, addToCart, removeFromCart, updateQuantity, total } = useCart();

  return (
    <>
      <div className="app">
        <header>
          <h1>Shopping Cart</h1>
        </header>
        <main >
          <section className="products">
            {products.map(product => (
              <ProductCart
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}

          </section>
          <Cart cart={cart} onRemove={removeFromCart} onUpdateQuantity={updateQuantity} total={total}></Cart>
        </main>
      </div>

    </>
  );

}

export default App;
