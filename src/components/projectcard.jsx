import { Link } from "react-router-dom";

import { Tag } from '../components/tags';



export function ProjectCard({ project }) {

    return (
        <Link to={`/project/${project.id}`}>
            <h3>{project.title}</h3>
            <p>{project.shortDescription}</p>

            <div className="tags">
                {project.tags.slice(0, 3).map(tag => (
                    <Tag key={tag}>{tag}</Tag>
                ))}
                {project.tags.length > 3 && (
                    <span>+{project.tags.length - 3}</span>
                )}
            </div>
        </Link>
    );
}
