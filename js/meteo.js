    async function metro(inputevo){
        try{
            const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${inputevo}&count=1&language=fr&format=json`)
            if(!response.ok){
                throw new Error("error"+response.status)
            }
            const datameteo = await response.json()
            console.log(datameteo)
        }
        catch(error){
            console.error(error)
        }
    }

    metro("agadir")