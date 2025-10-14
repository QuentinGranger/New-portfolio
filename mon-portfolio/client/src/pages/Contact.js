import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../config/emailjs';
import './Contact.scss';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState('');
    const [terminalText, setTerminalText] = useState('');

    // Texte d'introduction qui s'affiche comme dans un terminal
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    
    const introText = isMobile 
        ? "CONNEXION ETABLIE\n> FORMULAIRE DE CONTACT ACTIF\n> REMPLISSEZ LES CHAMPS CI-DESSOUS"
        : "INITIALISATION DU PROTOCOLE DE COMMUNICATION...\nCONNEXION ETABLIE\n> FORMULAIRE DE CONTACT ACTIF\n> PRÊT À RECEVOIR VOTRE MESSAGE\n> REMPLISSEZ LES CHAMPS CI-DESSOUS";

    useEffect(() => {
        let index = 0;
        const timer = setInterval(() => {
            if (index < introText.length) {
                setTerminalText(introText.slice(0, index + 1));
                index++;
            } else {
                clearInterval(timer);
            }
        }, 50);

        return () => clearInterval(timer);
    }, [introText]);

    // Son d'arcade
    const playArcadeSound = (frequency = 440, duration = 0.1) => {
        try {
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
        } catch (error) {
            // Silently fail if audio context is not available
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        playArcadeSound(800, 0.05);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        playArcadeSound(1000, 0.2);
        
        try {
            // Configuration EmailJS depuis le fichier de config
            const { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY } = EMAILJS_CONFIG;
            
            // Préparation des données pour EmailJS
            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                subject: formData.subject,
                message: formData.message,
                to_email: 'da.quentin.savigny@gmail.com'
            };
            
            // Envoi via EmailJS
            await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
            
            setSubmitStatus('TRANSMISSION REUSSIE');
            playArcadeSound(1200, 0.3);
            
            // Reset form après 3 secondes
            setTimeout(() => {
                setFormData({ name: '', email: '', subject: '', message: '' });
                setSubmitStatus('');
            }, 3000);
            
        } catch (error) {
            console.error('Erreur lors de l\'envoi:', error);
            setSubmitStatus('ERREUR DE TRANSMISSION');
            playArcadeSound(400, 0.5); // Son d'erreur
            
            // Reset status après 3 secondes
            setTimeout(() => {
                setSubmitStatus('');
            }, 3000);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleFocus = () => {
        playArcadeSound(600, 0.1);
    };

    return (
        <div className="contact-container">
            {/* Background solide */}
            <div className="contact-background"></div>
            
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
            
            {/* Contenu principal */}
            <div className="contact-content">
                {/* Terminal d'introduction */}
                <div className="terminal-intro">
                    <div className="terminal-header">
                        <span className="terminal-title">TERMINAL DE COMMUNICATION</span>
                        <div className="terminal-controls">
                            <span className="control-dot red"></span>
                            <span className="control-dot yellow"></span>
                            <span className="control-dot green"></span>
                        </div>
                    </div>
                    <div className="terminal-body">
                        <pre className="terminal-text">{terminalText}</pre>
                        <span className="cursor">█</span>
                    </div>
                </div>
                
                {/* Formulaire de contact */}
                <div className="contact-form-container">
                    <div className="contact-header">
                        <h1 className="contact-title">📧 FORMULAIRE DE CONTACT</h1>
                        <p className="contact-subtitle">
                            Envoyez-moi un message directement via ce formulaire sécurisé
                        </p>
                        <div className="contact-benefits">
                            <span className="benefit">✓ Réponse sous 24h</span>
                            <span className="benefit">✓ Contact direct</span>
                            <span className="benefit">✓ Sécurisé</span>
                        </div>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="contact-form">
                        <div className="form-group">
                            <label htmlFor="name">
                                👤 VOTRE NOM <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                onFocus={handleFocus}
                                required
                                placeholder="Ex: Jean Dupont"
                            />
                            <small className="field-help">Comment puis-je vous appeler ?</small>
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="email">
                                📧 VOTRE EMAIL <span className="required">*</span>
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                onFocus={handleFocus}
                                required
                                placeholder="votre.email@exemple.com"
                            />
                            <small className="field-help">Pour que je puisse vous répondre</small>
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="subject">
                                🎯 SUJET DE VOTRE MESSAGE <span className="required">*</span>
                            </label>
                            <select
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleInputChange}
                                onFocus={handleFocus}
                                required
                            >
                                <option value="">Choisissez le motif de votre contact...</option>
                                <option value="collaboration">💼 Demande de collaboration</option>
                                <option value="project">🚀 Proposition de projet</option>
                                <option value="freelance">⚡ Mission freelance</option>
                                <option value="question">❓ Demande d'informations</option>
                                <option value="other">💬 Autre sujet</option>
                            </select>
                            <small className="field-help">Cela m'aide à mieux comprendre votre demande</small>
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="message">
                                💬 VOTRE MESSAGE <span className="required">*</span>
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleInputChange}
                                onFocus={handleFocus}
                                required
                                rows="6"
                                placeholder="Décrivez votre projet, vos besoins, vos questions... Plus vous êtes précis, mieux je pourrai vous aider !"
                            ></textarea>
                            <small className="field-help">
                                {formData.message.length}/500 caractères recommandés
                            </small>
                        </div>
                        
                        <button 
                            type="submit" 
                            className="submit-btn"
                            disabled={isSubmitting}
                        >
                            <span className="btn-icon">📤</span>
                            {isSubmitting ? '⏳ ENVOI EN COURS...' : '🚀 ENVOYER MON MESSAGE'}
                        </button>
                        
                        <div className="form-footer">
                            <p className="privacy-note">
                                🔒 Vos données sont sécurisées et ne seront utilisées que pour vous répondre
                            </p>
                        </div>
                        
                        {submitStatus && (
                            <div className="submit-status">
                                {submitStatus}
                            </div>
                        )}
                    </form>
                </div>
                
                {/* Informations de contact */}
                <div className="contact-info">
                    <div className="info-panel">
                        <h3>CANAUX DIRECTS</h3>
                        <div className="contact-methods">
                            <div className="contact-method">
                                <span className="method-label">EMAIL:</span>
                                <a 
                                    href="mailto:da.quentin.savigny@gmail.com" 
                                    className="method-value method-link"
                                    onClick={() => playArcadeSound(900, 0.1)}
                                >
                                    da.quentin.savigny@gmail.com
                                </a>
                            </div>
                            <div className="contact-method">
                                <span className="method-label">LINKEDIN:</span>
                                <a 
                                    href="https://www.linkedin.com/in/savigny-quentin/" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="method-value method-link"
                                    onClick={() => playArcadeSound(900, 0.1)}
                                >
                                    linkedin.com/in/savigny-quentin
                                </a>
                            </div>
                            <div className="contact-method">
                                <span className="method-label">INSTAGRAM:</span>
                                <a 
                                    href="https://www.instagram.com/qntn.exe/" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="method-value method-link"
                                    onClick={() => playArcadeSound(900, 0.1)}
                                >
                                    @qntn.exe
                                </a>
                            </div>
                            <div className="contact-method">
                                <span className="method-label">LOCALISATION:</span>
                                <span className="method-value">FRANCE, SECTEUR PARIS</span>
                            </div>
                            <div className="contact-method">
                                <span className="method-label">STATUT:</span>
                                <span className="method-value status-online">EN LIGNE</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
