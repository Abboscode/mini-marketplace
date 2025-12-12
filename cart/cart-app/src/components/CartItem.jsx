import './CartItem.css';


function CartItem({  item, onRemove }) {

   
    return (

        <div className="item-container"  key={item.id} >
            <div className="cart-image-container" >
                <img src={item.image} alt={item.title} style={{ width: "100px", height: "100px", backgroundColor: "grey" }} />
            </div>

            <p className="cart-item-title" >{item.title}</p>
            <p className="cart-item-price" >${item.price}</p>
            <button className="remove-btn" onClick={() => onRemove(item.id)}>Remove</button>
        </div>

    );
}

export default CartItem;