import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

import portfolioData from '../lib/data';
import { ProjectCard } from '../components/projectcard';



function ProjectsPage() {
    const containerRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [pageCount, setPageCount] = useState(0);

    // Calculate how many scroll "steps" (dots) are needed
    const calculatePages = () => {
        if (containerRef.current) {
            const { scrollWidth, clientWidth } = containerRef.current;
            const maxScroll = scrollWidth - clientWidth;

            // If everything fits on screen, we don't need dots
            if (maxScroll <= 0) {
                setPageCount(0);
                return;
            }

            // Find individual card width + the CSS gap (15px)
            const card = containerRef.current.querySelector('.project-card');
            const cardWidth = card ? card.offsetWidth + 15 : clientWidth;

            // Number of dots needed to cover the hidden scroll area
            const dotsNeeded = Math.max(0, Math.ceil(maxScroll / cardWidth) + 1);
            setPageCount(dotsNeeded);
        }
    };

    // Update the dots when the container is scrolled
    const handleScroll = () => {
        if (containerRef.current) {
            const { scrollLeft } = containerRef.current;
            const card = containerRef.current.querySelector('.project-card');
            const cardWidth = card ? card.offsetWidth + 15 : 1;

            const index = Math.round(scrollLeft / cardWidth);
            setActiveIndex(index);
        }
    };

    // Smoothly scroll to a specific index when a dot is clicked
    const scrollToPage = (index) => {
        if (containerRef.current) {
            const card = containerRef.current.querySelector('.project-card');
            const cardWidth = card ? card.offsetWidth + 15 : 0;

            containerRef.current.scrollTo({
                left: index * cardWidth,
                behavior: 'smooth',
            });
        }
    };

    useEffect(() => {
        // Initial calculation after the DOM has fully painted
        const timer = setTimeout(calculatePages, 100);

        window.addEventListener('resize', calculatePages);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('resize', calculatePages);
        };
    }, [portfolioData.projects]); // Recalculate if the data list changes

    return (
        <div className="projects-page">
            <header>
                <Link to="/">Home</Link>
                <Link to="/projects">Projects</Link>
            </header>

            <section className="projects-intro">
                <h1 style={{ marginTop: "50px" }}>My Projects</h1>
                <p style={{ color: "#8c8c8c" }}>
                    A selection of my recent work in machine learning, computer vision, and NLP. 
                    Scroll horizontally to explore.
                </p>
            </section>

            <div className="projects-container" ref={containerRef} onScroll={handleScroll}>
                {portfolioData.projects.map((project) => (
                    <article key={project.id} className="project-card">
                        <ProjectCard project={project} />
                    </article>
                ))}
            </div>

            {/* Only show dots if there is more than one project-view available */}
            {pageCount > 1 && (
                <div className="dots-container">
                    {[...Array(pageCount)].map((_, i) => (
                        <span
                            key={i}
                            className={`dot ${i === activeIndex ? 'active' : ''}`}
                            onClick={() => scrollToPage(i)}
                            title={`Go to project ${i + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProjectsPage;