import { useState } from "react";
import Card from "./Card";
import "./ProductList.css";
import Cart from "./Cart";

function ProductList() {
    const [products, setProducts] = useState([
        {
            product: "Classic White T-Shirt",
            image: "https://cdn.thewirecutter.com/wp-content/media/2025/09/BEST-MENS-WHITE-TEES-SUB-2048px-5942.jpg?auto=webp&quality=75&width=1024",
            price: 899,
            rating: 4.7,
            stock: 42,
            category: "Tops",
            description:
                "A timeless classic made from 100% soft cotton. Breathable, lightweight, and perfect for any casual outfit.",
            specifications: `Material: 100% Cotton
Fit: Regular
Sizes: S, M, L, XL
Care: Machine wash cold
Color: White`
        },
        {
            product: "Slim Fit Denim Jeans",
            image: "https://www.politix.com.au/dw/image/v2/ABBA_PRD/on/demandware.static/-/Sites-politix-master-catalog/default/dw34c28b44/images/hires/Winter22/C1%20-%20Batch%202/zd04-lt-indigo-1.jpg?sw=2500&sh=3000&sm=cut",
            price: 2499,
            rating: 4.8,
            stock: 35,
            category: "Bottoms",
            description:
                "Stylish and durable slim-fit jeans crafted from stretch denim. Designed for comfort and versatility.",
            specifications: `Material: 98% Cotton, 2% Elastane
Fit: Slim
Waist: Mid-rise
Care: Machine wash cold
Color: Indigo Blue`
        },
        {
            product: "Lightweight Hoodie",
            image: "https://www.ridgemerino.com/cdn/shop/files/20007-SIC_2048x.jpg?v=1761347213",
            price: 1899,
            rating: 4.9,
            stock: 28,
            category: "Outerwear",
            description:
                "Comfortable and breathable hoodie with minimalist design. Ideal for layering or casual wear.",
            specifications: `Material: Cotton Blend
Fit: Relaxed
Features: Drawstring hood, front pocket
Care: Machine wash gentle
Colors: Black, Gray`
        },
       ]);

    const [subtotal, setSubtotal] = useState({});

    const handleSubtotalChange = (subtotal, productName) => {
        setSubtotal(s => ({...s, [productName]: subtotal}));
    };

    const [cartItems, setCartItems] = useState([]);

    const onAddToCart = (item) => {
        setCartItems(prev => {
            // Check if the product being added already exists in the cart
            const existing = prev.find(p => p.product == item.product);
            if (existing) {
                // If the product already exists in the cart:
                // - create a new array by mapping over the previous cart
                // - when we find the existing product, update its quantity and subtotal
                return prev.map(p => 
                    p.product === item.product ?
                    {...p, quantity: p.quantity + item.quantity, subtotal: p.subtotal + item.subtotal} :
                    p // leave all other items unchanged
                );
            } else {
                // If the product does not exist in the cart:
                // - return a new array with all previous items plus the new one
                return [...prev, item];
            }
        })
    }

    const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

    function handleDeleteItem(index) {
        setCartItems(c => c.filter((_, i) => i !== index));
    }

    const [productName, setProductName] = useState("");
    const [productImg, setProductImg] = useState("");
    const [productPrice, setProductPrice] = useState(0);
    const [productRating, setProductRating] = useState(0);
    const [productQuantity, setProductQuantity] = useState(0);
    const [productDescription, setProductDescription] = useState("");
    const [productCategory, setProductCategory] = useState("");
    const [productSpecification, setProductSpecification] = useState("");

    function handleAddProduct() {
        if (!productName || !productPrice || !productImg) {
            alert("Please fill in all required fields");
            return;
        }

        const newProduct = {
                        product: productName, 
                        image: productImg, 
                        price: productPrice, 
                        rating: productRating,
                        stock: productQuantity,
                        category: productCategory,
                        description: productDescription,
                        specifications: productSpecification}

        setProducts(p => [...p, newProduct]);

        // Resets input form after adding new product
        setProductName("");
        setProductImg("");
        setProductPrice("");
        setProductRating("");
        setProductQuantity("");
        setProductCategory("");
        setProductDescription("");
        setProductSpecification("");
    }

    const [filter, setFilter] = useState("");

    return(
        <>
        <div className="add-product-list">
            <table>
                <tbody>
                    <tr>
                        <td>
                            <h3>Product Name:</h3>
                            <input type="text" 
                            value={productName} 
                            placeholder="Enter product name" 
                            onChange={(e) => setProductName(e.target.value)} 
                            required/>
                        </td>
                        <td>
                            <h3>Product Image:</h3>
                            <input type="text" 
                            value={productImg}
                            placeholder="Paste the image address of your product" 
                            onChange={(e) => setProductImg(e.target.value)} 
                            required/>
                        </td>
                        <td>
                            <h3>Product Category:</h3>
                            <input 
                            type="text" 
                            value={productCategory} 
                            placeholder="Enter category" 
                            onChange={(e) => setProductCategory(e.target.value)} 
                            required/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <h3>Product Description:</h3>
                            <textarea 
                            value={productDescription}
                            placeholder="Enter description"
                            onChange={(e) => setProductDescription(e.target.value)}
                            cols={40}
                            rows={6}
                            required></textarea>
                        </td>
                        <td>
                            <h3>Product Specification:</h3>
                            <textarea 
                            value={productSpecification}
                            placeholder="Enter specification"
                            onChange={(e) => setProductSpecification(e.target.value)}
                            cols={40}
                            rows={6}
                            required></textarea>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <h3>Product Price:</h3>
                            <input 
                            type="number" 
                            value={productPrice} 
                            placeholder="Price" 
                            onChange={(e) => setProductPrice(Number(e.target.value))} 
                            required/>
                        </td>
                        <td>
                            <h3>Product Rating:</h3>
                            <input 
                            type="number" 
                            value={productRating} 
                            placeholder="Rating"
                            min={0}
                            max={5}
                            step={0.1}
                            onChange={(e) => {
                                const val = Number(e.target.value);
                                if (val <= 5 && val >= 0) setProductRating(val);
                            }} 
                            required/>
                        </td>
                        <td>
                            <h3>Product Quantity:</h3>
                            <input 
                            type="number" 
                            value={productQuantity} 
                            placeholder="Quantity" 
                            onChange={(e) => setProductQuantity(Number(e.target.value))} 
                            required/>
                        </td>   
                    </tr>
                </tbody>
            </table>
            <br />
            <button onClick={handleAddProduct}> Add Product </button>
        </div>

        <h1>Products</h1>
        <select name="filter" className="filter-select"
        onChange={(e) => setFilter(e.target.value)}>
            <option value="">All</option>
            {[...new Set(products.map(p => p.category))].map(cat => (
                <option key={cat} value={cat}>{cat}</option>
            ))}
        </select>

        <div className="product-list">
            {products
            .filter(p => !filter || p.category === filter)
            .map((p, index) => <Card key={index} 
                                 product={p.product} 
                                 image={p.image} 
                                 price={p.price}
                                 rating={p.rating}
                                 stock={p.stock}
                                 description={p.description}
                                 specifications={p.specifications}
                                 handleSubtotalChange={handleSubtotalChange}
                                 onAddToCart={onAddToCart}/>)}
        </div>

        <h1>Shopping Cart</h1>
        <div className="cart-list">
            <Cart items={cartItems} onDeleteItem={handleDeleteItem}/>

            <div className="cart-total">
                <strong>Total:</strong> ${total.toLocaleString()}
            </div>
        </div>
        </>
    );
}

export default ProductList;