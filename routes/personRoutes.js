import express from "express";
import Person from "../person.js";

import bodyParser from "body-parser";

const router = express.Router();
router.use(bodyParser.json());


// POST - create a person
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const newPerson = new Person(data);
    const response = await newPerson.save();
    console.log("Person data saved");
    res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET - all persons
router.get("/", async (req, res) => {
  try {
    const data = await Person.find();
    console.log("Persons fetched");
    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Data not fetched" });
  }
});

// GET - persons by workType
router.get("/:workType", async (req, res) => {
  try {
    const workType = req.params.workType.toLowerCase();

    if (["chef", "manager", "waiter"].includes(workType)) {
      const response = await Person.find({ work: workType });
      console.log("Filtered persons fetched");
      res.status(200).json(response);
    } else {
      console.log("Invalid work type");
      res.status(404).json({ error: "Invalid work type" });
    }
  } catch (error) {
    console.error("Data not fetched", error);
    res.status(500).json(error);
  }
});

// GET - find person by name
router.get("/name/:name", async (req, res) => {
  try {
    const name = req.params.name;

    // Find all persons with this name (case-insensitive)
    const people = await Person.find({
      name: { $regex: new RegExp("^" + name + "$", "i") }
    });

    if (!people || people.length === 0) {
      return res.status(404).json({ error: "No person found with that name" });
    }

    console.log("Person(s) found");
    res.status(200).json(people);
  } catch (error) {
    console.error("Error finding person:", error.message);
    res.status(500).json({
      error: "Failed to fetch person",
      details: error.message
    });
  }
});


router.put("/:id",async(req,res)=>{
    try{const personId=req.params.id;
        const updatedPersonDAta =req.body;
        const response= await  Person.findByIdAndUpdate(personId,updatedPersonDAta,{
            new:true,
            runValidators:true
        })
        if(!response){
            res.status(404).json({error:"person not found"})
        }
        console.log("data is updated");
        res.status(200).json(response)
    }catch(error){
        console.log(error);
        res.status(500).json(error,"data is not updated")
    }
})


router.delete("/:id",async(req,res)=>{
    try{
        const personId=req.params.id;
        const response=await Person.findByIdAndDelete(personId)
        if (!response){
            return res.status(404).json(`error:"person not found"`);
            }
        console.log("data is deleted");
        res.status(200).json(`message:deleted`)
        
    }catch(error){
        console.log(error);
        res.status(500).json(`error"data is not deleted"`)
        
    }
})

export default router;  
