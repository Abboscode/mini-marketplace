
import { useEffect } from 'react';
import CartItem from  './CartItem.jsx';
import { useState } from 'react';
import './CartList.css';
 function CartList({ items , onRemove}) {

 
const [cartItems, setCartItems] = useState([]);

useEffect(() => {
  setCartItems(items);
}, [items]);

console.log(cartItems);
return (
<div  className='list-container'>{
cartItems.map(item => (

    
<CartItem  item ={item} onRemove={onRemove} />    

))}</div>)




}

export default CartList;