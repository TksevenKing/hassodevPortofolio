import { Mail } from "lucide-react"
import img from '../assets/photo_moi_cv.jpg'

function Home() {
    return(
        <div className="flex flex-col-reverse 
        md:flex-row justify-center items-center
        md:my-32 my-10" id="home">
            <div  className="flex flex-col">
                {/* La taille du text est 5xl et 6xl sur ecran large sur ecran large le texte se met a gauche */}
                <h1 className="text-5xl md:text-6xl
                font-bold text-center md:text-left 
                mt-4 md:mt-0">
                    Bonjour , <br/> je suis {""}
                    <span className="text-info">OUMARKING</span>
                </h1>

                <p className="my-4 text-md text-center md:text-left">
                    Je suis un développeur fullstack <br />
                    avec 2 ans d'expérience, utilisant React <br /> et Node.js. Contactez-moi si vous avez besoin
                    de mes services.
                </p>
                <a href="oumarciss300@gmail.com" className="btn btn-info md:w-fit">
                    <Mail />
                    Contactez-moi
                </a>
            </div>

            <div className="md:ml-10">
                <img src={img} alt="ma-photo"  
                 className="w-96 h-96 md:w-100 object-cover border-8 border-info shadow-xl"
                //  puisque que le border qu'on veut n'est pas sur tailwind donc on use css native
                // style={borderRadius: }
                 />
            </div>
        </div>
    )
}

export default Home