import { Github, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-info">
                        <div className="footer-logo">
                            <span style={{ marginRight: 8 }}><img src="/vite.svg" width={16} /></span>
                            <span style={{ fontWeight: 700 }}>Vivek</span>
                            <span style={{ color: 'var(--gray)', marginLeft: 8 }}>vkkohli77@gmail.com</span>
                        </div>
                        <p className="footer-desc">
                            Full-stack developer and ML enthusiast
                        </p>
                    </div>

                    <div className="footer-socials">
                        <h3>Media</h3>
                        <div className="social-icons">
                            <a href="https://github.com/Vivekxkohli" target="_blank" rel="noreferrer"><Github size={20} /></a>
                            <a href="https://www.linkedin.com/in/vivekxkohli/" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-copyright">
                    <p>© Copyright 2026. Made by Vivek</p>
                </div>
            </div>

            <style>{`
                .footer {
                    border-top: 1px solid var(--gray);
                    padding: 32px 0;
                    margin-top: 50px;
                }
                .footer-top {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 48px;
                }
                .footer-logo {
                    display: flex;
                    align-items: center;
                    margin-bottom: 16px;
                }
                .footer-desc {
                    color: var(--text-main);
                }
                .footer-socials h3 {
                    font-size: 24px;
                    font-weight: 500;
                    margin-bottom: 12px;
                }
                .social-icons {
                    display: flex;
                    gap: 16px;
                }
                .footer-copyright {
                    text-align: center;
                    color: var(--gray);
                    font-size: 16px;
                }

                @media (max-width: 768px) {
                    .footer-top {
                        flex-direction: column;
                        gap: 32px;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
