import express from 'express'
import ejs from 'ejs'
import rutas from "./rutas/ruta.js"
import {conectarDB} from './bd/db.js'

async function conexionBD(){
	await conectarDB()
}

const app= express()
conexionBD();

app.set("view engine", "ejs")
app.use(express.urlencoded({extended:true}))
app.use("/", rutas)
app.use((req, res, next)=>{
	res.status(404).render("404")
})

const PORT=process.env.PORT || 3000 //en una variable que envia el SO (PORT)

app.listen(3000, function(){
	console.log("Servidor en http://localhost:3000" + PORT)
});