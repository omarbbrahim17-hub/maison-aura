import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <h2 className="logo">MAISON AURA</h2>
                    <p>L'art de l'essentiel, créé pour durer.</p>
                </div>
                <div className="footer-links">
                    <div className="footer-column">
                        <h4>Boutique</h4>
                        <ul>
                            <li><a href="#shop">Collection</a></li>
                            <li><a href="#shop">Nouveautés</a></li>
                            <li><a href="#shop">Accessoires</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h4>Maison</h4>
                        <ul>
                            <li><a href="#about">L'Atelier</a></li>
                            <li><a href="#about">Notre Vision</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h4>Aide</h4>
                        <ul>
                            <li><a href="#">Livraison</a></li>
                            <li><a href="#">Retours</a></li>
                            <li><a href="#">FAQ</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-newsletter">
                    <h4>Newsletter</h4>
                    <p>Recevez nos dernières créations en avant-première.</p>
                    <form className="newsletter-form">
                        <input type="email" placeholder="Votre email" />
                        <button type="submit">S'inscrire</button>
                    </form>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; 2026 Maison Aura. Tous droits réservés.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
