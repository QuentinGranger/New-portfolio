import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Portfolio.scss';

const Portfolio = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [selectedArena, setSelectedArena] = useState(null);
    const [imageKey, setImageKey] = useState(0); // Pour forcer la re-animation
    const [filter, setFilter] = useState('all');

    // Récupération du filtre depuis l'URL
    useEffect(() => {
        const urlParams = new URLSearchParams(location.search);
        const filterParam = urlParams.get('filter');
        if (filterParam) {
            setFilter(filterParam);
        }
    }, [location]);

    // Données des projets (arènes)
    const projects = [
        {
            id: 'alouette',
            name: 'ALOUETTE',
            image: '/img/Projet/Alouette.png',
            category: 'graphic',
            type: 'BRANDING',
            difficulty: 'EXPERT',
            description: 'Identité visuelle complète'
        },
        {
            id: 'carol',
            name: 'CAROL',
            image: '/img/Projet/Carol.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Portrait artistique'
        },
        {
            id: 'claudia',
            name: 'CLAUDIA',
            image: '/img/Projet/Claudia.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Design de personnage'
        },
        {
            id: 'crossfit-games',
            name: 'CROSSFIT GAMES 2024',
            image: '/img/Projet/CrossfitGames2024.png',
            category: 'motion',
            type: 'ANIMATION',
            difficulty: 'LEGENDARY',
            description: 'Motion design événementiel'
        },
        {
            id: 'crossfit-genas',
            name: 'CROSSFIT GENAS',
            image: '/img/Projet/CrossfitGenas.png',
            category: 'graphic',
            type: 'BRANDING',
            difficulty: 'EXPERT',
            description: 'Identité de marque sportive'
        },
        {
            id: 'crossfit-genas2',
            name: 'CROSSFIT GENAS V2',
            image: '/img/Projet/CrossfitGenas2.png',
            category: 'graphic',
            type: 'DESIGN',
            difficulty: 'EXPERT',
            description: 'Évolution graphique'
        },
        {
            id: 'crossfit-open',
            name: 'CROSSFIT OPEN 2024',
            image: '/img/Projet/CrossfitOpen2024.png',
            category: 'motion',
            type: 'ANIMATION',
            difficulty: 'LEGENDARY',
            description: 'Campagne vidéo'
        },
        {
            id: 'danielle',
            name: 'DANIELLE',
            image: '/img/Projet/Danielle.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Illustration digitale'
        },
        {
            id: 'eliott',
            name: 'ELIOTT',
            image: '/img/Projet/Eliott.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Character design'
        },
        {
            id: 'ironman',
            name: 'IRON MAN',
            image: '/img/Projet/IronMan.png',
            category: 'motion',
            type: 'VFX',
            difficulty: 'LEGENDARY',
            description: 'Effets visuels avancés'
        },
        {
            id: 'jules',
            name: 'JULES',
            image: '/img/Projet/Jules.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Portrait stylisé'
        },
        {
            id: 'julie',
            name: 'JULIE',
            image: '/img/Projet/Julie.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Illustration personnage'
        },
        {
            id: 'lucas',
            name: 'LUCAS',
            image: '/img/Projet/Lucas.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Design de personnage'
        },
        {
            id: 'lucas2',
            name: 'LUCAS V2',
            image: '/img/Projet/Lucas2.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Évolution du design'
        },
        {
            id: 'lucas3',
            name: 'LUCAS V3',
            image: '/img/Projet/Lucas3.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'EXPERT',
            description: 'Version finale'
        },
        {
            id: 'margaux',
            name: 'MARGAUX',
            image: '/img/Projet/Margaux.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Portrait artistique'
        },
        {
            id: 'margaux2',
            name: 'MARGAUX V2',
            image: '/img/Projet/Margaux2.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'EXPERT',
            description: 'Illustration avancée'
        },
        {
            id: 'moto',
            name: 'MOTO',
            image: '/img/Projet/Moto.png',
            category: 'graphic',
            type: 'DESIGN',
            difficulty: 'EXPERT',
            description: 'Design véhicule'
        },
        {
            id: 'rebecca',
            name: 'REBECCA',
            image: '/img/Projet/Rebecca.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Character design'
        },
        {
            id: 'sivispac',
            name: 'SI VIS PACEM',
            image: '/img/Projet/SiVisPacem.png',
            category: 'dev',
            type: 'WEB APP',
            difficulty: 'LEGENDARY',
            description: 'Application web complète'
        },
        {
            id: 'vanne',
            name: 'VANNE',
            image: '/img/Projet/Vanne.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Illustration digitale'
        },
        {
            id: 'victor',
            name: 'VICTOR',
            image: '/img/Projet/Victor.png',
            category: 'graphic',
            type: 'PORTRAIT',
            difficulty: 'ADVANCED',
            description: 'Portrait stylisé'
        }
    ];

    // Tous les projets sont affichés
    const filteredProjects = projects;

    // Son d'arcade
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

    const handleArenaHover = () => {
        playArcadeSound(700, 0.1);
    };

    // Gestion des événements tactiles pour mobile
    const handleTouchStart = (e) => {
        // Ajouter une classe pour l'effet tactile
        if (e.currentTarget && e.currentTarget.classList) {
            e.currentTarget.classList.add('touching');
        }
    };

    const handleTouchEnd = (e) => {
        // Retirer la classe après un délai
        setTimeout(() => {
            if (e.currentTarget && e.currentTarget.classList) {
                e.currentTarget.classList.remove('touching');
            }
        }, 150);
    };

    const handleArenaSelect = (project) => {
        // Si c'est la même image, on force quand même l'animation
        if (selectedArena?.id === project.id) {
            setImageKey(prev => prev + 1); // Force la re-animation
        }
        setSelectedArena(project);
        setImageKey(prev => prev + 1); // Nouvelle animation à chaque changement
        playArcadeSound(800, 0.2);
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'ADVANCED': return '#00ffff';
            case 'LEGENDARY': return '#ff0080';
            default: return '#888';
        }
    };

    return (
        <div className="portfolio-container">
            {/* Background solide */}
            <div className="arena-background"></div>
            
            {/* Grille 3D de fond */}
            <div className="grid-overlay"></div>
            
            {/* Particules flottantes */}
            <div className="particles-container">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className={`particle particle-${i % 3}`}></div>
                ))}
            </div>
            
            {/* Halo lumineux central */}
            <div className="central-halo"></div>
            
            
            {/* Affichage de l'image sélectionnée ou message d'invitation */}
            {selectedArena ? (
                <div className="selected-image-display" key={`image-${imageKey}`}>
                    <img 
                        src={selectedArena.image} 
                        alt={selectedArena.name}
                        key={`img-${selectedArena.id}-${imageKey}`}
                    />
                </div>
            ) : (
                <div className="invitation-message">
                    <div className="invitation-content">
                        <div className="invitation-icon">🎮</div>
                        <h2 className="invitation-title">SELECT YOUR PROJECT</h2>
                        <p className="invitation-subtitle">Cliquez sur un projet ci-dessous pour l'afficher</p>
                        <div className="invitation-arrow">↓</div>
                    </div>
                </div>
            )}
            
            {/* Grille des arènes */}
            <div className="arena-grid">
                {filteredProjects.map((project) => (
                    <div 
                        key={project.id}
                        className={`arena-slot ${selectedArena?.id === project.id ? 'selected' : ''}`}
                        onMouseEnter={handleArenaHover}
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                        onClick={() => handleArenaSelect(project)}
                    >
                        <div className="arena-image-container">
                            <img 
                                src={project.image} 
                                alt={project.name}
                                className="arena-image"
                            />
                            <div className="arena-overlay">
                                <div className="arena-info">
                                    <h3 className="arena-name">{project.name}</h3>
                                    <p className="arena-type">{project.type}</p>
                                    <span 
                                        className="arena-difficulty"
                                        style={{ color: getDifficultyColor(project.difficulty) }}
                                    >
                                        {project.difficulty}
                                    </span>
                                </div>
                            </div>
                        </div>
                        {selectedArena?.id === project.id && (
                            <div className="selected-indicator">SELECTED</div>
                        )}
                    </div>
                ))}
            </div>
            
        </div>
    );
};

export default Portfolio;
