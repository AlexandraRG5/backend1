import {Router} from "express"
const router = Router()

router.get("/", (req, res)=>{
	res.render("index")
})//funcion de flecha, tambien es anonima
router.get("/abc", (req, res)=>{
	res.send("Estas en abc")
})
router.get("/contactanos", (req, res)=>{
	res.render("contactanos")
})

export default router