import { usersService } from "../services/index.js";

const getAllUsers = async(req,res)=>{
    try {
        const users = await usersService.getAll();
        res.status(200).json({status:"success",payload:users});
    } catch(error) {
        res.status(500).json({status:"error", message:"Error al obtener todos los usuarios."});
    }
};

const createUser = async(req, res) => {
    try {
        const newUser = req.body;
        const result = await usersService.create(newUser);
        // La respuesta debe tener un payload con el usuario creado para que el test capture el ID
        res.status(201).json({status:"success", payload:result});
    } catch(error) {
        res.status(500).json({status:"error", message:"Error al crear el usuario."});
    }
};

const getUser = async(req,res)=> {
    try {
        const userId = req.params.uid;
        const user = await usersService.getUserById(userId);
        if(!user) return res.status(404).json({status:"error",error:"Usuario no encontrado"});
        res.status(200).json({status:"success",payload:user});
    } catch(error) {
        res.status(500).json({status:"error", message:"Error al obtener el usuario."});
    }
};

const updateUser = async(req,res)=>{
    try {
        const updateBody = req.body;
        const userId = req.params.uid;
        const user = await usersService.getUserById(userId);
        if(!user) return res.status(404).json({status:"error", error:"Usuario no encontrado"});
        const result = await usersService.update(userId,updateBody);
        res.status(200).json({status:"success",message:"Usuario actualizado"});
    } catch(error) {
        res.status(500).json({status:"error", message:"Error al actualizar el usuario."});
    }
};

const deleteUser = async(req,res) =>{
    try {
        const userId = req.params.uid;
        const user = await usersService.getUserById(userId);
        if(!user) return res.status(404).json({status:"error", error:"Usuario no encontrado"});
        await usersService.delete(userId);
        res.status(200).json({status:"success",message:"Usuario eliminado"});
    } catch(error) {
        res.status(500).json({status:"error", message:"Error al eliminar el usuario."});
    }
};

export default {
    deleteUser,
    getAllUsers,
    getUser,
    updateUser,
    createUser
};

