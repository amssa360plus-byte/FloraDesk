export function updateKpis(plants) {
    const totalRefs = plants.length
    const totalQty = plants.reduce((sum, p) => sum + p.quantity, 0)
    const totalValue = plants.reduce((sum, p) => sum + p.quantity * p.price, 0)

    const total = document.querySelector("#total")
    total.innerHTML = `<p class="font-bold text-center italic" id="total">total de références : ${totalRefs}</p>`

    const quntite = document.querySelector("#Quantité")
    quntite.innerHTML = `<p class="font-bold text-center italic" id="Quantité">Quantité globale ${totalQty}</p>`

    const moneyp = document.querySelector("#money")
    moneyp.innerHTML = `<p class="font-bold text-center relative italic" id="money"> totale de l'inventaire: ${totalValue.toLocaleString("fr-FR")}DH</p>`
}

async function fillCategories() {
    try {
        const response = await fetch("./data/data.json")
        if (!response.ok) {
            throw new Error("error" + response.status)
        }
        const data = await response.json()
        const categories = [...new Set(data.plants.map(p => p.category))]

        const selectcatogry = document.querySelector("#selectcatogry")
        categories.forEach(c => {
            selectcatogry.innerHTML += `<option value="${c}">${c}</option>`
  
        })
    }
    catch (error) {
        console.log(error)
    }
}
fillCategories()    