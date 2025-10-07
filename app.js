console.log("Server is Running...")
const express = require("express")
const app = express()
const cors = require('cors')
const db = require("./util/db.js")
const employee = require("./model/employee.js")
const employeesdata = require("./model/employeesdata.js")
const student = require("./model/students.js")
const course = require("./model/courses.js")
require("./model")

const port = 1024

app.use(express.json())
app.use(cors())
app.get("/student",async (req,res)=>{
    try{
        let n = req.body.id
        let d = await student.findByPk(n,{include:course})
        res.status(200).send(d)
    }
    catch(e){
        res.send(e)
    }
})
app.post("/student",async (req,res)=>{
    try{
        let {name,email} = req.body
        let a = await student.create({name : name , email : email})
        res.status(200).send(a)
    }catch(e){
        console.log(e)
    }
})
app.post("/courses",async (req,res)=>{
    try{
        let {name} = req.body
        let a = await course.create({name : name})
        res.status(200).send(a)
    }catch(e){
        console.log(e)
    }
})
app.post("/addstudentcourse",async (req,res)=>{
    try{
        let {id} = req.body.student
        let c = req.body.courses
        let a = await student.findByPk(id)
        let b = await course.findAll({where :{
            id : c
        }})
        a.addCourses(b)
        res.status(200).send({ message: "Courses added", coursesAdded: b.length })
    }catch(e){
        res.send(e)
    }
})

app.use((req,res)=>{
    res.status(404).send(`<html><body>Page Not Found...</body></html>`)
})

db.sync({alter: true}).then(
app.listen(port,()=>{
    console.log(`Listening at http://localhost:${port}`)
})).catch(e=>console.log(e))