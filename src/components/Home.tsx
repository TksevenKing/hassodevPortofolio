import { Mail } from "lucide-react"
// import lottieAnimation from '../assets/lottifiles.gif'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

function Home() {
    return(
        <div className="flex flex-col-reverse 
        md:flex-row justify-center items-center
        md:my-45 my-10" id="home">
            <div  className="flex flex-col ml-40">
                {/* La taille du text est 5xl et 6xl sur ecran large sur ecran large le texte se met a gauche */}
                <h1 className="text-4xl md:text-5xl
                font-bold text-center md:text-left 
                mt-4 md:mt-0">
                    Votre transformation digitale commence ici !
                </h1>

                <p className="my-4 text-md text-center md:text-left">
                    <span className="font-bold">HasSO</span><span className="text-info font-bold">Dev</span>, votre partenaire pour des solutions intelligentes, sur mesure et innovantes.
                </p>
                <a href="hassodevcontact@gmail.com" className="btn btn-info md:w-fit">
                    <Mail />
                    Contactez-nous
                </a>
            </div>

            <div className="ml-20">
                <div className="w-150">
                    <DotLottieReact
                    src="https://lottie.host/7aa21b24-97bc-4c1e-aab6-4b1130447970/J3DRICTV1e.lottie"
                    loop
                    autoplay
                    />
                </div>

                 
            </div>
        </div>
    )
}

export default Home