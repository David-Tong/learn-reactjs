import { useEffect, useState } from "react"
import { searchItems, type Item } from "./searchApi"

export const useAsyncSearch = (keyword: string) => {
    const [results, setResults] = useState<Item[]>([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        // check input
        const k = keyword.trim()
        if (k === null) {
            setResults([])
            setLoading(false)
            return
        }

        // search
        let cancel = false
        setLoading(true)
        searchItems(k).then((data) => {
            if (cancel) 
                return
            setResults(data)
            setLoading(false)
        })
        
        // return function
        return () => {
            cancel = true
        }
    }, [keyword])

    return {results, loading}

}