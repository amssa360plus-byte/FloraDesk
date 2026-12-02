list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action='delete']")
    if (!btn) return

    if (!confirm("Supprimer cette plante ?")) {
      return
    }

    btn.closest("[data-card]").remove()

    
  })

  