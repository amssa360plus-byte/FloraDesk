async function cont() {
    try{
        const response = await fetch("./data/data.json")
        if(!response.ok){
            throw new Error("error" + response.status)
        }
        const data = await response.json()
        console.log(data)
        for(let i = 0 ; i < data.plants.length ; i++){
               console.log(i)
        }
    }
    catch(error){
          console.log(error)
    }
}
cont()