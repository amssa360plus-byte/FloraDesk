const list = document.querySelector("#list")
const pagination = document.querySelector("#pagination")

let page = 1
const limit = 20
let totalPage = 1
let allData = []
let searchValue = ""

export async function getData() {
  try {
    const res = await fetch("./data/data.json")
    if (!res.ok) {
      throw new Error("Erreur HTTP " + res.status)
    }
    const data = await res.json()
    allData = data.plants


    const add_btn = document.getElementById("add-btn")
  const addplants = document.querySelector("#addplants")
    add_btn.addEventListener("click", (e)=>{
      console.log("TO TO TO MAXVER")
      if(!confirm("Voulez-vous ajouter ?")){
        return
      }
      addplants.classList.remove("hidden")

    //   button confrmation
    const confirmed_add = document.querySelector("#confirmed_add")
    confirmed_add.addEventListener("click", (e)=>{
          //   inputs 
      const inputNamecatorogry = document.querySelector("#inputNamecatorogry")
      const inputNamecatorogry2 = inputNamecatorogry.value.trim()
      const  inputcatocry = document.querySelector("#inputcatocry")
      const inputcatocry2 = inputcatocry.value.trim()
      const inputquantity = document.querySelector("#inputquantity")
      const inputquantity2 = inputquantity.value.trim()
      const inputprice = document.querySelector("#inputpricee")
      const inputprice2 = inputprice.value.trim()
      const inputimage01 = document.querySelector("#inputimage01")
      const inputimage2 =  inputimage01.value.trim()
        
      if (!inputNamecatorogry2 || !inputcatocry2 || !inputquantity2 || !inputprice2 || !inputimage2) {
        alert("Remplir tous les champs")
        return
      }

      // object
      const newPlant = {
        id: `plt-${allData.length + 1}`,
        name: inputNamecatorogry2,
        category: inputcatocry2,
        quantity: Number(inputquantity2),
        price: Number(inputprice2),
        image: inputimage2
      }

      // ajouter
      allData.push(newPlant)

      totalPage = Math.ceil(allData.length / limit)

      showPage(totalPage)

      inputNamecatorogry.value = ""
      inputcatocry.value = ""
      inputquantity.value = ""
      inputprice.value = ""
      inputimage01.value = ""

      addplants.classList.add("hidden") 
    
    })


      
    })
    const exitdadd = document.querySelector("#exitdadd")
    exitdadd.addEventListener("click", (e)=>{
      addplants.classList.add("hidden")
    })
    const a_Z = document.querySelector("#select");

    a_Z.addEventListener("change", (e) => {
      const value = e.target.value;

      if (value === "A-Z") {
        let result = allData.sort((a, b) => a.name.localeCompare(b.name));
        const item = result.slice(0, limit)
        render(item)
      }

      else if (value === "Z-A") {
        let result = allData.sort((a, b) => b.name.localeCompare(a.name));
        const item = result.slice(0, limit)
        render(item)
      }
      else if (value === "decroissant") {
        let result = allData.sort((a, b) => b.price - a.price)
        const item = result.slice(0, limit)
        render(item)
      }
      else if (value === "croissant") {
        let result = allData.sort((a, b) => a.price - b.price)
        const item = result.slice(0, limit)
        render(item)
      }

    })
    const selectcatogry = document.querySelector("#selectcatogry")
    selectcatogry.addEventListener("change", (e) => {
      const value = e.target.value;
      if (value === "Aromatique") {
        const result = allData.filter(se => se.category.includes(value))
        const item = result.slice(0, limit)
        render(item)
      }
      else if (value === "Plante d'intérieur") {
        const result = allData.filter(se => se.category.includes(value))
        const item = result.slice(0, limit)
        render(item)
      }

      else if (value === "Arbre fruitier") {
        const result = allData.filter(se => se.category.includes(value))
        const item = result.slice(0, limit)
        render(item)
      }
      else if (value === "Succulente") {
        const result = allData.filter(se => se.category.includes(value))
        const item = result.slice(0, limit)
        render(item)
      }
      else if (value === "Plante ornementale") {
        const result = allData.filter(se => se.category.includes(value))
        const item = result.slice(0, limit)
        render(item)
      }
    })



    totalPage = Math.ceil(allData.length / limit)

    const searcheInput = document.querySelector("#serche")
    searcheInput.addEventListener("input", (e) => {
      searchValue = e.target.value.toLowerCase()
      const result = allData.filter(se => se.name.toLowerCase().includes(searchValue))
      totalPage = Math.ceil(result.length / limit)
      const item = result.slice(0, limit)
      render(item)
      console.log(result)
    })
    showPage(1)
  } catch (error) {
    console.error(error)
    list.innerHTML = "<p>Impossible de charger les données.</p>"
  }
}

function showPage(p) {
  page = p
  const start = (p - 1) * limit
  const items = allData.slice(start, start + limit)
  render(items)
  renderButtons()
}

export function render(items) {
  list.innerHTML = items

    .map(item => `
      <div data-card class="border-2 border-solid rounded-xl w-80  h-90 hover:translate-y-1 text-center">
      <img class="w-full h-45 object-fit rounded-xl " id="imagesrc" src="${item.image}">
        <h3 class="italic font-semibold" id="nameproduct">${item.name}</h3>
        <p class="italic font-semibold" id="priceitems">${item.price} DH</p>
        <div id="quantityitems">
        ${item.quantity == 0
        ? `<span class="italic font-semibold bg-red-300 rounded-xl"> quantity: termine</span>`
        : `<span class="italic font-semibold bg-green-300 rounded-xl"> quantity : ${item.quantity}</span>`
      }
      </div>
        <div>
        <div><button data-action = "delete" id="btndelete"class="w-70 border-2 bg-red-200 rounded-md hover:bg-red-600 relative top-3" data-id=${items.id}><i class="fa-solid fa-trash" style="color: rgb(0, 0, 0);"></i>Delete</button></div>
        <div><button data-action = "modal" id=""btnMo class="w-70 border-2 bg-green-500 rounded-md hover:bg-green-800 text-black relative top-5 id=${items.id}"><i class="fa-solid fa-pen"></i>modification</button></div>
        </div>
      </div>` )

    .join("")

}
function renderButtons() {
  pagination.innerHTML = ""
  for (let i = 1; i <= totalPage; i++) {
    const btn = document.createElement("button")
    btn.textContent = i
    if (i === page) btn.classList.add("active")
    btn.addEventListener("click", () => showPage(i))
    pagination.appendChild(btn)
  }
}

getData()

console.log(allData)