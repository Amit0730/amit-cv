import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './ClassicNavigation.css';

const ClassicNavigation = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className={`navigation ${scrolled ? 'scrolled glass-panel' : ''} ${menuOpen ? 'menu-open' : ''}`}>
            <div className="container nav-container">
                {isHome ? (
                    <a href="#home" className="nav-logo text-gradient" onClick={closeMenu}>Amit Kumar Singh</a>
                ) : (
                    <Link to="/" className="nav-logo text-gradient" onClick={closeMenu}>Amit Kumar Singh</Link>
                )}
                <div className="nav-right">
                    <div className="nav-links">
                        {isHome ? (
                            <>
                                <a href="#about">About</a>
                                <a href="#projects">Projects</a>
                            </>
                        ) : (
                            <>
                                <Link to="/">Home</Link>
                                <Link to="/more">All Projects</Link>
                            </>
                        )}
                        <a href="#contact">Contact</a>
                        {/* Clean link to new website matching original nav style with cyan accent, zero red tone */}
                        <Link to="/new" className="nav-link-new-website" title="Open New AI Multi-Agent Website">
                            New Website
                        </Link>
                    </div>
                    <button
                        type="button"
                        className="mobile-menu-toggle"
                        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen(prev => !prev)}
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div className="mobile-nav-drawer">
                    {isHome ? (
                        <>
                            <a href="#about" onClick={closeMenu}>About</a>
                            <a href="#projects" onClick={closeMenu}>Projects</a>
                        </>
                    ) : (
                        <>
                            <Link to="/" onClick={closeMenu}>Home</Link>
                            <Link to="/more" onClick={closeMenu}>All Projects</Link>
                        </>
                    )}
                    <a href="#contact" onClick={closeMenu}>Contact</a>
                    <Link to="/cv" onClick={closeMenu}>CV</Link>
                    <Link to="/new" className="nav-link-new-website" onClick={closeMenu}>New Website</Link>
                </div>
            )}
        </nav>
    );
};

export default ClassicNavigation;
