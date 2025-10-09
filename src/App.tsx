
import  Home  from './components/Home'
import './App.css'
import Navbar from './components/Navbar'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Project'
import Footer from './components/Footer'

function App() {


  return (
    <div >
      {/* Ce div pour laisser de l'espace dans les cotes du navbar */}
      <div className='p-5 md:px-[15%] fixed bg-base-300 rounded-xl md:ml-20'>
        <Navbar />
      </div>
      <div className='p-5 md:px-[15%]'>
        <Home />
      </div>
      <About />
      <div className='p-5 md:px-[15%]' >
        <Experience />
        <Projects/>
      </div>
      <Footer />
      
        
    </div>
  )
}

export default App
