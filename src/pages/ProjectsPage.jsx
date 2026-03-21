import React from 'react'

import portfolioData from '../lib/data';

import { ProjectCard } from '../components/projectcard';



function ProjectsPage() {
    const project = portfolioData.projects;

    return (
        <div className = "projects-page">
            <header>
                <a href="/">Home</a>
                <a href="/projects">Projects</a>
            </header>

            <div>
                <h1 style = {{marginTop: "50px"}}>My Projects</h1>
                <p style = {{color: "#8c8c8c"}}>A selection of my recent work in machine learning, computer vision, and NLP. Scroll horizontally to explore.</p>
            </div>

            <div className = "projects-container">
                {portfolioData.projects.map((project, index) => (
                    <article key={project.id} className='project-card'>
                        <ProjectCard project={project} />
                    </article>
                ))}
            </div>
            <div className="dots-container">
                {Array.from({ length: pageCount }).map((_, i) => (
                    <span
                        key={i}
                        className={`dot ${i === activeIndex ? 'active' : ''}`}
                        onClick={() => scrollToPage(i)}
                    />
                ))}
            </div>
        </div>
    )
}

export default ProjectsPage;


