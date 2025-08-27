import { useEffect, useState } from "react"

export function useCatImage({ fact }) {

    const [imageUrl, setImageUrl] = useState()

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

    return { imageUrl }

}