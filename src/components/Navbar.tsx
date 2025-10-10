import { Container } from "lucide-react"

function Navbar() {
    return (
        <div className="flex justify-center md:justify-between items-center p-4">
            <div >
                <a href="#" className="flex items-center font-bold text-3xl md:text-2xl">
                    <Container />
                    HasSO<span className="text-info">DEV</span>
                </a>
            </div>
            <div >
                {/* md:flex permet de cacher Accueil sur petit ecran */}
                <ul className="hidden md:flex space-x-4">
                    <li className="btn btn-sm btn-ghost text-xl">
                        <a href="#home">
                            Accueil
                        </a>
                    </li>
                    <li className="btn btn-sm btn-ghost text-xl">
                        <a href="#about">
                            Nos Services
                        </a>
                    </li>
                    {/* <li className="btn btn-sm btn-ghost text-xl">
                        <a href="#experience">
                            Mes expériences
                        </a>
                    </li> */}
                    <li className="btn btn-sm btn-ghost text-xl">
                        <a href="#project">
                            Nos réalisations
                        </a>
                    </li>
                    {/* Ajout du changement de theme */}
                    <li className="mt-2">
                        <label className="flex cursor-pointer gap-2">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round">
                                <circle cx="12" cy="12" r="5" />
                                <path
                                    d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
                            </svg>
                            <input type="checkbox" value="night" className="toggle theme-controller" />
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                            </svg>
                        </label>
                    </li>
                </ul>

            </div>

        </div>
    )
}

export default Navbar