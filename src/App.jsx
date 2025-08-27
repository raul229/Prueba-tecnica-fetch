import { useCatImage } from "./hooks/useCatImage"
import { useCatFact } from "./hooks/useCatFact"


export function App() {

    const { fact, refreshFact } = useCatFact()

    const { imageUrl } = useCatImage({ fact })





    const handleClick = () => {

        refreshFact()
    }

    return (

        <main>

            <h1>App de gatitos</h1>
            <button onClick={handleClick} >Get new fact</button>

            <section>

                {fact && <h2>{fact} </h2>}

                {imageUrl && <img src={imageUrl} alt={` imagen de un gatito relacionada con la siguiente frase ${fact}`} />}

            </section>
        </main>
    )
}