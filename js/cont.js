// import {render } from "./js/data-index.js";
async function cont() {
    try{
        const response = await fetch("./data/data.json")
        if(!response.ok){
            throw new Error("error" + response.status)
        }
        const data = await response.json()
        console.log(data)
        let qu = 0
        for(let i = 0 ; i < data.plants.length ; i++){
               qu += 1
        } 
        console.log(qu)
        const quntite = document.querySelector("#Quantité")
        quntite.innerHTML = `<p class="font-bold text-center italic" id="Quantité">Quantité globale ${qu}</p>`

       let category = []
        for(let i = 0 ; i < data.plants.length ; i++){
            let category2 = data.plants[i].category
            for( let j = 0 ; j < category2.length ; j++){
                if(!category.includes(category2)){
                    category.push(category2)
                }
            }
        }
        let totocategory = 0
        for(let i = 0 ; i < category.length ; i++){
            totocategory += 1 
        }
        const total = document.querySelector("#total")
        total.innerHTML =   `<p class="font-bold text-center italic" id="total">total de références : ${totocategory}</p>`

        let money = 0
        for(let i = 0 ; i < data.plants.length ; i ++){
            let argent = data.plants[i].price 
            money += argent
        }
        const moneyp = document.querySelector("#money")
        moneyp.innerHTML = `<p class="font-bold text-center relative italic" id="money"> totale de l'inventaire: ${money * totocategory }DH</p>` 

        const selectcatogry =document.querySelector("#selectcatogry")
        for(let i = 0 ;i < category.length ; i++){
             selectcatogry.innerHTML += `<option value="${category[i]}">${category[i]}</option>`
         
        }           
        console.log(category)

    }
    catch(error){
          console.log(error)
    }
}
cont()