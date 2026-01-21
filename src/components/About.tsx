const About = () => {
    return (
        <section id="about" className="section">
            <div className="container about-container">
                {/* Dots Decoration Top Left */}
                <div className="about-decoration">
                    <svg width="60" height="60" viewBox="0 0 60 60">
                        <defs>
                            <pattern id="dots-about" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                                <circle cx="2" cy="2" r="2" fill="var(--gray)" />
                            </pattern>
                        </defs>
                        <rect width="60" height="60" fill="url(#dots-about)" />
                    </svg>
                </div>

                <div className="about-content">
                    <div className="section-header-inline">
                        <h2><span>#</span>about-me</h2>
                        <div className="line"></div>
                    </div>

                    <div className="about-text">
                        <p>Hello, I'm Vivek Kumar!</p>
                        <br />
                        <p>
                            Computer Science graduate with hands-on experience in full-stack development and machine learning. Skilled in Python, Django, FastAPI, React, and SQL.
                        </p>
                        <br />
                        <p>
                            I have practical experience building and deploying ML-based web applications. Strong problem-solving skills with internship experience in real-world AI projects.
                        </p>

                        <a href="#" className="btn mt-4">Read more {'->'}</a>
                    </div>
                </div>

                <div className="about-image">
                    <div className="about-img-container"></div>
                    <div className="about-img-line"></div>
                </div>
            </div>

            <style>{`
                .about-container {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    position: relative;
                }
                .about-decoration {
                    position: absolute;
                    top: -40px;
                    left: 0; 
                }
                .about-content {
                    max-width: 500px;
                }
                .section-header-inline {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 32px;
                }
                .section-header-inline h2 {
                    font-size: 32px;
                    font-weight: 500;
                }
                .section-header-inline h2 span {
                    color: var(--primary);
                }
                .section-header-inline .line {
                    height: 1px;
                    background: var(--primary);
                    width: 200px; 
                }

                .about-text {
                    color: var(--gray);
                    line-height: 1.6;
                }
                .about-image {
                    position: relative;
                }
                .about-img-container {
                     width: 350px;
                     height: 350px;
                     background-image: var(--about-img);
                     background-size: cover;
                     background-position: center;
                     z-index: 1;
                     position: relative;
                }
                .about-img-line {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 1px;
                    background: var(--primary);
                    width: 100%;
                    z-index: 2;
                }
                /* Decorative dots or lines omitted for brevity but can be added */

                @media (max-width: 768px) {
                    .about-container {
                        flex-direction: column;
                    }
                }
            `}</style>
        </section>
    );
};

export default About;
