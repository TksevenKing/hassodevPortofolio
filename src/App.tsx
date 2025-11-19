
import  Home  from './components/Home'
import './App.css'
import Navbar from './components/Navbar'
import About from './components/About'
// import Experience from './components/Experience'
import Projects from './components/Project'
import Footer from './components/Footer'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

function App() {
// Ceci pour activer les animations au scroll (Ensuite je doit les configurer dans les composant concernees)
    useEffect(() => {
      AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: false,
        offset: 100
      });
    }, []);

  return (
    <div >
      {/* Ce div pour laisser de l'espace dans les cotes du navbar */}
      <div className='pt-5 pb-5 z-10  md:px-[10%] w-full fixed bg-base-200 rounded-xl '>
        <Navbar />
      </div>
      <div className='p-5 md:px-[10%] w-full'>
        <Home />
      </div>
      <div className='mt-0'>
          <About />
      </div>
      
      <div className='p-5 md:px-[15%]' >
        {/* <Experience /> */}
        <Projects/>
      </div>
      <Footer />
      
        
    </div>
  )
}

export default App
