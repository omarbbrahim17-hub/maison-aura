import './Features.css';

const Features = () => {
    const features = [
        { title: 'Matières Nobles', desc: 'Soie, lin et coton biologique sourcés avec soin.' },
        { title: 'Design Intemporel', desc: 'Des coupes pensées pour durer au-delà des tendances.' },
        { title: 'Confection Éthique', desc: 'Produit dans le respect de l\'humain et de l\'environnement.' }
    ];

    return (
        <section className="features-section container">
            <div className="features-grid">
                {features.map((f, i) => (
                    <div key={i} className="feature-item fade-in" style={{ animationDelay: `${i * 0.2}s` }}>
                        <h3>{f.title}</h3>
                        <p>{f.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Features;
