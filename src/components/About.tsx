import Title from "./Title"
import myphoto from "../assets/photo_moi_cv.jpg"
import { CalendarSync, LetterText, Paintbrush } from "lucide-react"


const AboutSections = [
    {
        id: 1,
        title: "Développeur Frontend",
        description: "Je suis un développeur frontend avec une bonne expérience.",
        icon: <LetterText className="text-info scale-150" />,
    },
    {
        id: 2,
        title: "Développeur Backend",
        description: "Je maîtrise les bases du développement backend pour créer des APIs robustes.",
        icon: <CalendarSync className="text-info scale-150" />,
    },
    {
        id: 3,
        title: "Passionné par l'UI/UX",
        description: "Créer des interfaces utilisateur attrayantes et fonctionnelles est ma priorité.",
        icon: <Paintbrush className="text-info scale-150" />,
    },
];
function About() {
    return (
        <>
            <div className="bg-base-300 p-10 mb-10 md:mb-32 md:h-screen" id="about">
                <div className="mb-10" >
                    <Title titre="À propos" />
                </div>
                
                <div className="flex justify-center  items-center">
                    {/* Sur petit la phota disparait et sur grand ecran elle apparait */}
                    <div className="hidden md:block">
                        <img src={myphoto} alt="maphoto"
                            className="w-96 object-cover rounded-xl" />
                    </div>
                    <div className="md:ml-4 space-y-4">
                        {AboutSections.map((section) => (
                            <div key={section.id} 
                                className="flex flex-col md:flex-row items-center
                                    bg-base-100 p-5 rounded-xl md:w-96 shadow-xl">
                                <div className="mb-2 md:mb-0">
                                    {section.icon}
                                </div>
                                <div className="md:ml-4 text-center md:text-left">
                                    <h2 className="text-xl font-bold mb-1">
                                        {section.title}
                                    </h2>
                                    <p>
                                        {section.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>


        </>
    )
}

export default About