import React from 'react';

const Home = () => {
  return (
    <main>
      <section className="hero section">
        <h1>Welcome to My Portfolio</h1>
        <div className='about-image-container'>
          <div className='img-border'>
            <img
            src="/sheh.jpg"
            alt="Sheryl Punzalan"
            className='about-image'
            />
          </div>
        </div>
        <p>I'm a Software Developer passionate about creating amazing web experiences.</p>
        <a href="/about" className="btn">Learn More</a>
      </section>
    </main>
  );
};

export default Home;