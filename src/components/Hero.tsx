const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-container animate-fade-in">
                <div className="hero-content">
                    <h1>
                        Vivek is a <span style={{ color: 'var(--primary)' }}>Full-stack developer</span> and <span style={{ color: 'var(--primary)' }}>ML enthusiast</span>
                    </h1>
                    <p className="hero-desc">
                        Computer Science graduate with hands-on experience in full-stack development and machine learning.
                    </p>
                    <a href="#contact" className="btn">
                        Contact me {'=>'}
                    </a>
                </div>

                <div className="hero-image">
                    {/* Geometric Decoration */}
                    <svg className="hero-decoration" width="400" height="500" viewBox="0 0 100 100" style={{ transform: 'translate(-20px, -20px) scale(1.2)' }}>
                        {/* Example logo/pattern - simplistic purple lines */}
                        <defs>
                            <pattern id="dot-pattern" width="10" height="10" patternUnits="userSpaceOnUse">
                                <circle cx="2" cy="2" r="1" fill="var(--gray)" style={{ opacity: 0.5 }} />
                            </pattern>
                        </defs>
                        <path d="M10 10 H 40 V 40 H 10 Z" fill="none" stroke="var(--primary)" strokeWidth="0.5" />
                        <path d="M30 30 H 60 V 60 H 30 Z" fill="none" stroke="var(--primary)" strokeWidth="0.5" />

                        {/* Dot Elements on the right side */}
                        <rect x="70" y="50" width="20" height="20" fill="url(#dot-pattern)" />
                    </svg>

                    <div className="hero-img-container"></div>
                    {/* Status badge */}
                    <div className="status-badge">
                        <div className="square"></div>
                        <span>Currently working on <strong>Portfolio</strong></span>
                    </div>
                </div>
            </div>

            <style>{`
                .hero-section {
                    margin-top: 60px;
                    margin-bottom: 100px;
                }
                .hero-container {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }
                .hero-content {
                    max-width: 500px;
                    z-index: 2; /* Ensure text is above if overlaps */
                }
                h1 {
                    font-size: 32px;
                    font-weight: 600;
                    margin-bottom: 32px;
                    line-height: 1.2;
                }
                .hero-desc {
                    color: var(--gray);
                    margin-bottom: 24px;
                    line-height: 1.5;
                }
                
                .hero-image {
                    position: relative;
                    width: 400px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }

                .hero-decoration {
                    position: absolute;
                    top: 0;
                    left: 0;
                    z-index: 0;
                    pointer-events: none;
                    width: 100%;
                    height: 100%;
                }
                
                .hero-img-container {
                    width: 400px;
                    height: 500px;
                    background-image: var(--hero-img);
                    background-size: cover;
                    background-position: center;
                    /* No border radius in reference, but let's keep it subtle or remove? Reference has hooded guy masked. 
                       The uploaded image is a cutout? "uploaded_image_1...png" looked like a cutout or dark bg. 
                       If it's a full square image, standard box. Reference has transparent bg figure? 
                       Assuming standard box since I have a png. */
                    z-index: 1;
                    /* Remove shadow to match clean flat look of reference or keep it subtle? reference is flat. */
                }
                
                .status-badge {
                    margin-top: 0; /* Aligned relative to image or flow? Reference: Bottom right overlay or just below? Reference: Just below image, aligned right or center? 
                                    Actually in reference it looks like it overlaps or is just below. */
                    border: 1px solid var(--gray);
                    padding: 8px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: var(--gray);
                    background: var(--bg-color); /* To hide decoration lines behind */
                    z-index: 2;
                }
                .status-badge .square {
                    width: 16px;
                    height: 16px;
                    background: var(--primary);
                }
                .status-badge strong {
                    color: var(--text-main);
                    font-weight: 400; /* Regular weight in reference */
                }
            `}</style>
        </section>
    );
};

export default Hero;
