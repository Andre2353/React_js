import { CardCharacters } from "../CardCharacters"
import "./style.css"

export const SectionCharacter = () => {
    return (
        <section className="section-character">
            <h2>Nossos <span>personagens</span></h2>
            <div className="cards-group">
                <CardCharacters name="ronaldinho gaucho" />
                <CardCharacters name="her" />
            </div>
        </section>
    )
}
