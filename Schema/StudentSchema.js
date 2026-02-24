import mongoose from "mongoose";

const Student_Schema = new mongoose.Schema({
    name:String,
    address:String,
    grade:Number
})
export default Student_Schema;