import logogithub from "../../assets/logoGitHub.svg"
import "./style.css"
export const Header = () => {
    return(
        <header>
            <span>Andre passos</span>
            <img src={logogithub} alt="" />
        </header>
    )
}