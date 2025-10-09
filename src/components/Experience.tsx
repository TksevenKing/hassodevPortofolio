import Title from "./Title"
import html from '../assets/techno/html.png'
import css from '../assets/techno/css.png'
import js from '../assets/techno/js.png'
import reactLogo from '../assets/techno/react.png'
import nodeJs from '../assets/techno/node-js.png'
import nextJs from '../assets/techno/next-js.webp'
import tailwind from '../assets/techno/tailwind.png'
import typescript from '../assets/techno/typescript.svg'
import prisma from '../assets/techno/prisma.webp'


const expTechno = [
    {
        id: 1,
        logo: html,
        title: "HTML"
    },
        {
        id: 2,
        logo: css,
        title: "CSS"
    },
        {
        id: 3,
        logo: js,
        title: "JS"
    },
        {
        id: 4,
        logo: reactLogo,
        title: "React"
    },
        {
        id: 5,
        logo: nodeJs,
        title: "NodeJS"
    },
        {
        id: 6,
        logo: tailwind,
        title: "tailwind"
    },
        {
        id: 7,
        logo: typescript,
        title: "Typescript"
    },
        {
        id: 8,
        logo: nextJs,
        title: "NextJs"
    },
        {
        id: 9,
        logo: prisma,
        title: "Prisma"
    }
]


const experiences = [
    {
        id: 1,
        role: "Fullstack Developer",
        company: "RUBESA UNIVERSE",
        period: "juin 2025 - sep 2025" ,
        description: [
            "Developpement de site portofolio",
            "Developpement de solution IA (RAG)"
        ],
        image:html
    },
        {
        id: 2,
        role: "Fullstack Developer",
        company: "CATNOSKA",
        period: "juin 2023 - juin 2025",
        description: [
            "Co-Founder de la platforme CATNOSKA",
            "Referencement SEO"
        ],
        image:html
    },
        {
        id: 3,
        role: "Fullstack developer",
        company: "BEST MOVING TRANS",
        period: "juillet 2024 - sep 2024",
        description: [
            "Conception et developpement d'une platfforme multivending",
            "Referencement SEO"
        ],
        image:html
    }
]

function Experience() {
    return (
        < div id="experience">
        <div className="mb-10" >
            <Title titre="Expériences"/>
        </div>
        <div className="flex flex-col-reverse md:flex-row justify-center items-center">
            <div className="flex flex-wrap gap-1 md:w-1/3 mt-4 md:mt-0">
                {expTechno.map((techno) => (
                    <div key={techno.id} className="flex justify-center items-center flex-col">
                        <div className="w-20 h-20 p-2 rounded-full border-2 border-info">
                            <img src={techno.logo} alt={techno.title} 
                            className="object-cover rounded-full h-full w-full"/>
                        </div>

                        <span className="mt-2 text-sm">{techno.title}</span>
                    </div>
                ))}

            </div>
            <div className="flex flex-col md:ml-4 space-y-4">

                {experiences.map((exp) => (
                    <div key={exp.id} className="flex flex-col bg-base-200 p-5">
                        <div className="flex items-center">
                            <img src={exp.image} alt={exp.company}
                                className="object-cover h-10 w-10" />
                            <div className="ml-4">
                                <h1 className="text-xl text-info font-bold">
                                    {exp.role} , {exp.company}
                                </h1>
                                <span className="text-sm"> {exp.period}</span>
                            </div>
                        </div>
                        <ul className="list-disc ml-16 mt-2">
                            {
                                exp.description.map((desc, index) => (
                                    <li key={index}>
                                        {desc}
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                ))}
            </div>

        </div>
        </div>
    )
}

export default Experience