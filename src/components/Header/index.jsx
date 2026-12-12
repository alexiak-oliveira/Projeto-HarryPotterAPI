import logoGitHub from "../../assets/logoGitHub.svg"
import "./style.css"

export const Header = () => {
    return(
        <header>
            <span>AlexiaOliveira</span>
            <img src={logoGitHub} alt=""/>
        </header>
    )
}