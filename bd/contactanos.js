import Contactanos from "../models/contactanos.js"

export function contactanosNuevo({nombre, tel}){
	try{
		const contactanosObj= new Contactanos({nombre, tel})
		console.log("-------------")
		console.log(contactanosObj)
		console.log("-------------")
		const respuestaMongo= contactanosObj.save()
		console.log("El registro se guardo en Mongo")
	}
	catch(err){
	console.log("Error"+err)
	}
}

export async function mostrarContactos(){
	try{
		//const contactos=new Contactanos()
		const contactosMongo=await Contactanos.find()
		//console.log(contactosMongo)
		
	}
	catch (err) {
		console.log("Error"+err)
	}
}

export async function buscarNombre(nombre){
	const contactosMongo=await Contactanos.find({nombre})
	return contactosMongo
}

export async function buscarId(id){
	const contactoMongo=await Contactanos.findById(id)
	return contactoMongo
}

export async function editarContacto({id,nombre,tel}){
	//await contacto=new Contactanos({nombre,tel})
	//await contacto.findByIdAndUpdate(id, contacto)
	const respuesta = await Contactanos.findByIdAndUpdate(id, {nombre,tel})
	return respuesta
}

export async function borrarContacto(id){
	const respuesta = await Contactanos.findByIdAndDelete(id)
	return respuesta
}