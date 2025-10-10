// Comm on est Typscript je suis onlige de donner un Type a mes props 
// d'ou ici j'utilise une interface pour le definir
interface TitleProps {
    titre : string
}

function Title({titre} : TitleProps) {
    return (
        <h1 className="uppercase text-center font-bold text-3xl text-info">
            {titre}
        </h1>
    )
}
export default Title