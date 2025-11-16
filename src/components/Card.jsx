import "./Card.css"
import { useState, useEffect } from "react";

function Card(props) {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(c => c + 1);
    };

    const decrement = () => {
        setCount(c => (c > 0 ? c - 1 : 0))
    };

    const subtotal = props.price * count;

    useEffect(() => {
        if (props.handleSubtotalChange) {
            props.handleSubtotalChange(subtotal, props.product);
        }
    }, [subtotal]);

    function handleAddToCart() {
        if (count == 0) return;
        const newItem = {
            product: props.product,
            image: props.image,
            quantity: count,
            subtotal: subtotal
        };

        if (props.onAddToCart) {
            props.onAddToCart(newItem);
        }
    }

    return(
        <>
        <div className="card">
            <img src={props.image} alt="Profile picture" height={172} width={172} className='card-image'/>
            <h3 className='card-title'>{props.product}</h3>
            <div className="card-description">
                <p>{props.description}</p>
                <pre>{props.specifications}</pre>
            </div>
            
            <p className='card-text'>
                ${props.price.toLocaleString()}<br/>
                Item in stock: {props.stock}<br/>
                {props.stock < 5 && (
                    <span className="low-stock"> ⚠️ Low Stock!</span>
                )}
            </p>
            <p className='card-text'>Rating: {props.rating}</p>
            <div className="increment-decrement">
                <button className="decrement" onClick={decrement} disabled={count <= 0}> - </button>
                <p className="per-unit"> {count} </p>
                <button className="increment" onClick={increment}> + </button>
            </div>
            <p className='card-text'>${subtotal.toLocaleString()}</p>
            <button className="add-cart" onClick={handleAddToCart}>Add to Cart</button>
        </div>
        </>
    );
}

export default Card