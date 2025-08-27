import { useEffect, useState } from "react"


export function App() {

    const CAT_ENDPOINT_RANDOM_FACT = 'https://catfact.ninja/fact'

    const [fact, setFact] = useState()

    const [imageUrl, setImageUrl] = useState()

    useEffect(() => {
        fetch(CAT_ENDPOINT_RANDOM_FACT)
            .then(res => res.json())
            .then(data => {
                const { fact } = data
                setFact(fact)
            })

    }, [])
    useEffect(() => {

        if (!fact) return
        const firstWord = fact.split(' ', 3).join(' ')

        fetch(`https://cataas.com/cat/says/${firstWord}?filter=mono&fontColor=orange&fontSize=50&json=true`)
            .then(res => res.json())
            .then(data => {
                const { url } = data
                console.log(url)
                setImageUrl(url)
            })

    }, [fact])

    return (

        <main>

            <h1>App de gatitos</h1>
            <section>

                {fact && <h2>{fact} </h2>}

                {imageUrl && <img src={imageUrl} alt={` imagen de un gatito relacionada con la siguiente frase ${fact}`} />}

            </section>
        </main>
    )
}