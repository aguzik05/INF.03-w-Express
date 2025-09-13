const express = require("express")
const mysql = require("mysql2/promise")
const app = express()
const cors = require("cors")

app.use(cors())
app.use(express.json())

let pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "pass",
    database: "piekarnia"
})


app.get("/piekarnia/inne", async (req, res)=>{
    let [odp] = await pool.query("SELECT DISTINCT Rodzaj FROM wyroby ORDER BY Rodzaj DESC;")
    if (odp){
        res.json(odp)
        res.status(200).json({status: "wyslano"})
    }
    if(!odp){
        res.status(404).json({status: "nie znaleziono"})
    }
})

app.post("/piekarnia/rodzaj", async (req,res)=>{
    const rodzaj = req.body["rodzaj"]
    let [odp] = await pool.query("SELECT Rodzaj, Nazwa, Gramatura, Cena FROM wyroby WHERE Rodzaj = ?;", [rodzaj])
    if(!odp){
        res.status(404).json({status: "nie znaleziono"})
        return
    }
    res.json(odp)
    res.status(200)

})

app.listen(3000, ()=>{
    console.log("dziala na porcie 3000")
})