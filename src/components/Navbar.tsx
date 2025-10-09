import { Container } from "lucide-react"

function Navbar() {
    return (
        <div className="flex justify-center md:justify-between items-center p-4">
            <a href="#"  className="flex items-center font-bold text-3xl md:text-2xl">
                <Container />
                OUMARKING<span className="text-info">DEV</span>
            </a>
                            {/* md:flex permet de cacher Accueil sur petit ecran */}
            <ul  className="hidden md:flex space-x-4">  
                <li className="btn btn-sm btn-ghost text-xl">
                    <a href="#home">
                        Accueil
                    </a>
                </li>
                <li className="btn btn-sm btn-ghost text-xl">
                    <a href="#about">
                        À propos
                    </a>
                </li>
                <li className="btn btn-sm btn-ghost text-xl">
                    <a href="#experience">
                        Mes expériences
                    </a>
                </li>
                <li className="btn btn-sm btn-ghost text-xl">
                    <a href="#project">
                        Mes projets
                    </a>
                </li>
            </ul>
        </div>
    )
}

export default Navbar