import mongoose from "mongoose"
import 'dotenv/config'

export async function conectarDB(){
	try{
		// const conexion = await mongoose.connect("") // poner la liena de arriba y donde esta el usuario los: borrar 
		//hasta el arroba y poner el password al final ponerle el nombre del proyecto despues de un =
		const conexion = await mongoose.connect(process.env.SECRET_MONGO) // para local 
		console.log("conexion establecida con mongo ") 
	}
	catch(err){
		console.log("Error", + err)
	}
}

conectarDB()
