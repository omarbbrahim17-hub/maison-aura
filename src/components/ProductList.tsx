import ProductCard from './ProductCard';
import './ProductList.css';

const products = [
    { id: 1, name: 'Chemise en Soie', price: '180€', category: 'Hauts', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c717658?q=80&w=800&auto=format&fit=crop' },
    { id: 2, name: 'Pantalon en Lin', price: '140€', category: 'Bas', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop' },
    { id: 3, name: 'Veste d\'Atelier', price: '260€', category: 'Outerwear', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop' },
    { id: 4, name: 'Robe Minimaliste', price: '220€', category: 'Robes', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop' },
    { id: 5, name: 'Pull Cachemire', price: '320€', category: 'Maille', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop' },
    { id: 6, name: 'Accessoire Cuir', price: '95€', category: 'Accessoires', image: 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?q=80&w=800&auto=format&fit=crop' },
];

const ProductList = () => {
    return (
        <section id="shop" className="product-list-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Nouveautés</h2>
                    <p className="section-subtitle">Découvrez nos pièces emblématiques</p>
                </div>
                <div className="product-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductList;
