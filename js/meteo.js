async function metro(inputevo){
    try{
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${inputevo}&count=1&language=fr&format=json`)
        if(!response.ok){
            throw new Error("error"+response.status)
        }
        const datameteo = await response.json()
        console.log(datameteo)
        const C = document.querySelector("#C")
        const city = document.querySelector("#city")
        C.innerHTML = `<h3 class="font-bolder text-2xl" id="C">C ${datameteo.results[0].elevation}</h3>`
        city.innerHTML =`<h3 class="font-bolder relative top-10 right-8"id="city">${datameteo.results[0].name}</h3>`
    }
    catch(error){
        console.error(error)
    }
}

metro("agadir")


