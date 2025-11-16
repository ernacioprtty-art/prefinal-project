import "./Cart.css"

function Cart({items, onDeleteItem}) {

    return (
        <>
        {items.length === 0 ? (
        <h2 className="cart-text">Your cart is empty.</h2>
        ) : (
        items.map((item, index) => (
          <div className="cart-item" key={index}>
            <img src={item.image} alt={item.product} width={130} height={130} />
            <div className="cart-details">
              <h4>{item.product}</h4>
              <p>Quantity: {item.quantity}</p>
              <p>Subtotal: ${item.subtotal.toLocaleString()}</p>
            </div>
            <button onClick={() => onDeleteItem(index)}>Delete</button>
          </div>
        ))
      )}
        
        </>
    );
}

export default Cart;