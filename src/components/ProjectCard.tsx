
import { Github, Globe } from 'lucide-react';

interface Project {
    title: string;
    desc: string;
    tech: string[];
    liveLink: string;
    githubLink?: string;
    cacheLink?: string;
    image: string;
}

interface ProjectCardProps {
    project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
    return (
        <div className="project-card">
            <div className="card-image">
                <div style={{ width: '100%', height: '200px', background: 'var(--gray-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {project.image ? <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ color: 'var(--gray)' }}>No Image</span>}
                </div>
            </div>
            <div className="card-tech">
                {project.tech.map((tech, index) => (
                    <span key={index}>{tech}</span>
                ))}
            </div>
            <div className="card-body">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="card-actions">
                    <a href={project.liveLink} className="btn" target="_blank">Live <Globe size={16} style={{ marginLeft: 8 }} /></a>
                    {project.githubLink && <a href={project.githubLink} className="btn btn-secondary" target="_blank">Github <Github size={16} style={{ marginLeft: 8 }} /></a>}
                </div>
            </div>

            <style>{`
                .project-card {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    border: 1px solid var(--glass-border);
                    background: var(--glass-bg); 
                    transition: transform 0.3s, box-shadow 0.3s;
                }
                .project-card:hover {
                    box-shadow: 0 10px 30px -10px var(--primary);
                    transform: translateY(-5px);
                    border-color: var(--primary);
                }
                .card-tech {
                    border-top: 1px solid var(--gray);
                    border-bottom: 1px solid var(--gray);
                    padding: 8px;
                    color: var(--gray);
                    font-size: 14px;
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                }
                .card-body {
                    padding: 16px;
                    display: flex;
                    flex-direction: column;
                    flex: 1;
                }
                .card-body h3 {
                    font-size: 24px;
                    font-weight: 500;
                    margin-bottom: 16px;
                    color: var(--text-main);
                }
                .card-body p {
                    color: var(--gray);
                    font-size: 16px;
                    margin-bottom: 16px;
                    line-height: 1.5;
                }
                .card-actions {
                    margin-top: auto;
                    display: flex;
                    gap: 16px;
                }
                .btn {
                    display: flex;
                    align-items: center;
                }
                .btn-secondary {
                    color: var(--gray);
                    border-color: var(--gray);
                }
            `}</style>
        </div>
    );
};

export default ProjectCard;
