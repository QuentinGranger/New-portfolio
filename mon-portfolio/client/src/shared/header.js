import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './header.scss';

const Header = () => {
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Fonction pour rediriger vers la page d'accueil
    const navigateHome = () => {
        navigate('/');
        setIsMenuOpen(false); // Fermer le menu lors de la navigation
    };

    // Effets sonores arcade
    const playArcadeSound = (frequency, duration = 0.1, type = 'square') => {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
            oscillator.type = type;
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + duration);
        } catch (error) {
            console.log('Audio context not available');
        }
    };

    // Fonction pour toggle le menu burger
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        
        // Son d'ouverture/fermeture du menu
        if (!isMenuOpen) {
            playArcadeSound(800, 0.2); // Menu open
        } else {
            playArcadeSound(400, 0.15); // Menu close
        }
    };

    // Fonction pour fermer le menu
    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    // Fermer le menu lors de la navigation
    const handleNavigation = (path) => {
        playArcadeSound(600, 0.1); // Son de sélection
        navigate(path);
        setIsMenuOpen(false);
    };

    // Fonction pour le hover des liens
    const handleLinkHover = () => {
        playArcadeSound(700, 0.05); // Son de survol
    };

    // Navigation par clavier
    useEffect(() => {
        const handleKeyPress = (event) => {
            // Vérifier que l'utilisateur n'est pas en train de taper dans un input
            if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
                return;
            }

            const key = event.key.toLowerCase();
            
            switch (key) {
                case 's':
                    handleNavigation('/');
                    break;
                case 'c':
                case ' ': // Barre d'espace
                    handleNavigation('/menu');
                    break;
                case 'g':
                    handleNavigation('/portfolio');
                    break;
                case 'a':
                    handleNavigation('/about');
                    break;
                case 't':
                    handleNavigation('/contact');
                    break;
                case 'escape': // Fermer le menu avec Escape
                    setIsMenuOpen(false);
                    break;
                default:
                    break;
            }
        };

        // Ajouter l'écouteur d'événement
        window.addEventListener('keydown', handleKeyPress);

        // Nettoyer l'écouteur lors du démontage du composant
        return () => {
            window.removeEventListener('keydown', handleKeyPress);
        };
    }, [navigate]);

    return (
        <>
            <header className="header">
                <div className="header-brand" onClick={navigateHome}>
                    <img
                        src="/img/quentinSynthWave.png"
                        alt="Logo"
                        className="header-logo"
                    />
                </div>

                {/* Burger Menu Button */}
                <button 
                    className={`menu-toggle ${isMenuOpen ? 'menu-open' : ''}`}
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    <div className="burger-line"></div>
                    <div className="burger-line"></div>
                    <div className="burger-line"></div>
                </button>

                <nav className={`header-nav ${isMenuOpen ? 'menu-open' : ''}`}>
                    <ul>
                        <li>
                            <Link 
                                to="/" 
                                className="btn-start" 
                                data-key="S"
                                onClick={() => handleNavigation('/')}
                                onMouseEnter={handleLinkHover}
                            >
                                <span>START</span>
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/menu" 
                                className="btn-character" 
                                data-key="C"
                                onClick={() => handleNavigation('/menu')}
                                onMouseEnter={handleLinkHover}
                            >
                                <span>CHARACTER SELECT</span>
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/portfolio" 
                                className="btn-gallery" 
                                data-key="G"
                                onClick={() => handleNavigation('/portfolio')}
                                onMouseEnter={handleLinkHover}
                            >
                                <span>GALLERY</span>
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/about" 
                                className="btn-arenas" 
                                data-key="A"
                                onClick={() => handleNavigation('/about')}
                                onMouseEnter={handleLinkHover}
                            >
                                <span>ARENAS</span>
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/contact" 
                                className="btn-continue" 
                                data-key="T"
                                onClick={() => handleNavigation('/contact')}
                                onMouseEnter={handleLinkHover}
                            >
                                <span>CONTINUE?</span>
                            </Link>
                        </li>
                    </ul>
                </nav>
            </header>

            {/* Overlay pour fermer le menu */}
            <div 
                className={`menu-overlay ${isMenuOpen ? 'menu-open' : ''}`}
                onClick={closeMenu}
            ></div>
        </>
    );
};

export default Header;
