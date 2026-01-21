import ProjectCard from './ProjectCard';


interface ProjectsProps {
    showViewAll?: boolean;
}

const Projects = ({ showViewAll: _showViewAll = true }: ProjectsProps) => {
    const projects = [
        {
            title: 'Edu2Job',
            desc: 'ML-based career guidance system.',
            tech: ['React', 'Django', 'Random Forest'],
            liveLink: 'https://edu2-job-ai.vercel.app/',
            githubLink: 'https://github.com/Vivekxkohli/Edu2Job',
            image: '/projects/edu2job.png'
        },
        {
            title: 'Algorithm Definer',
            desc: 'Python GUI to explain algorithms interactively.',
            tech: ['Python', 'Tkinter'],
            liveLink: 'https://algorithm-definer-web.streamlit.app/',
            githubLink: 'https://github.com/Vivekxkohli/Algorithm-Definer',
            image: '/projects/algo_definer.png'
        },
        {
            title: 'Disease Prediction System',
            desc: 'Web-based disease prediction platform.',
            tech: ['HTML', 'CSS', 'JS', 'Bootstrap'],
            liveLink: 'https://vivekxkohli.github.io/Disease-Prediction/',
            githubLink: 'https://github.com/Vivekxkohli/Disease-Prediction',
            image: '/projects/disease_pred.png'
        }
    ];

    return (
        <section id="projects" className="section">
            <div className="container">
                <div className="section-header">
                    <h2><span>#</span>projects</h2>
                    <div className="line"></div>
                </div>

                <div className="projects-grid">
                    {projects.map((p, i) => (
                        <ProjectCard key={i} project={p} />
                    ))}
                </div>
            </div>

            <style>{`
                .section {
                    margin-bottom: 100px;
                }
                .view-all {
                    margin-left: auto;
                    font-size: 16px;
                    color: var(--text-main);
                }
                .projects-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 16px; /* Reduced gap to match density if needed */
                }
                /* Desktop layout preference: 3 columns */
                @media (min-width: 1024px) {
                    .projects-grid {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }
            `}</style>
        </section>
    );
};

export default Projects;
