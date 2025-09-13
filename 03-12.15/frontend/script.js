document.addEventListener("DOMContentLoaded", async ()=>{
    let kw2 = await fetch("http://localhost:3000/piekarnia/inne")
    kw2 = await kw2.json()

    const wyborWypiekow = document.querySelector("select")
    const button = document.querySelector("button")

    kw2.forEach(element => {
        const option = document.createElement("option")
        option.textContent = element["Rodzaj"]
        wyborWypiekow.appendChild(option)
    });

    button.addEventListener("click", async ()=>{
        let data = {rodzaj: wyborWypiekow.value} 
        let tbody = document.querySelector("tbody")
        let odp = await fetch("http://localhost:3000/piekarnia/rodzaj", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        })

        odp = await odp.json()

        odp.forEach(element=>{
            const tr = document.createElement("tr")
            for(const [_, val] of Object.entries(element)){
                const td = document.createElement("td")
                td.textContent = val
                tr.appendChild(td)
            }
            tbody.appendChild(tr)
        })
    })
})