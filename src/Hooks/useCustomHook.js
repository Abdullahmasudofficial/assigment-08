import { useEffect, useState } from "react"


const useApps=()=>{
    const [apps,setApps]=useState([])
    const [loading,setloading]=useState(true)
    const [error,setError]=useState(null)


    useEffect(() =>{
     setloading(true )   
     fetch("/appsData.json")
     .then((data)=>data.json())
     .then((data)=> setApps(data))
     .catch(err=> setError(err))
     .finally(()=>setloading(false))
    },[])

    return{apps,loading,error}

}

export default useApps