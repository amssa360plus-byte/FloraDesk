// list.addEventListener("click", (e) => {
//     const btn = e.target.closest("[data-action='delete']")
//     if (!btn) return

//     if (!confirm("Supprimer cette plante ?")) {
//       return
//     }

//     btn.closest("[data-card]").remove()
   
//     console.log(allData)
    
//   })
import { allData } from "./data-index";
import { showPage } from "./data-index"
list.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='delete']")
  if (!btn) return

  for (let i = 0; i < allData.length; i++) {
    if (allData[i].id === btn.dataset.id) {
      allData.splice(i, 1)
      break
    }
  }
  totalPage = Math.max(1, Math.ceil(allData.length / limit))
  if (page > totalPage) page = totalPage
  showPage(page)
})