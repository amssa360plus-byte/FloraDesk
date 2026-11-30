const list = document.querySelector("#list")
const pagination = document.querySelector("#pagination")
let page = 1
let limit = 20
let totalpage = 1
let alldata = []
async function getdata(){
    try{
        const res = await fetch("./data/data.json")
        if(!res.ok){
            throw new Error ("error" + res.status)

        }
        const data = await res.json()
        console.log(data)
        alldata = data.name
        totalpage = Math.ceil(alldata.length/limit)

    }
    catch(error){
        console.log(error)
    }
}
getdata()
