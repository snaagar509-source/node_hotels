import mongoose from "mongoose";

// define the person schema
const personSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true},
    age:{
        type:Number,
        required:true
        },
    work:{
        type:String,
        enum:["chef","waiter","manager"],
        required:true
        },
    mobile:{
            type:Number,
            required:true
        },
    email:{
            type:String,
            required:true,
            unique:true
        },
    address:{
            type:String,
            required:true
        },
     Salary:{
            type:Number,
            required:true

        }

});
// Creat a person model
const Person=mongoose.model("Person",personSchema)
export default Person;