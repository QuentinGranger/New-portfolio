import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.scss';

const Home = () => {
    const navigate = useNavigate();
    const [showPressStart, setShowPressStart] = useState(true);
    const [credits, setCredits] = useState(0);
    const [konamiSequence, setKonamiSequence] = useState([]);
    const [isMobile, setIsMobile] = useState(false);
    
    // Détection mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        
        return () => window.removeEventListener('resize', checkMobile);
    }, []);
    
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

    useEffect(() => {
        // Écouter les touches pour le code Konami et navigation
        const handleKeyDown = (event) => {
            // Navigation avec Espace ou Entrée
            if ((event.code === 'Space' || event.code === 'Enter') && showPressStart) {
                event.preventDefault();
                handlePressStart();
                return;
            }
            
            // Code Konami
            const newSequence = [...konamiSequence, event.code].slice(-10);
            setKonamiSequence(newSequence);
            
            if (JSON.stringify(newSequence) === JSON.stringify(konamiCode)) {
                triggerEasterEgg();
                setKonamiSequence([]);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [konamiSequence]);

    const triggerEasterEgg = () => {
        // Easter egg : effet spécial
        const logo = document.querySelector('.home-logo');
        if (logo) {
            logo.classList.add('easter-egg-active');
            setTimeout(() => {
                logo.classList.remove('easter-egg-active');
            }, 3000);
        }
    };

    const handlePressStart = () => {
        setCredits(1);
        
        // Animation de transition
        const homeContainer = document.querySelector('.home-container');
        homeContainer.classList.add('transition-out');
        
        setTimeout(() => {
            navigate('/menu');
        }, 1000);
    };


    return (
        <div className="home-container">
            {/* Background vidéo MP4 compatible mobile */}
            <video 
                className="background-video"
                autoPlay 
                loop 
                muted 
                playsInline
                onLoadStart={() => console.log('Vidéo: Début du chargement')}
                onCanPlay={() => console.log('Vidéo: Prête à jouer')}
                onError={(e) => {
                    console.error('Erreur vidéo:', e);
                    // Fallback vers gradient en cas d'erreur
                    e.target.style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.style.cssText = `
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background: linear-gradient(45deg, #1a0033 0%, #330066 50%, #1a0033 100%);
                        z-index: -2;
                    `;
                    e.target.parentNode.appendChild(fallback);
                }}
            >
                <source src="/img/synthwave-background.mp4" type="video/mp4" />
                {/* Fallback WebM pour navigateurs qui le préfèrent */}
                <source src="/img/synthwave-background.webm" type="video/webm" />
            </video>
            
            {/* Overlay pour assombrir légèrement la vidéo */}
            <div className="video-overlay"></div>
            
            {/* Effet CRT et particules */}
            <div className="crt-overlay"></div>
            <div className="particles-container">
                {[...Array(20)].map((_, i) => (
                    <div key={i} className={`particle particle-${i}`}></div>
                ))}
            </div>
            
            {/* Halo central */}
            <div className="central-glow"></div>
            
            {/* Logo principal */}
            <div className="home-logo">
                <img 
                    src="/img/quentinSynthWave.png" 
                    alt="Quentin Savigny - Art Director Edition" 
                    className="logo-image"
                />
                <div className="logo-subtitle">ART DIRECTOR EDITION</div>
            </div>
            
            {/* Insert Coin */}
            <div className="insert-coin">
                <span className="blinking-text">INSERT COIN</span>
            </div>
            
            {/* Press Start */}
            {showPressStart && (
                <div className="press-start" onClick={handlePressStart}>
                    <span className="press-start-text">PRESS START</span>
                    <span className="press-start-hint">OR PRESS SPACEBAR</span>
                </div>
            )}
            
            {/* Footer arcade */}
            <div className="arcade-footer">
                <div className="copyright">
                    2025 QUENTIN SAVIGNY. ALL RIGHTS RESERVED.
                </div>
                <div className="credits">
                    CREDITS {credits.toString().padStart(2, '0')}
                </div>
            </div>
            
            
            {/* Loading overlay pour transition */}
            <div className="loading-overlay">
                <div className="loading-text">
                    <div>LOADING...</div>
                    <div>PLAYER 1 READY.</div>
                </div>
            </div>
        </div>
    );
};

export default Home;
