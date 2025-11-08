import React from 'react';

import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
     <Header/>
    <Hero />
    <About/>
    <Skills/>
    <Portfolio/>
    <Footer/>



    </div>
  );
}

export default App;
