import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projectsData, allWorkspaceProjects } from '../data/projects';
import Navigation from '../components/classic/ClassicNavigation';
import Footer from '../components/Footer';
import './ProjectDetail.css';

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Find the specific project based on the URL parameter
    const project = projectsData.find(p => p.id === id) || allWorkspaceProjects.find(p => p.id === id);

    // Scroll to top when page loads
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    // If project not found, return to home
    if (!project) {
        return (
            <div className="app-container">
                <Navigation />
                <div className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h2>Project Not Found</h2>
                        <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '1rem' }}>Return Home</button>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    const hasGallery = project.gallery && project.gallery.length > 0;
    const hasDownload = Boolean(project.apkLink || project.apkComingSoon || project.downloadLink);
    const liveUrl = project.liveLink || (project.isInternalRoute ? null : project.link);
    const showLiveButton = Boolean(liveUrl && liveUrl !== '#' && liveUrl !== project.github);
    const showGithubButton = Boolean(project.github);

    return (
        <div className="app-container">
            <Navigation />

            <main>
                <section className="section project-detail-section">
                    <div className="container">

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Link to="/" className="back-link">
                                <span className="back-arrow">←</span> Back to Portfolio
                            </Link>
                        </motion.div>

                        <motion.div
                            className="detail-header"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                        >
                            <div className="detail-title-row">
                                {project.logo && (
                                    <img
                                        src={project.logo}
                                        alt={`${project.title} logo`}
                                        className="detail-project-logo"
                                    />
                                )}
                                <div>
                                    <h1 className="detail-title text-gradient">{project.title}</h1>
                                    {project.tagline && (
                                        <p className="detail-tagline">{project.tagline}</p>
                                    )}
                                </div>
                            </div>
                            <div className="detail-tags">
                                {project.tags.map((tag, i) => (
                                    <span key={i} className="detail-tag">{tag}</span>
                                ))}
                            </div>
                        </motion.div>

                        <div className={`detail-content ${!hasGallery && !hasDownload ? 'single-col' : ''}`}>
                            <motion.div
                                className="detail-info"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.4 }}
                            >
                                <h3>About the Project</h3>
                                <p className="detail-text">{project.description}</p>

                                {project.highlights && project.highlights.length > 0 && (
                                    <div className="detail-highlights">
                                        <h4>Verified Capabilities</h4>
                                        <ul>
                                            {project.highlights.map((item, i) => (
                                                <li key={i}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {(showLiveButton || showGithubButton) && (
                                    <div className="detail-action-row">
                                        {showLiveButton && (
                                            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary detail-btn">
                                                {project.liveLabel || 'View Live Project'}
                                            </a>
                                        )}
                                        {showGithubButton && (
                                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary detail-btn">
                                                View on GitHub
                                            </a>
                                        )}
                                    </div>
                                )}
                            </motion.div>

                            {(hasGallery || hasDownload) && (
                                <motion.div
                                    className="detail-media-column"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.7, delay: 0.6 }}
                                >
                                    {hasGallery && (
                                        <div className="detail-gallery">
                                            <h3>Gallery & Previews</h3>
                                            <div className="gallery-grid">
                                                {project.gallery.map((imgUrl, i) => typeof imgUrl === 'object' ? (
                                                    <figure key={imgUrl.src} className="project-screenshot">
                                                        <a href={imgUrl.src} target="_blank" rel="noopener noreferrer" className="gallery-item glass-panel">
                                                            <img src={imgUrl.src} alt={imgUrl.caption} loading={i === 0 ? 'eager' : 'lazy'} />
                                                        </a>
                                                        <figcaption>{imgUrl.caption}</figcaption>
                                                    </figure>
                                                ) : (
                                                    <div key={i} className="gallery-item glass-panel">
                                                        <img src={imgUrl} alt={`${project.title} screenshot ${i + 1}`} />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {hasDownload && (
                                        <div className="detail-download" style={{ marginTop: hasGallery ? '3rem' : '0', textAlign: 'center' }}>
                                            <h3 style={{ marginBottom: '1.5rem' }}>Download Application</h3>
                                            {project.downloadLink ? (
                                                <a
                                                    href={project.downloadLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="detail-download-btn"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                                        <polyline points="7 10 12 15 17 10"></polyline>
                                                        <line x1="12" y1="15" x2="12" y2="3"></line>
                                                    </svg>
                                                    {project.downloadLabel || 'Download'}
                                                </a>
                                            ) : project.apkLink ? (
                                                <a href={project.apkLink} download className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                                        <polyline points="7 10 12 15 17 10"></polyline>
                                                        <line x1="12" y1="15" x2="12" y2="3"></line>
                                                    </svg>
                                                    Download APK
                                                </a>
                                            ) : (
                                                <div style={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    padding: '12px 24px',
                                                    borderRadius: '14px',
                                                    background: 'rgba(99, 102, 241, 0.14)',
                                                    border: '1px solid rgba(99, 102, 241, 0.35)',
                                                    color: '#a5b4fc',
                                                    fontWeight: '700',
                                                    fontSize: '15px',
                                                    letterSpacing: '0.3px'
                                                }}>
                                                    ⏳ APK Live Soon
                                                </div>
                                            )}
                                            {project.downloadNote && (
                                                <p className="detail-download-note">{project.downloadNote}</p>
                                            )}
                                            {project.version && (
                                                <p style={{ marginTop: '12px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                                                    App Version: <strong style={{ color: 'var(--primary-color, #4f46e5)' }}>v{project.version}</strong>
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </div>

                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default ProjectDetail;
