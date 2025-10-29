import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.scss';

const Home = () => {
    const navigate = useNavigate();
    const [showPressStart, setShowPressStart] = useState(true);
    const [credits, setCredits] = useState(0);
    const [visitorCount, setVisitorCount] = useState(0);
    const [funMessage, setFunMessage] = useState('');
    const [videoRef, setVideoRef] = useState(null);
    const [showMobileHint, setShowMobileHint] = useState(false);
    const [konamiSequence, setKonamiSequence] = useState([]);
    const [isMobile, setIsMobile] = useState(false);
    const [videoLoaded, setVideoLoaded] = useState(false);
    
    // Détection mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        
        // Afficher l'indicateur mobile après 2 secondes
        if (window.innerWidth <= 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
            setTimeout(() => setShowMobileHint(true), 2000);
        }
        
        return () => window.removeEventListener('resize', checkMobile);
    }, []);
    
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    
    // Messages amusants pour le compteur
    const funMessages = [
        "LOADING CREATIVITY...",
        "PIXELS ASSEMBLED",
        "COFFEE CONSUMED",
        "BUGS FIXED",
        "DREAMS CODED",
        "MAGIC HAPPENING",
        "PORTFOLIO VIEWS",
        "AWESOME MOMENTS",
        "DIGITAL SOULS",
        "CREATIVE SPARKS",
        "DESIGN ITERATIONS",
        "LATE NIGHT SESSIONS"
    ];
    
    // Génération d'empreinte numérique unique
    const generateFingerprint = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        ctx.textBaseline = 'top';
        ctx.font = '14px Arial';
        ctx.fillText('Fingerprint test', 2, 2);
        
        const fingerprint = [
            navigator.userAgent,
            navigator.language,
            window.screen.width + 'x' + window.screen.height,
            window.screen.colorDepth,
            new Date().getTimezoneOffset(),
            navigator.platform,
            navigator.cookieEnabled,
            canvas.toDataURL(),
            navigator.hardwareConcurrency || 'unknown',
            navigator.deviceMemory || 'unknown'
        ].join('|');
        
        // Hash simple pour créer un ID unique
        let hash = 0;
        for (let i = 0; i < fingerprint.length; i++) {
            const char = fingerprint.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return Math.abs(hash).toString(36);
    };

    // Initialisation du compteur d'utilisateurs uniques
    useEffect(() => {
        const userFingerprint = generateFingerprint();
        console.log('🔍 Empreinte utilisateur:', userFingerprint);
        
        // Récupérer la liste des visiteurs uniques
        const visitorsData = JSON.parse(localStorage.getItem('portfolio-unique-visitors') || '{}');
        const { visitors = [], count = 0 } = visitorsData;
        
        let newCount = count;
        let isNewVisitor = false;
        
        // Vérifier si c'est un nouvel utilisateur
        if (!visitors.includes(userFingerprint)) {
            visitors.push(userFingerprint);
            newCount = visitors.length;
            isNewVisitor = true;
            
            // Sauvegarder les données mises à jour
            localStorage.setItem('portfolio-unique-visitors', JSON.stringify({
                visitors: visitors,
                count: newCount,
                lastVisit: new Date().toISOString()
            }));
            
            console.log('🎉 Nouvel utilisateur unique ! Total:', newCount);
        } else {
            console.log('👋 Utilisateur de retour ! Total:', newCount);
        }
        
        // Debug: Afficher les statistiques
        console.log('📊 Statistiques visiteurs:', {
            totalUnique: newCount,
            isNewVisitor: isNewVisitor,
            fingerprint: userFingerprint,
            totalFingerprints: visitors.length
        });
        
        // Animation du compteur
        let currentCount = 0;
        const targetCount = newCount;
        const randomMessage = isNewVisitor 
            ? "UNIQUE VISITORS"
            : "UNIQUE VISITORS";
        
        const countInterval = setInterval(() => {
            currentCount += Math.ceil((targetCount - currentCount) / 10);
            setVisitorCount(currentCount);
            
            if (currentCount >= targetCount) {
                setVisitorCount(targetCount);
                setFunMessage(randomMessage);
                clearInterval(countInterval);
            }
        }, 100);
        
        return () => clearInterval(countInterval);
    }, []);

    // Fonction pour démarrer la vidéo sur mobile après interaction
    const startVideoOnInteraction = () => {
        if (videoRef && isMobile) {
            videoRef.play().then(() => {
                console.log('🎬 Vidéo démarrée après interaction utilisateur');
            }).catch((error) => {
                console.log('⚠️ Impossible de démarrer la vidéo:', error);
            });
        }
    };

    // Écouter les interactions pour démarrer la vidéo sur mobile
    useEffect(() => {
        if (isMobile) {
            const handleFirstInteraction = () => {
                startVideoOnInteraction();
                setShowMobileHint(false); // Masquer l'indicateur
                // Supprimer les listeners après la première interaction
                document.removeEventListener('touchstart', handleFirstInteraction);
                document.removeEventListener('click', handleFirstInteraction);
            };

            document.addEventListener('touchstart', handleFirstInteraction);
            document.addEventListener('click', handleFirstInteraction);

            return () => {
                document.removeEventListener('touchstart', handleFirstInteraction);
                document.removeEventListener('click', handleFirstInteraction);
            };
        }
    }, [isMobile, videoRef]);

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
            {/* VIDÉO SYNTHWAVE AVEC GESTION MOBILE */}
            <video 
                ref={setVideoRef}
                autoPlay 
                loop 
                muted 
                playsInline
                preload="metadata"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    objectFit: 'cover',
                    zIndex: -1,
                    opacity: 1
                }}
                onLoadStart={() => {
                    const format = isMobile ? 'Synthwave-Background.mp4 (Mobile - 12MB)' : 'synthwave-background.webm prioritaire (Desktop - 18MB)';
                    console.log(`🎬 Vidéo: Début du chargement - ${format}`);
                }}
                onCanPlay={() => {
                    console.log('🎬 Vidéo: Prête à jouer');
                }}
                onLoadedData={() => {
                    console.log('🎬 Vidéo: Données chargées');
                }}
                onPlay={() => {
                    console.log('🎬 Vidéo: Lecture démarrée');
                }}
                onError={(e) => {
                    console.error('❌ Erreur vidéo:', e);
                    console.error('❌ Erreur détaillée:', e.target.error);
                    console.error('❌ Source actuelle:', e.target.currentSrc);
                    if (isMobile) {
                        console.log('📱 Vidéo bloquée sur mobile - sera démarrée au premier touch');
                    }
                }}
                onLoadedMetadata={(e) => {
                    console.log('🎬 Métadonnées chargées');
                    // Forcer la visibilité de la vidéo
                    e.target.style.display = 'block';
                    e.target.style.visibility = 'visible';
                    e.target.style.zIndex = '-1';
                    console.log('🎬 Vidéo forcée visible');
                }}
            >
                {/* WebM pour desktop avec fallback, MP4 optimisé pour mobile */}
                {!isMobile ? (
                    <>
                        <source src="/img/synthwave-background.webm" type="video/webm" />
                        <source src="/img/Synthwave-Background.mp4" type="video/mp4" />
                    </>
                ) : (
                    <source src="/img/Synthwave-Background.mp4" type="video/mp4" />
                )}
            </video>
            
            {/* Overlay sombre pour améliorer le contraste texte/vidéo */}
            <div className="video-overlay"></div>
            
            {/* Indicateur mobile pour démarrer la vidéo */}
            {isMobile && showMobileHint && (
                <div className="mobile-video-hint">
                    <span>Touchez l'écran pour démarrer la vidéo</span>
                </div>
            )}
            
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
            
            {/* Boutons d'action */}
            <div className="action-buttons">
                {/* Bouton téléchargement CV */}
                <a 
                    href="/CV-Quentin.pdf" 
                    download="CV-Quentin-Savigny.pdf"
                    className="action-button cv-button"
                >
                    <span className="button-text">DOWNLOAD CV</span>
                    <span className="button-hint">CURRICULUM VITAE</span>
                </a>
                
                {/* Bouton Start */}
                {showPressStart && (
                    <div className="action-button start-button" onClick={handlePressStart}>
                        <span className="button-text">PRESS START</span>
                        <span className="button-hint">ENTER PORTFOLIO</span>
                    </div>
                )}
            </div>
            
            {/* Footer arcade */}
            <div className="arcade-footer">
                <div className="copyright">
                    2025 QUENTIN SAVIGNY. ALL RIGHTS RESERVED.
                </div>
                <div className="credits">
                    <div className="credits-counter">
                        {visitorCount.toString().padStart(4, '0')}
                    </div>
                    <div className="credits-label">
                        {funMessage || 'LOADING...'}
                    </div>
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
