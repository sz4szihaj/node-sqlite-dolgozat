import express from "express"
import * as db from "./data/db.js"

const PORT=3030

const app=express()
app.use(express.json())

app.get("/api/cars",(req,res)=>{
    const cars=db.GetAllCars()
    res.status(200).json(cars)
})
app.get("/api/cars/:id",(req,res)=>{
    const id=+req.params.id
    const car=db.GetCarById(id)
    if(!car){
        return res.status(404).json({message: "Car is not found"})
    }
    res.status(200).json(car)
})
app.post("/api/cars",(req,res)=>{
    const {model,brand,year}=req.body
    if(!model||!brand||!year){
        return res.status(400).json({message: "Missing data"})
    }
    const saved=db.CreateCar(model,brand,year)
    
    res.status(201).json({message:"Successfully created"})
    
})
app.put("/api/cars/:id",(req,res)=>{
    const id=+req.params.id
    const car=db.GetCarById(id)
    if(!car){
        return res.status(404).json({message: "Car is not found"})
    }
    const {model,brand,year}=req.body
    if(!model||!brand||!year){
        return res.status(400).json({message: "Missing data"})
    }
    db.UpdateCar(id,model,brand,year)
    res.status(200).json({message: "Updated successfully"})
})




app.listen(PORT, ()=>{
    console.log(`Server runs on port: ${PORT}`)
})