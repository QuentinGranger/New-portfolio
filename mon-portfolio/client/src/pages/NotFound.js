import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './NotFound.scss';

const NotFound = () => {
    const navigate = useNavigate();
    const [countdown, setCountdown] = useState(10);
    const [isCountdownActive, setIsCountdownActive] = useState(false);
    const [glitchText, setGlitchText] = useState('404 — PLAYER NOT FOUND');

    // Effet sonore arcade
    const playArcadeSound = (frequency = 440, duration = 0.2, type = 'square') => {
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

    // Son d'insertion de pièce
    const playCoinSound = () => {
        playArcadeSound(800, 0.1);
        setTimeout(() => playArcadeSound(1000, 0.1), 100);
    };

    // Son de countdown
    const playCountdownSound = () => {
        playArcadeSound(600, 0.15);
    };

    // Effet glitch sur le texte
    useEffect(() => {
        const glitchTexts = [
            '404 — PLAYER NOT FOUND',
            '4Ø4 — PL∆YER NØT FØUND',
            '404 — PLAYER NOT F0UND',
            '4□4 — PLAYER NOT FOUND',
            '404 — PL4YER NOT FOUND'
        ];

        const glitchInterval = setInterval(() => {
            if (Math.random() < 0.1) { // 10% de chance de glitch
                const randomText = glitchTexts[Math.floor(Math.random() * glitchTexts.length)];
                setGlitchText(randomText);
                setTimeout(() => setGlitchText('404 — PLAYER NOT FOUND'), 100);
            }
        }, 500);

        return () => clearInterval(glitchInterval);
    }, []);

    // Countdown automatique
    useEffect(() => {
        if (isCountdownActive && countdown > 0) {
            const timer = setTimeout(() => {
                setCountdown(countdown - 1);
                playCountdownSound();
            }, 1000);
            return () => clearTimeout(timer);
        } else if (isCountdownActive && countdown === 0) {
            navigate('/');
        }
    }, [countdown, isCountdownActive, navigate]);

    // Démarrer le countdown après 3 secondes
    useEffect(() => {
        const startTimer = setTimeout(() => {
            setIsCountdownActive(true);
            playCoinSound();
        }, 3000);

        return () => clearTimeout(startTimer);
    }, []);

    // Navigation par clavier
    useEffect(() => {
        const handleKeyPress = (event) => {
            if (event.code === 'Space' || event.key === 'Enter') {
                playCoinSound();
                navigate('/');
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [navigate]);

    const handleStartClick = () => {
        playCoinSound();
        navigate('/');
    };

    return (
        <div className="notfound-container">
            {/* Background effects */}
            <div className="error-background"></div>
            <div className="glitch-overlay"></div>
            <div className="scanlines"></div>
            <div className="noise"></div>
            
            {/* Particules d'erreur */}
            <div className="error-particles">
                {[...Array(15)].map((_, i) => (
                    <div key={i} className={`error-particle error-particle-${i % 3}`}></div>
                ))}
            </div>

            {/* Contenu principal */}
            <div className="error-content">
                {/* Titre principal avec glitch */}
                <div className="error-title-container">
                    <h1 className="error-title glitch-text" data-text={glitchText}>
                        {glitchText}
                    </h1>
                </div>

                {/* Avatar KO */}
                <div className="ko-avatar">
                    <div className="avatar-silhouette">
                        <div className="ko-effects">
                            <div className="smoke-effect"></div>
                            <div className="ko-text">K.O.</div>
                        </div>
                    </div>
                </div>

                {/* Message d'erreur */}
                <div className="error-message">
                    <p className="error-description">
                        You tried to challenge a missing opponent.
                    </p>
                    <p className="error-instruction">
                        Press START to return to the Main Menu.
                    </p>
                </div>

                {/* Bouton START */}
                <button className="start-button" onClick={handleStartClick}>
                    <span className="button-icon">🕹️</span>
                    <span className="button-text">PRESS START</span>
                </button>

                {/* Countdown */}
                {isCountdownActive && (
                    <div className="continue-countdown">
                        <div className="countdown-text">
                            CONTINUE?
                        </div>
                        <div className="countdown-timer">
                            {countdown}
                        </div>
                        <div className="countdown-bar">
                            <div 
                                className="countdown-fill"
                                style={{ width: `${(countdown / 10) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                )}
            </div>

            {/* Effet CRT */}
            <div className="crt-effect"></div>
        </div>
    );
};

export default NotFound;
