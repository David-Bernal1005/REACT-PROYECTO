import { Router } from "express";
import { deleteUser, getAllUsers, getUser, loginUser, setUser, updateUser } from "../models/usuarios.model.js";

const router = Router();

// generamos los end point 
router.post("/api/usuario/login/", loginUser);
router.get("/api/usuario/", getAllUsers);
router.get("/api/usuario/:id", getUser);
router.post("/api/usuario/", setUser);
router.put("/api/usuario/:id", updateUser);
router.delete("/api/usuario/:id", deleteUser);






export default router;