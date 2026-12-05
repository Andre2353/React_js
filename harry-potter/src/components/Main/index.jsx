import ilustration from "../../assets/illustracaoHarry.svg"
import logoHerry from "../../assets/logoHarryPotter.svg"
import "./style.css"
export const Main = () =>{
    return(
        <main>
            <img src={ilustration} alt="" />
            <div className="content-main">
            <img src={logoHerry} alt="" />
            <h1>Bem vindo ao <span>consumo de api</span> do harry potter</h1>
            <p> aqui você encontra informações sobre os personagens de harry</p>
            <div className="container-btn-main">
                <button className="btn-primary">veja agora</button>
                <button className="btn-secondary">saiba mais</button>
            </div>
        
            </div>
        </main>
    )
}