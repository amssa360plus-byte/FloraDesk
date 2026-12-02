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