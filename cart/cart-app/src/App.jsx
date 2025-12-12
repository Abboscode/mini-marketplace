import React from 'react'

import './App.css'
import CartList from './components/CartList.jsx';



const items = JSON.parse(localStorage.getItem('cartItems'));

//remove item from cart and also from local storage
function onRemoveItem(id){
  const updatedItems = items.filter(item => item.id !== id);
  localStorage.setItem('cartItems', JSON.stringify(updatedItems));
  window.location.reload();
}

console.log(items);
function App() {
    const mystyle = {
   display: "flex",
    justifyContent: "center",
    }

  return (
    <>
     <CartList  items={items } onRemove={onRemoveItem} >  </CartList>
    </>
  )
}

export default App
