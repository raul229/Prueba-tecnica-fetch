import { useState } from "react"

export function App() {

    const [fact, setFact] = useState(' loren impusus')
    return (

        <h1>{fact}</h1>
    )
}