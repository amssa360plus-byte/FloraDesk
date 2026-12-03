import { allData } from "./data-index.js"
import { updateKpis } from "./cont.js"

list.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='modal']")
  if (!btn) return

  if (!confirm("modification cette plante ?")) {
    return
  }
  const card = btn.closest("[data-card]")
  const plant = allData.find(item => item.id === card.dataset.id)

  const inputtitle = document.querySelector("#inputtitle")
  const inputprice = document.querySelector("#inputprice")
  const inputquntity = document.querySelector("#inputdir")
  const inputimage = document.querySelector("#inputimage")

  inputtitle.value = plant.name
  inputprice.value = plant.price
  inputquntity.value = plant.quantity
  inputimage.value = plant.image


  const modificationb_btn = document.querySelector("#modificationb_btn")
  modificationb_btn.classList.remove("hidden")

  const confirme_title = document.querySelector("#confirme_title")
  confirme_title.addEventListener("click", (e) => {
    if (!confirm("Souhaitez-vous modifier le nom ?")) {
      return
    }
    const inputtitle = document.querySelector("#inputtitle")
    const newtitle = inputtitle.value.trim()
    if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(newtitle)) {
      alert("Nom invalide")
      return
    }
    const nameproduct = card.querySelector("#nameproduct")
    nameproduct.textContent = newtitle
  })


  const confirme_price = document.querySelector("#confirme_price")
  confirme_price.addEventListener("click", (e) => {
    if (!confirm("Souhaitez-vous modifier le prix ?")) {
      return
    }
    const inputprice = document.querySelector("#inputprice")
    const inputprice2 = inputprice.value.trim()
    if (!/^\d{1,6}(\.\d{1,2})?$/.test(inputprice2)) {
      alert("Prix Invalid")
      return
    }
    const priceitems = card.querySelector("#priceitems")
    priceitems.textContent = inputprice2 + "DH"

    plant.price = Number(inputprice2)

    updateKpis(allData)

  })


  const confirme_quntity = document.querySelector("#confirme_quntity")
  confirme_quntity.addEventListener("click", () => {
    if (!confirm("Voulez-vous modifier la quantité ?")) {
      return
    }
    const inputquntity = document.querySelector("#inputdir")
    const inputquntity2 = inputquntity.value.trim()
    if (!/^(0|[1-9]\d{1,3})$/.test(inputquntity2)) {
      alert("Quntite invalide")
      return
    }

    const quantityitems = card.querySelector("#quantityitems")

    quantityitems.innerHTML = inputquntity2 == 0
      ? `<span class="italic font-semibold bg-red-300 rounded-xl">quantity: termine</span>`
      : `<span class="italic font-semibold bg-green-300 rounded-xl">quantity: ${inputquntity2}</span>`

    plant.quantity = Number(inputquntity2)

    updateKpis(allData)
  })

  const confirme_image = document.querySelector("#confirme_image")
  confirme_image.addEventListener("click", (e) => {
    if (!confirm("Voulez-vous modifier l'image ?")) {
      return
    }
    const inputimage = document.querySelector("#inputimage")
    const imagesrc = card.querySelector("#imagesrc")
    const imagesrc2 = inputimage.value.trim()
    imagesrc.src = imagesrc2
  })

  const exitmodification = document.querySelector("#exitmodification")
  exitmodification.addEventListener("click", (e) => {
    modificationb_btn.classList.add("hidden")
  })

})        