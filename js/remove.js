// list.addEventListener("click", (e) => {
//     const btn = e.target.closest("[data-action='delete']")
//     if (!btn) return

//     if (!confirm("Supprimer cette plante ?")) {
//       return
//     }

//     btn.closest("[data-card]").remove()
   
//     console.log(allData)
    
//   })

import { allData, showPage, page, limit } from "./data-index.js"

const list = document.querySelector("#list")

list.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='delete']")
  if (!btn) return

  if (!confirm("Supprimer cette plante ?")) {
    return
  }

  for (let i = 0; i < allData.length; i++) {
    if (allData[i].id == btn.dataset.id) {
      allData.splice(i, 1)
      break
    }
  }
  const p = Math.min(page, Math.max(1, Math.ceil(allData.length / limit)))
  showPage(p)
})
