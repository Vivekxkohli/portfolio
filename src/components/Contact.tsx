import { Mail, MessageSquare } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="section">
            <div className="container contact-container">
                <div className="contact-left">
                    <div className="section-header">
                        <h2><span>#</span>contacts</h2>
                        <div className="line"></div>
                    </div>
                    <p className="contact-text">
                        I'm interested in freelance opportunities. However, if you have other request or question, don't hesitate to contact me
                    </p>
                </div>

                <div className="contact-right">
                    <div className="contact-box">
                        <h3>Message me here</h3>
                        <div className="contact-items">
                            <div className="contact-item">
                                <MessageSquare size={20} />
                                <span>+91-7888527532</span>
                            </div>
                            <a href="mailto:vkkohli77@gmail.com" className="contact-item">
                                <Mail size={20} />
                                <span>vkkohli77@gmail.com</span>
                            </a>
                            <div className="contact-item">
                                {/* Location icon or text */}
                                <span>Zirakpur, Punjab</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .contact-container {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 50px;
                }
                .contact-left {
                    max-width: 500px;
                }
                .contact-text {
                    color: var(--gray);
                    line-height: 1.6;
                }
                .contact-box {
                    border: 1px solid var(--gray);
                    padding: 16px;
                }
                .contact-box h3 {
                    margin-bottom: 16px;
                    color: var(--text-main);
                }
                .contact-items {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
                .contact-item {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: var(--gray);
                }
                .contact-item:hover {
                    color: var(--text-main);
                }

                @media (max-width: 768px) {
                    .contact-container {
                        flex-direction: column;
                        gap: 32px;
                    }
                }
            `}</style>
        </section>
    );
};

export default Contact;
