import {Router} from "express"
import {contactanosNuevo, mostrarContactos, buscarNombre, buscarId, editarContacto, borrarContacto} from "../bd/contactanos.js"
const router = Router()

router.get("/", (req, res)=>{
	var nombre="Pato Donald"
	var grupo="DS01SM-24"
	var desayunos=["Queso", "Nueces", "Cereal", "Mango"]
	res.render("index", {nombre,grupo,desayunos})
})//funcion de flecha, tambien es anonima

router.get("/abc/:nombre", (req, res)=>{
	var nombre=req.params.nombre
	console.log(nombre)
	res.render("otro", {nombre})
})

router.get("/contactanos", (req, res)=>{
	res.render("contactanos")
})

router.post("/contactanos", (req, res)=>{
	var nombre=req.body.nombre
	var tel=req.body.tel
	console.log("Nombre "+nombre+" Telefono: "+tel)
	contactanosNuevo(req.body)
	//res.render("datosFormulario", {nombre,edad})
	res.end()
})

router.get("/mostrarContactos", async (req, res)=>{
	const contactosMongo=await mostrarContactos();
	res.render("/mostrarContactos", {contactosMongo})
})

router.post("/buscar", async(req, res)=>{
	const buscar=req.body.buscar //el resultado viene de un formulario
	const contactosMongo=await buscarNombre(buscar)
	console.log(contactosMongo)
	res.render("mostrarContactos", {contactosMongo})
})

router.get("/editarContacto/:id", async(req, res)=>{
	const id=req.params.id //viene de 
	const contactoMongo=await buscarId(id)
	res.render("editarContacto", {contactoMongo})
})

router.post("/editarContacto", async(req,res)=>{
	const id=req.body.id
	const nombre=req.body.nombre
	const tel=req.body.tel
	const respuesta=await editarContacto(req.body)
	console.log(respuesta)
	res.redirect("/mostrarContactos")
})

router.get("/borrarContacto/:id", async(req,res)=>{
	const id=req.params.id
	const respuesta=await borrarContacto(id)
	res.redirect("/mostrarContactos")
})

export default router