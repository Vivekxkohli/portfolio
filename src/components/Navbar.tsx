import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [theme, setTheme] = useState('dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const navLinks = [
        { name: 'home', href: '#home' },
        { name: 'projects', href: '#projects' },
        { name: 'about-me', href: '#about' },
        { name: 'contacts', href: '#contact' },
    ];

    return (
        <nav className="navbar glass">
            <div className="container nav-container">
                <div className="logo">
                    <img src="/logo.svg" alt="Vivek" style={{ width: 24, marginRight: 8 }} />
                    <span>Vivek</span>
                </div>

                {/* Desktop Menu */}
                <div className="nav-links desktop">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="nav-link">
                            <span style={{ color: 'var(--primary)' }}>#</span>{link.name}
                        </a>
                    ))}
                    <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>

                {/* Mobile Toggle */}
                <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="mobile-menu">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="mobile-link"
                        >
                            <span style={{ color: 'var(--primary)' }}>#</span>{link.name}
                        </a>
                    ))}
                    <button onClick={toggleTheme} className="mobile-theme-toggle">
                        {theme === 'dark' ? <span>Light Mode <Sun size={20} /></span> : <span>Dark Mode <Moon size={20} /></span>}
                    </button>
                </div>
            )}

            <style>{`
                .navbar {
                    padding: 20px 0;
                    position: sticky;
                    top: 0;
                    z-index: 100;
                    background: transparent; /* Handled by glass class */
                }
                .nav-container {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    /* Wrap in a glass panel only if we want floating, but Sticky header usually is the glass itself.
                       Let's apply glass to the navbar root in props */
                }
                .logo {
                    font-weight: 700;
                    font-size: 16px;
                    display: flex;
                    align-items: center;
                }
                .nav-links.desktop {
                    display: flex;
                    gap: 32px;
                    align-items: center;
                }
                .nav-link {
                    font-size: 16px;
                    color: var(--gray);
                    transition: color 0.3s;
                }
                .nav-link:hover {
                    color: var(--text-main);
                }
                .nav-link.active {
                    color: var(--text-main);
                    font-weight: 500;
                }
                .theme-toggle {
                    background: transparent;
                    border: none;
                    color: var(--gray);
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    transition: color 0.3s;
                }
                .theme-toggle:hover {
                    color: var(--text-main);
                }
                .mobile-toggle {
                    display: none;
                    cursor: pointer;
                }

                /* Mobile Styles */
                @media (max-width: 768px) {
                    .nav-links.desktop {
                        display: none;
                    }
                    .mobile-toggle {
                        display: block;
                    }
                    .mobile-menu {
                        position: fixed;
                        top: 60px;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        background: var(--bg-color);
                        display: flex; /* Flex to stack items */
                        flex-direction: column;
                        padding: 32px;
                        gap: 32px;
                        transition: background-color 0.3s;
                    }
                    .mobile-link {
                        font-size: 32px;
                        color: var(--text-main);
                    }
                    .mobile-theme-toggle {
                        margin-top: auto;
                        display: flex;
                        gap: 16px;
                        font-size: 32px;
                        justify-content: center;
                        align-items: center;
                        background: transparent;
                        border: none;
                        color: var(--gray);
                        width: 100%;
                    }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
