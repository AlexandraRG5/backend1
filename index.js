import express from 'express'
import ejs from 'ejs'
import rutas from "./rutas/ruta.js"

const app= express()

app.set("view engine", "ejs")
app.use("/", rutas)

const PORT=process.env.PORT || 3000 //en una variable que envia el SO (PORT)

app.listen(3000, function(){
	console.log("Servidor en http://localhost:3000" + PORT)
});