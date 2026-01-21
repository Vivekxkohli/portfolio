import { Github, Linkedin } from 'lucide-react';
// Note: Lucide doesn't have Dribbble and some specific ones may be missing or different, I'll use closest matches or text for now.
// Actually Lucide has Dribbble.

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="line"></div>
            <div className="socials">
                <a href="https://github.com/Vivekxkohli" target="_blank" rel="noreferrer">
                    <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/vivekxkohli/" target="_blank" rel="noreferrer">
                    <Linkedin size={20} />
                </a>
            </div>

            <style>{`
                .sidebar {
                    position: fixed;
                    left: 17px;
                    top: 0;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    width: 32px;
                    z-index: 99;
                }
                .sidebar .line {
                    width: 1px;
                    height: 191px;
                    background: var(--gray);
                    margin-bottom: 8px;
                }
                .sidebar .socials {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
                
                @media (max-width: 768px) {
                    .sidebar {
                        display: none;
                    }
                }
            `}</style>
        </div>
    );
};

export default Sidebar;
