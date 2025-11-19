
import Title from "./Title"

import { CodeXml, WandSparkles, Smartphone } from "lucide-react"


const ServiceSections = [
    {
        id: 1,
        title: "Dev. WEB/MOBILE ",
        description: "Grâce à notre expertise, nous adaptons le développement de votre projet web, site vitrine, site sur mesure et  e-commerce en fonction de vos spécificités.",
        icon: <CodeXml className="text-info scale-150 md:scale-350" />,
    },
    {
        id: 2,
        title: "Design Graphique",
        description: "Avec une passion et un esprit d’innovation, nous créons des graphiques attractifs qui reflètent parfaitement l’image de votre entreprise.",
        icon: <WandSparkles className="text-info scale-150 md:scale-250" />,
    },
    {
        id: 3,
        title: "Intégration IA",
        description: "Optimisez vos services avec l’intelligence artificielle. Nous intégrons des chatbots intelligents, systèmes RAG et solutions d’automatisation pour rendre vos applications plus performantes, réactives et innovante.",
        icon: <Smartphone className="text-info scale-150 md:scale-250" />,
    },
];
function About() {


    
    return (
        <>
            <div className="bg-base-200 p-10 mb-0  md:h-screen" id="about">
                <div className="mb-10" >
                    <Title titre="Nos Services" />
                </div>
                
                <div className="flex justify-center items-center">
                    {/* Sur petit la phota disparait et sur grand ecran elle apparait */}

                    <div className="md:ml-4 space-x-4 flex flex-col md:flex-row
                                    ">
                        {
                            ServiceSections.map((service) => (
                            <div key={service.id} 
                            // Les 3 lignes qui suivent pour activer au scroll sur cette component
                                data-aos="flip-right"
                                // data-aos-delay={index * 200}
                                // data-aos-duration="600"
                                className="flex flex-col  items-center 
                                    bg-base-100 p-5 rounded-xl md:w-96 shadow-xl h-96
                                    transition-all duration-300 ease-in-out
                                    hover:scale-105 hover:shadow-2xl hover:-translate-y-2">
                                <div className="mb-2  h-20 mt-10">
                                    {service.icon}
                                </div>
                                <div className="md:ml-4 text-center md:text-left mt-10">
                                    <h2 className="text-xl font-bold mb-1">
                                        {service.title}
                                    </h2>
                                    <p>
                                        {service.description}
                                    </p>
                                </div>
                            </div>
                            ))
                        }
                    </div>
                </div>

            </div>


        </>
    )
}

export default About