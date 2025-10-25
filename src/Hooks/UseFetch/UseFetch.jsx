import { useEffect, useState } from "react"
import "./UseFetch.scss"


const UseFetch = (url) => {

  const [data, setData] = useState(null)
  const [isPending, setIsPending] = useState(false)
  const [error,  setError] = useState(null)


  useEffect(() => {
    const getData = async () => {
      setIsPending(true)
      try{
        const res = await fetch(url)
        if(!res.ok)  throw new Error("serverda xatolik bor")
          const result = await res.json()
        setData(result)
        setIsPending(false)
        
      }catch (err) {
        setIsPending(false)
        setError(err)
      }
    }

    getData()

  }, [url])




  return {data, isPending, error, setData}
}

export  {UseFetch}