
import mongoose from "mongoose";
import Student_Schema from "../Schema/StudentSchema.js";


const Student_Model = mongoose.model('students',Student_Schema);
export default Student_Model;