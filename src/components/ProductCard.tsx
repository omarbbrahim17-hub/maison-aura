import React from 'react';
import './ProductCard.css';

interface ProductProps {
    id: number;
    name: string;
    price: string;
    category: string;
    image: string;
}

const ProductCard: React.FC<ProductProps> = ({ name, price, category, image }) => {
    return (
        <div className="product-card">
            <div className="product-image-wrapper">
                <img src={image} alt={name} className="product-image" />
                <div className="product-overlay">
                    <button className="add-to-cart">Ajouter au panier</button>
                </div>
            </div>
            <div className="product-info">
                <span className="product-category">{category}</span>
                <h3 className="product-name">{name}</h3>
                <p className="product-price">{price}</p>
            </div>
        </div>
    );
};

export default ProductCard;
