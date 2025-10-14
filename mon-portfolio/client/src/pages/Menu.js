import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Menu.scss';

const Menu = () => {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showStats, setShowStats] = useState(true); // Toujours afficher les stats
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);

    const characters = [
        {
            id: 'devweb',
            name: 'DEV WEB',
            image: '/img/DevWeb.png',
            stats: {
                name: 'Q. SAVIGNY',
                class: 'DÉVELOPPEUR WEB',
                skills: {
                    technical: { label: 'TECHNIQUE', value: 5 },
                    frontend: { label: 'FRONTEND', value: 4 },
                    backend: { label: 'BACKEND', value: 4 },
                    optimization: { label: 'OPTIMISATION', value: 5 }
                },
                style: 'FULL-STACK',
                experience: '3+ ANS'
            },
            route: '/portfolio?filter=dev'
        },
        {
            id: 'directeur',
            name: 'DIRECTEUR ARTISTIQUE',
            image: '/img/DirecteurArtistique.png',
            stats: {
                name: 'Q. SAVIGNY',
                class: 'DIRECTEUR ARTISTIQUE',
                skills: {
                    leadership: { label: 'LEADERSHIP', value: 5 },
                    creativity: { label: 'CRÉATIVITÉ', value: 5 },
                    strategy: { label: 'STRATÉGIE', value: 5 },
                    management: { label: 'MANAGEMENT', value: 4 }
                },
                style: 'VISIONNAIRE',
                experience: '5+ ANS'
            },
            route: '/portfolio?filter=direction'
        },
        {
            id: 'motion',
            name: 'MOTION DESIGNER',
            image: '/img/MotionDesigner.png',
            stats: {
                name: 'Q. SAVIGNY',
                class: 'MOTION DESIGNER',
                skills: {
                    animation: { label: 'ANIMATION', value: 5 },
                    storytelling: { label: 'STORYTELLING', value: 4 },
                    software: { label: 'LOGICIELS', value: 5 },
                    timing: { label: 'TIMING', value: 4 }
                },
                style: 'CINÉMATIQUE',
                experience: '4+ ANS'
            },
            route: '/portfolio?filter=motion'
        },
        {
            id: 'graphiste',
            name: 'GRAPHISTE',
            image: '/img/Graphiste.png',
            stats: {
                name: 'Q. SAVIGNY',
                class: 'DESIGNER GRAPHIQUE',
                skills: {
                    branding: { label: 'BRANDING', value: 5 },
                    typography: { label: 'TYPOGRAPHIE', value: 4 },
                    layout: { label: 'MISE EN PAGE', value: 5 },
                    identity: { label: 'IDENTITÉ', value: 4 }
                },
                style: 'MODERNE',
                experience: '4+ ANS'
            },
            route: '/portfolio?filter=graphic'
        }
    ];

    // Son d'arcade (synthétique)
    const playArcadeSound = (frequency = 440, duration = 0.1) => {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    };

    // Gestion tactile
    const minSwipeDistance = 50;

    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe) {
            navigateCarousel(1); // Swipe gauche = suivant
        } else if (isRightSwipe) {
            navigateCarousel(-1); // Swipe droite = précédent
        }
    };

    // Navigation par flèches
    useEffect(() => {
        const handleKeyPress = (event) => {
            if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
                return;
            }

            switch (event.key) {
                case 'ArrowLeft':
                    navigateCarousel(-1);
                    break;
                case 'ArrowRight':
                    navigateCarousel(1);
                    break;
                case 'Enter':
                case ' ':
                    handleCharacterSelect();
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [currentIndex]);

    const navigateCarousel = (direction) => {
        playArcadeSound(600, 0.1);
        setCurrentIndex((prevIndex) => {
            const newIndex = prevIndex + direction;
            if (newIndex < 0) return characters.length - 1;
            if (newIndex >= characters.length) return 0;
            return newIndex;
        });
    };

    const handleCharacterSelect = () => {
        playArcadeSound(800, 0.2);
        navigate(characters[currentIndex].route);
    };

    const getCarouselPosition = (index) => {
        const diff = index - currentIndex;
        if (diff === 0) return 'center';
        if (diff === 1 || (diff === -(characters.length - 1))) return 'right';
        if (diff === -1 || (diff === characters.length - 1)) return 'left';
        return 'hidden';
    };

    const renderStars = (count) => {
        return Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={i < count ? 'star filled' : 'star'}>
                ★
            </span>
        ));
    };

    return (
        <div className="menu-container">
            {/* Background solide */}
            <div className="solid-background"></div>
            
            {/* Grille 3D de fond */}
            <div className="grid-overlay"></div>
            
            {/* Particules flottantes */}
            <div className="particles-container">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className={`particle particle-${i % 3}`}></div>
                ))}
            </div>
            
            {/* Halo lumineux central */}
            <div className="central-halo"></div>
            
            {/* Effet CRT */}
            <div className="crt-overlay"></div>
            
            
            {/* Conteneur principal avec carrousel et stats */}
            <div className="main-content">
                {/* Carrousel de personnages */}
                <div 
                    className="character-carousel"
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                >
                    {characters.map((character, index) => {
                        const position = getCarouselPosition(index);
                        return (
                            <div 
                                key={character.id}
                                className={`character-slot ${position}`}
                                onClick={() => setCurrentIndex(index)}
                            >
                                <img 
                                    src={character.image} 
                                    alt={character.name}
                                    className="character-image"
                                />
                                <div className="character-glow"></div>
                                {position !== 'center' && (
                                    <div className="character-name">{character.name}</div>
                                )}
                                {position === 'center' && (
                                    <div className="selected-indicator">SELECTED</div>
                                )}
                            </div>
                        );
                    })}
                    
                    {/* Flèches de navigation */}
                    <button 
                        className="carousel-arrow left"
                        onClick={() => navigateCarousel(-1)}
                    >
                        ←
                    </button>
                    <button 
                        className="carousel-arrow right"
                        onClick={() => navigateCarousel(1)}
                    >
                        →
                    </button>
                </div>
                
                {/* Panneau de compétences à droite */}
                {showStats && (
                    <div className="skills-panel">
                        <div className="skills-header">
                            <h3>PROFIL PROFESSIONNEL</h3>
                            <div className="character-class">{characters[currentIndex].stats.class}</div>
                            <div className="character-experience">{characters[currentIndex].stats.experience}</div>
                        </div>
                        
                        <div className="skills-list">
                            {Object.entries(characters[currentIndex].stats.skills).map(([key, skill]) => (
                                <div key={key} className="skill-item">
                                    <span className="skill-label">{skill.label}</span>
                                    <div className="skill-bar">
                                        <div 
                                            className="skill-fill" 
                                            style={{width: `${skill.value * 20}%`}}
                                        ></div>
                                    </div>
                                    <span className="skill-value">{skill.value}/5</span>
                                </div>
                            ))}
                        </div>
                        
                        <div className="skills-footer">
                            <div className="style-badge">{characters[currentIndex].stats.style}</div>
                            <button 
                                className="continue-btn"
                                onClick={handleCharacterSelect}
                            >
                                VOIR PORTFOLIO
                            </button>
                        </div>
                    </div>
                )}
            </div>
            
            
            
        </div>
    );
};

export default Menu;
