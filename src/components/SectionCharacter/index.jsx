import { useState } from "react"
import { CardCharacters } from "../CardCharacters"
import "./style.css"

export const SectionCharacter = () => {

    fetch("https://potterapi-fedeperin.vercel.app/pt/characters")

    return(
        <section className="section-characters">
            <h2>Nossos <span>Personagens</span></h2>
            <div className="cards-group">
                {/* <CardCharacters nome={nome} image={image}/> */}
                <p></p>
            </div>
        </section>
    )
}