import brcypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user.js";
import { inngest } from "../inngest/client.js";

export const signup = async (req, res) => {
    const {name, email, password, skills = []} = req.body
    try{
        const hashed = await brcypt.hash(password, 2)
        const user = User.create({email, password: hashed, skills, name})

        await inngest.send({
            name: "user/signup",
            data: {email, name}
        })

        const token = jwt.sign(
            {id: user._id, email: user.email, name: user.name, role: user.role},
            process.env.JWT_SECRET,
        )

        res.json({user, token})
    }
    catch(err){
        return res.status(500).json({error: "Error creating user", details: err.message})
    }
}

export const login = async (req, res) => {
    const {email, password} = req.body
    try{
        const user = await User.findOne({email})
        if(!user){
            return res.status(401).json({error: "User not found"})
        }

        const isMatch = await brcypt.compare(password, user.password);
        if(!isMatch){
            return res.status(401).json({error: "Invalid password"})
        }

        const token = jwt.sign(
            {id: user._id, email: user.email, name: user.name, role: user.role},
            process.env.JWT_SECRET,
        )

        res.json({user, token})

    }
    catch(err){
        return res.status(500).json({error: "Error logging in", details: err.message})
    }
}

export const logout = async (req, res) => {
    try{
        const token = req.headers.authorization.split(" ")[1]
        if(!token){
            return res.status(401).json({error: "Unauthorized / No token provided"})
        }
        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if(err){
                return res.status(401).json({error: "Unauthorized / Invalid token"})
            }
            res.json({message: "Logged out successfully"})
        })
    }
    catch(err){
        return res.status(500).json({error: "Error logging out", details: err.message})
    }
}

export const updateUser = async (req, res) => {
    const {skills = [], role, email } = req.body
    try{
        if(req.user.role !== "admin"){
            return res.status(403).json({error: "Forbidden / Admins only"})
        }
        const user = await User.findOne({email})
        if(!user){
            return res.status(404).json({error: "User not found"})
        }
        await User.updateOne(
            {email}, 
            {skills: skills.length ? skills : user.skills, role})
        res.json({message: "User updated successfully"})
    }
    catch(err){
        return res.status(500).json({error: "Error updating user", details: err.message})
    }
}

export const getUsers = async (req, res) => {
    try{
        if(req.user.role !== "admin"){
            return res.status(403).json({error: "Forbidden / Admins only"})
        }
        const users = await User.find().select("-password")
        res.json(users)
    }
    catch(err){
        return res.status(500).json({error: "Error fetching user", details: err.message})
    }
}