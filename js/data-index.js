const list = document.querySelector("#list")
const pagination = document.querySelector("#pagination")

let page = 1
const limit = 20
let totalPage = 1
let allData = []

async function getData() {
  try {
    const res = await fetch("./data/data.json")
    if (!res.ok) {
      throw new Error("Erreur HTTP " + res.status)
    }
    const data = await res.json()
    allData = data.plants
    totalPage = Math.ceil(allData.length / limit)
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

function render(items) {
  list.innerHTML = items
    .map(item => `
      <div class="border-2 border-solid rounded-xl w-80">
      <img class="w-40 border-2 border-solid rounded-xl" src="${item.image}">
        <h3>${item.name}</h3>
        <p>${item.price} DH</p>
      </div>`)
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