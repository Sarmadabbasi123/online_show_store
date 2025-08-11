import Footer from '@/components/Footer'
import Header from '@/components/Header'
import '@/styles/globals.css'
import Head from 'next/head'
import { useState, useEffect, createContext, useContext } from 'react'
import Headroom from 'react-headroom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Cart from '../classes/Cart'

export const productInfo = createContext();

// using Context api to use functions in other files
export function MyContext() {
  return useContext(productInfo)  
}

// App Function
export default function App({ Component, pageProps }) {
  const [cartManager] = useState(() => new Cart());
  const [cartState, setCartState] = useState(cartManager.getCartSummary());

  // Update cart state when cart changes
  useEffect(() => {
    const updateCartState = () => {
      setCartState(cartManager.getCartSummary());
    };

    // Listen for cart changes
    const interval = setInterval(updateCartState, 100);
    return () => clearInterval(interval);
  }, [cartManager]);

  // Cart functions using the Cart class
  const addToCart = (itemCode, name, qty, price, size, variant, img, description) => {
    const result = cartManager.addItem(itemCode, name, qty, price, size, variant, img, description);
    setCartState(result);
  };

  const oneMinusQty = (itemCode) => {
    const result = cartManager.removeOneQuantity(itemCode);
    setCartState(result);
  };

  const oneAddQty = (itemCode) => {
    const result = cartManager.addOneQuantity(itemCode);
    setCartState(result);
  };

  const delQty = (itemCode) => {
    const result = cartManager.removeItem(itemCode);
    setCartState(result);
  };

  const clearCart = () => {
    const result = cartManager.clear();
    setCartState(result);
  };


  return (
    <>
      <Head />
      <Headroom >
        <Header cart={cartState.items}/>
      </Headroom>

      <productInfo.Provider className={"dark"} value={{ 
        cart: cartState.items, 
        addToCart, 
        oneMinusQty, 
        clearCart, 
        subTotal: cartState.subTotal,
        oneAddQty,
        delQty 
      }}  {...pageProps} >

        <Component />

      </productInfo.Provider>
      
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      {/* <Wrapper> */}
      <Footer />
      {/* </Wrapper> */}

      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="true"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Oswald:wght@200;300;400;500;600;700&family=Urbanist:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
        rel="stylesheet"
      />

    </>
  )
}
