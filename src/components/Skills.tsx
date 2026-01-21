
const Skills = () => {
    const skills = [
        { title: 'Languages', items: ['C', 'C++', 'Java', 'Python'] },
        { title: 'Web Technologies', items: ['React.js', 'HTML5', 'CSS3', 'JavaScript'] },
        { title: 'Frameworks', items: ['Django', 'FastAPI'] },
        { title: 'Databases', items: ['MySQL', 'PostgreSQL'] },
        { title: 'Tools', items: ['Git', 'Github', 'VSCode'] },
    ];

    return (
        <section id="skills" className="section">
            <div className="container">
                <div className="section-header">
                    <h2><span>#</span>skills</h2>
                    <div className="line"></div>
                </div>

                <div className="skills-content">
                    {/* Decorative shape placeholder on left */}
                    <div className="skills-decoration">
                        {/* Simple CSS shapes */}
                        <div style={{ width: 60, height: 60, border: '1px solid var(--primary)', marginLeft: 20 }}></div>
                        <div style={{ width: 30, height: 30, border: '1px solid var(--gray)', marginTop: 20 }}></div>
                    </div>

                    <div className="skills-grid">
                        {skills.map((cat) => (
                            <div key={cat.title} className="skill-category">
                                <h3 className="cat-title">{cat.title}</h3>
                                <div className="cat-items">
                                    {cat.items.join(' ')}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                .skills-content {
                    display: flex;
                    gap: 32px;
                }
                .skills-decoration {
                    display: none; /* Hide on mobile typically, or show if space permits */
                    flex-shrink: 0;
                    width: 200px;
                }
                .skills-grid {
                    flex-grow: 1;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 16px;
                    justify-content: flex-end; /* Align right as per design roughly */
                }
                .skill-category {
                    border: 1px solid var(--gray);
                    min-width: 180px;
                }
                .cat-title {
                    border-bottom: 1px solid var(--gray);
                    padding: 8px;
                    font-size: 16px;
                    font-weight: 600;
                    color: var(--text-main);
                }
                .cat-items {
                    padding: 8px;
                    color: var(--gray);
                    line-height: 1.5;
                }

                @media (min-width: 768px) {
                    .skills-decoration {
                        display: block;
                    }
                }
            `}</style>
        </section>
    );
};

export default Skills;
