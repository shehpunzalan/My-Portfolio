import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'Project 1: Team Project',
      description: 'A React app that predicts product reorders based on inventory and sales data.',
      image: 'https://via.placeholder.com/300', // Replace with actual image URL
      link: 'https://github.com/shehpunzalan/Team-Project.git',
    },
    {
      title: 'Project 2: Task Flow',
      description: 'A full-stack e-commerce platform built with MERN stack.',
      image: 'https://via.placeholder.com/300',
      link: 'https://github.com/shehpunzalan/Task-Flow.git',
    },
    // Add more projects
  ];

  return (
    <main>
      <section className="section">
        <h2>My Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <img src={project.image} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer">View on GitHub</a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Projects;