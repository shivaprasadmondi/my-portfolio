import React from "react";

function Projects() {
  const projects = [
    {
      title: "TRENDS- E-Commerce Website",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
      description: "Online shopping website with product and cart features.",
      tech: "React, CSS, HTML, JavaScript",
    },
    {
      title: "School Management",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600",
      description: "A website to manage students, teachers and attendance.",
      tech: "React, CSS, HTML, JavaScript",
    },
    {
      title: "To Do Application",
      image:
        "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600",
      description: "A simple application to manage daily tasks.",
      tech: "React, HTML, CSS, JavaScript",
    },
  ];

  return (
    <div className="projects-grid">
      {projects.map((project, index) => (
        <div className="project-card" key={index}>
          <img src={project.image} alt={project.title} loading="lazy" />

          <div className="project-info">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span>{project.tech}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Projects;
