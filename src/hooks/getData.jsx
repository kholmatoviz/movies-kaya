import axios from 'axios'
import React, { useEffect, useState } from 'react'

const url = "https://json-api.uz/api/project/movies/movies"

function useGetData() {

    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    async function fetchData() {
        setLoading(true)
        try {
            let response = await axios.get(url)

            if (response.status !== 200) {
                throw new Error("Have a problem")
            }
            
            setData(response.data.data)
        } catch (error) {
            console.log("Have a problem");
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
      fetchData()
    }, [])
    

    return { data, error, loading }
}

export default useGetData