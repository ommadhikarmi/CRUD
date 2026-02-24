import express from "express";

import mongoose from "mongoose";

import Student_Model from "./Model/StudentModel.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false}))

//database connection
await mongoose.connect("mongodb://localhost:27017/College").then(() => {
  console.log("-----Database connected successfully-----");
});

//Create Student

app.post("/create-student", async (req, resp) => {
  console.log(req.body);

  const student_data = await Student_Model.create(req.body);
  resp.send({
    message: "student data created successfully",
    success: true,
    data: student_data,
  });
});
  //get student data
app.get("/get-student", async (req, resp) => {
const student_data = await Student_Model.find();
resp.status(200).send(student_data);
});

//update student data
app.put('/update-student/:id',async(req,resp)=>{
    const id = req.params.id;

    const student_data = await Student_Model.findByIdAndUpdate(id,
        {...req.body},
        //{new:true}=>Mongoose 5.0 version
        {returnDocument:"after"}//=>Mongoose 6.0+ version
    );
    resp.status(200).send({
        message:"student data updated successfully",
        success:true,
        data:student_data
    })
});

//delete student data
app.delete('/delete-student/:id',async(req,resp)=>{
    const id = req.params.id;
    const student_data = await Student_Model.findByIdAndDelete(id);
    resp.status(200).send({
        message:'student data deleted successfully',
        success:true,
        data:student_data
    })
})

app.listen(1000, () => {
  console.log("Server is running on port 1000");
});
