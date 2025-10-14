import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './About.scss';

const About = () => {
    const [selectedTab, setSelectedTab] = useState('skills');
    const [animationKey, setAnimationKey] = useState(0);

    // Calcul automatique de l'âge
    const calculateAge = () => {
        const birthDate = new Date('1996-08-18');
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        
        return age;
    };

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
            console.log('Audio context not available');
        }
    };

    const handleTabChange = (tab) => {
        setSelectedTab(tab);
        setAnimationKey(prev => prev + 1);
        playArcadeSound(800, 0.15);
    };

    const skills = {
        creation: [
            { name: 'Direction Artistique', level: 95 },
            { name: 'Motion Design', level: 90 },
            { name: 'Identité Visuelle', level: 92 },
            { name: 'Univers Narratifs', level: 88 }
        ],
        web: [
            { name: 'UI/UX Design', level: 85 },
            { name: 'React/Next.js', level: 80 },
            { name: 'HTML/CSS/JS', level: 88 },
            { name: 'Figma/Adobe XD', level: 92 }
        ],
        tools: [
            { name: 'Photoshop', level: 95 },
            { name: 'After Effects', level: 90 },
            { name: 'Illustrator', level: 92 },
            { name: 'Cinema 4D', level: 75 }
        ],
        soft: [
            { name: 'Créativité', level: 98 },
            { name: 'Leadership', level: 85 },
            { name: 'Adaptation', level: 90 },
            { name: 'Sens du Détail', level: 95 }
        ]
    };

    const experiences = [
        {
            period: '2023–2025',
            company: 'Digital Campus',
            role: 'DA & Motion Designer',
            description: 'Conception de projets audiovisuels, branding interactif, design narratif et prototypage 3D.'
        },
        {
            period: '2023',
            company: 'CrossFit Genas',
            role: 'Graphiste & Vidéaste',
            description: 'Création d\'identité visuelle sportive, vidéos promotionnelles et affiches événementielles.'
        },
        {
            period: '2022',
            company: 'Clayens NP',
            role: 'Graphiste / CM Manager',
            description: 'Création de visuels corporate, gestion des réseaux, amélioration de la cohérence de marque.'
        },
        {
            period: '2021',
            company: 'O\'Clock',
            role: 'Dev Web & Mobile',
            description: 'Apprentissage du développement front et de la conception d\'interfaces fonctionnelles.'
        }
    ];

    const projects = [
        {
            name: 'Tuatha HealthTech',
            type: 'Direction artistique & UI futuriste',
            tech: 'Web3 + Santé connectée'
        },
        {
            name: 'BitBot Pro',
            type: 'Design de dashboard crypto IA',
            tech: 'Branding "cybertech"'
        },
        {
            name: 'MAGNET System',
            type: 'Gamification du management',
            tech: 'Système XP/levels'
        }
    ];

    return (
        <div className="about-container">
            {/* Background effects */}
            <div className="fighter-background"></div>
            <div className="grid-overlay"></div>
            <div className="scanlines"></div>
            
            {/* Particules flottantes */}
            <div className="particles-container">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className={`particle particle-${i % 4}`}></div>
                ))}
            </div>

            {/* Header avec titre */}
            <div className="fighter-header">
                <h1 className="fighter-title">QUENTIN SAVIGNY</h1>
                <div className="fighter-class">DIRECTEUR ARTISTIQUE • MOTION DESIGNER</div>
            </div>

            {/* Contenu principal */}
            <div className="fighter-content">
                {/* Section portrait et infos de base */}
                <div className="fighter-profile-section">
                    {/* Portrait stylisé */}
                    <div className="fighter-portrait">
                        <div className="portrait-frame">
                            <img 
                                src="/img/PhotoCafé.png" 
                                alt="Quentin Savigny" 
                                className="portrait-image"
                            />
                            <div className="portrait-effects"></div>
                        </div>
                        <div className="fighter-motto">
                            🕹️ "Forge the vision. Animate the impact."
                        </div>
                    </div>

                    {/* Informations de base */}
                    <div className="fighter-basic-info">
                        <div className="basic-description">
                            <p>
                                Je suis Directeur Artistique et Motion Designer passionné par la culture visuelle, 
                                les jeux vidéo rétro et les univers narratifs immersifs.
                            </p>
                            <p>
                                Formé au Digital Campus, j'allie vision artistique et maîtrise technique (Web, Motion, UX/UI).
                            </p>
                            <p>
                                Mon objectif : créer des expériences visuelles qui marquent, où design et storytelling se rencontrent.
                            </p>
                        </div>
                        
                        <div className="basic-stats">
                            <div className="stat-item">
                                <span className="stat-label">Âge</span>
                                <span className="stat-value">{calculateAge()} ans</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">Localisation</span>
                                <span className="stat-value">Paris, France</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">Langues</span>
                                <span className="stat-value">🇫🇷 Français • 🇬🇧 Anglais • 🇪🇸 Espagnol</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">Passions</span>
                                <span className="stat-value">🎮 Jeux rétro • 💪 CrossFit • 🧠 Cyberpunk</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs navigation */}
                <div className="fighter-tabs">
                    <button 
                        className={`tab-button ${selectedTab === 'skills' ? 'active' : ''}`}
                        onClick={() => handleTabChange('skills')}
                    >
                        COMPÉTENCES
                    </button>
                    <button 
                        className={`tab-button ${selectedTab === 'experience' ? 'active' : ''}`}
                        onClick={() => handleTabChange('experience')}
                    >
                        EXPÉRIENCE
                    </button>
                    <button 
                        className={`tab-button ${selectedTab === 'projects' ? 'active' : ''}`}
                        onClick={() => handleTabChange('projects')}
                    >
                        PROJETS
                    </button>
                    <button 
                        className={`tab-button ${selectedTab === 'contact' ? 'active' : ''}`}
                        onClick={() => handleTabChange('contact')}
                    >
                        CONTACT
                    </button>
                </div>

                {/* Contenu des tabs */}
                <div className="fighter-info" key={animationKey}>

                    {selectedTab === 'skills' && (
                        <div className="skills-content">
                            <div className="skills-category">
                                <h4>🎨 Création & Design</h4>
                                {skills.creation.map((skill, index) => (
                                    <div key={index} className="skill-bar">
                                        <span className="skill-name">{skill.name}</span>
                                        <div className="skill-progress">
                                            <div 
                                                className="skill-fill" 
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                        <span className="skill-level">{skill.level}%</span>
                                    </div>
                                ))}
                            </div>

                            <div className="skills-category">
                                <h4>💻 Web & Digital</h4>
                                {skills.web.map((skill, index) => (
                                    <div key={index} className="skill-bar">
                                        <span className="skill-name">{skill.name}</span>
                                        <div className="skill-progress">
                                            <div 
                                                className="skill-fill" 
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                        <span className="skill-level">{skill.level}%</span>
                                    </div>
                                ))}
                            </div>

                            <div className="skills-category">
                                <h4>⚡ Outils principaux</h4>
                                {skills.tools.map((skill, index) => (
                                    <div key={index} className="skill-bar">
                                        <span className="skill-name">{skill.name}</span>
                                        <div className="skill-progress">
                                            <div 
                                                className="skill-fill" 
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                        <span className="skill-level">{skill.level}%</span>
                                    </div>
                                ))}
                            </div>

                            <div className="skills-category">
                                <h4>💬 Soft Skills</h4>
                                {skills.soft.map((skill, index) => (
                                    <div key={index} className="skill-bar">
                                        <span className="skill-name">{skill.name}</span>
                                        <div className="skill-progress">
                                            <div 
                                                className="skill-fill" 
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                        <span className="skill-level">{skill.level}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {selectedTab === 'experience' && (
                        <div className="experience-content">
                            <h3>🚀 Expériences</h3>
                            {experiences.map((exp, index) => (
                                <div key={index} className="experience-item">
                                    <div className="exp-header">
                                        <span className="exp-period">{exp.period}</span>
                                        <span className="exp-company">{exp.company}</span>
                                    </div>
                                    <div className="exp-role">{exp.role}</div>
                                    <div className="exp-description">{exp.description}</div>
                                </div>
                            ))}
                            
                            <div className="education-section">
                                <h3>🎓 Parcours Scolaire</h3>
                                <div className="education-item">
                                    <span className="edu-period">2023–2026</span>
                                    <span className="edu-school">Digital Campus — Master Direction Artistique</span>
                                </div>
                                <div className="education-item">
                                    <span className="edu-period">2021–2022</span>
                                    <span className="edu-school">O'Clock — Titre RNCP Développeur Web & Mobile</span>
                                </div>
                                <div className="education-item">
                                    <span className="edu-period">2020–2021</span>
                                    <span className="edu-school">BPJEPS Tous Publics — Animation et coordination</span>
                                </div>
                                <div className="education-item">
                                    <span className="edu-period">2016–2020</span>
                                    <span className="edu-school">École de Maistrance (Marine Nationale)</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {selectedTab === 'projects' && (
                        <div className="projects-content">
                            <h3>💥 Projets marquants</h3>
                            {projects.map((project, index) => (
                                <div key={index} className="project-item">
                                    <div className="project-name">{project.name}</div>
                                    <div className="project-type">{project.type}</div>
                                    <div className="project-tech">{project.tech}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    {selectedTab === 'contact' && (
                        <div className="contact-content">
                            <h3>📱 Contact & Réseaux</h3>
                            <div className="contact-grid">
                                <div className="contact-item">
                                    <span className="contact-icon">📧</span>
                                    <div className="contact-info">
                                        <span className="contact-label">Email</span>
                                        <a href="mailto:da.quentin.savigny@gmail.com" className="contact-value">
                                            da.quentin.savigny@gmail.com
                                        </a>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <span className="contact-icon">🌐</span>
                                    <div className="contact-info">
                                        <span className="contact-label">Portfolio</span>
                                        <span className="contact-value">quentin-savigny.com</span>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <span className="contact-icon">📸</span>
                                    <div className="contact-info">
                                        <span className="contact-label">Instagram</span>
                                        <a href="https://www.instagram.com/qntn.exe/" target="_blank" rel="noopener noreferrer" className="contact-value">
                                            @qntn.exe
                                        </a>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <span className="contact-icon">💼</span>
                                    <div className="contact-info">
                                        <span className="contact-label">LinkedIn</span>
                                        <a href="https://www.linkedin.com/in/savigny-quentin/" target="_blank" rel="noopener noreferrer" className="contact-value">
                                            linkedin.com/in/savigny-quentin
                                        </a>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <span className="contact-icon">📞</span>
                                    <div className="contact-info">
                                        <span className="contact-label">Téléphone</span>
                                        <a href="tel:+33671638306" className="contact-value">
                                            06 71 63 83 06
                                        </a>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <span className="contact-icon">📍</span>
                                    <div className="contact-info">
                                        <span className="contact-label">Localisation</span>
                                        <span className="contact-value">Paris, France</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="availability-section">
                                <h4>🚀 Disponibilité</h4>
                                <div className="availability-status">
                                    <span className="status-indicator online"></span>
                                    <span className="status-text">Disponible pour nouveaux projets</span>
                                </div>
                                <p className="availability-description">
                                    Ouvert aux collaborations créatives, missions freelance et projets innovants. 
                                    N'hésitez pas à me contacter pour discuter de vos besoins !
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
};

export default About;
