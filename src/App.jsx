import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from './components/ui/toaster';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Education from './components/Education';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  console.log("App Rendering");
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Helmet>
        <title>Dhruv Singh Rajpoot | Web Developer Portfolio</title>
        <meta name="description" content="Dhruv Singh Rajpoot's professional portfolio showcasing expertise in Web Development, React.js, Node.js, and more." />
      </Helmet>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;