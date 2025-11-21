import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'Project 1: Inventory Reorder App',
      description: 'A React app that predicts product reorders based on inventory and sales data.',
      image: 'https://via.placeholder.com/300', // Replace with actual image URL
      link: 'https://github.com/yourusername/project1',
    },
    {
      title: 'Project 2: E-Commerce Site',
      description: 'A full-stack e-commerce platform built with MERN stack.',
      image: 'https://via.placeholder.com/300',
      link: 'https://github.com/yourusername/project2',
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