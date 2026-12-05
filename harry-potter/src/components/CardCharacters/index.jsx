import illustration from "../../assets/illustracaoHarry.svg"
import "./style.css"

export const CardCharacters = ({ name = "Harry Potter", image = illustration }) => {
    return (
        <div className="card">
            <img src={image} alt={name} />
            <h3>{name}</h3>
        </div>
    )
}
