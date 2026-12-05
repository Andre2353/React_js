import { useEffect, useState } from "react"
import { CardCharacters } from "../CardCharacters"
import "./style.css"

export const SectionCharacter = () => {
    const [nome, setNome] = useState()
    const [image, setImage] = useState()

    useEffect(() => {
        fetch("https://potterapi-fedeperin.vercel.app/pt/characters")
            .then((res) => res.json())
            .then((data) => {
                if (data?.[1]) {
                    setNome(data[1].fullName)
                    setImage(data[1].image)
                }
            })
            .catch((error) => console.error("Erro ao buscar personagens:", error))
    }, [])

    return (
        <section className="section-character">
            <h2>Nossos <span>personagens</span></h2>
            <div className="cards-group">
                <CardCharacters name={nome} image={image} />
                <CardCharacters name="her" />
            </div>
        </section>
    )
}
