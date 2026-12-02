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

    // suprime
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action='delete']")
    if (!btn) return

    if (!confirm("Supprimer cette plante ?")) {
      return
    }

    btn.closest("[data-card]").remove()

    
  })
  // modification
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action='modal']")
    if (!btn) return

    if (!confirm("modification cette plante ?")) {
      return
    }
    const card = btn.closest("[data-card]")
    
    // les button de conformation
    const modificationb_btn = document.querySelector("#modificationb_btn")
    modificationb_btn.classList.remove("hidden")

    const confirme_title = document.querySelector("#confirme_title")
    confirme_title.addEventListener("click", (e)=>{
      const inputtitle = document.querySelector("#inputtitle")
      const newtitle = inputtitle.value.trim()
      console.log(newtitle)
      const nameproduct= card.querySelector("#nameproduct")
      nameproduct.textContent  = newtitle
    })

    
    const confirme_price = document.querySelector("#confirme_price")
    confirme_price.addEventListener("click", (e)=>{
      const inputprice = document.querySelector("#inputprice")
      const inputprice2 = inputprice.value.trim()
      const priceitems = card.querySelector("#priceitems")
      priceitems.textContent = inputprice2

    })
    

    const confirme_quntity = document.querySelector("#confirme_quntity")
    confirme_quntity.addEventListener("click", ()=>{
      const inputquntity = document.querySelector("#inputdir")
      const inputquntity2 = inputquntity.value.trim()

const quantityitems = card.querySelector("#quantityitems")

quantityitems.innerHTML = inputquntity2 == 0
  ? `<span class="italic font-semibold bg-red-300 rounded-xl">quantity: termine</span>`
  : `<span class="italic font-semibold bg-green-300 rounded-xl">quantity: ${inputquntity2}</span>`
    })
    
      const confirme_image = document.querySelector("#confirme_image")
      confirme_image.addEventListener("click",(e)=>{
        const inputimage = document.querySelector("#inputimage")
        const imagesrc = card.querySelector("#imagesrc")
        const imagesrc2 = inputimage.value.trim()
        console.log("test")
        imagesrc.src = imagesrc2
      })

    const exitmodification = document.querySelector("#exitmodification")
    exitmodification.addEventListener("click", (e)=>{
      modificationb_btn.classList.add("hidden")
    })
    
  })
      //  remove modal add plants
  const add_btn = document.getElementById("add-btn")
  const addplants = document.querySelector("#addplants")
    add_btn.addEventListener("click", (e)=>{
      console.log("TO TO TO MAXVER")
      if(!confirm("Voulez-vous ajouter ?")){
        return
      }
      addplants.classList.remove("hidden")
      
    })
    const exitdadd = document.querySelector("#exitdadd")
    exitdadd.addEventListener("click", (e)=>{
      addplants.classList.add("hidden")
    })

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