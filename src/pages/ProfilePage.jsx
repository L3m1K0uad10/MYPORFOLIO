import React from 'react';
import { Link } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin, faInstagram } from '@fortawesome/free-brands-svg-icons';

import portfolioData from '../lib/data';

import { Tag } from '../components/tags';

import ProfileImage from '../assets/profile-photo.jpeg';



function ProfilePage() {
    const profile = portfolioData.profile;

    return (
        <div className='profile-page'>
            <header>
                <a href="/">Home</a>
                <a href="/projects">Projects</a>
            </header>
            
            <div className='profile-content'>
                <img src={ProfileImage} alt={profile.name} />

                <div className='profile-info'>
                    <h1 style = {{color: "#8c8c8c"}}>Hi, I'm <span style = {{color: "white"}}>{profile.name}</span></h1>
                    <h3>{profile.title}</h3>
                    <p style = {{color: "#8c8c8c"}}>{profile.about}</p>
                    <div>
                        {profile.expertise.map(skill => (
                            <Tag key={skill}>{skill}</Tag>
                        ))}
                    </div>
                </div>
            </div>

            <div className='profile-links'>
                <Link to="/projects" className="btn-project">
                    View Projects
                    <FontAwesomeIcon icon={faArrowRight} />
                </Link>

                <div className = "socials-icons">
                    <a href={profile.socials.github}><FontAwesomeIcon icon={faGithub} size="2x"/></a>
                    <a href={profile.socials.linkedin}><FontAwesomeIcon icon={faLinkedin} size="2x"/></a>
                    <a href={profile.socials.instagram}><FontAwesomeIcon icon={faInstagram} size="2x"/></a>
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;