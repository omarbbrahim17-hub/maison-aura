import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <div className="container hero-container">
                <div className="hero-content fade-in">
                    <span className="hero-subtitle">Collection Printemps 2026</span>
                    <h1 className="hero-title">L'Élegance du Minimalisme</h1>
                    <p className="hero-description">
                        Découvrez notre nouvelle ligne de vêtements conçue avec des matières nobles et une attention particulière aux détails.
                    </p>
                    <div className="hero-btns">
                        <a href="#shop" className="btn btn-primary">Explorer la Collection</a>
                        <a href="#about" className="btn btn-outline">Notre Histoire</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
