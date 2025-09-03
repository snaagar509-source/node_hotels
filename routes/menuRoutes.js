import Menu from "../menu.js"; 
import express from "express";
import bodyParser from "body-parser";
import Person from "../person.js";

const router = express.Router();
router.use(bodyParser.json());

// POST - create menu item
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const newMenu = new Menu(data);
    const response = await newMenu.save();
    console.log("Menu item stored");
    res.status(200).json(response);
  } catch (error) {
    console.error("Menu data not stored", error);
    res.status(500).json(error);
  }
});

// GET - all menu items
router.get("/", async (req, res) => {
  try {
    const data = await Menu.find();
    console.log("Menu data fetched");
    res.status(200).json(data);
  } catch (error) {
    console.error("Menu data not fetched", error);
    res.status(500).json(error);
  }
});

// GET - filter by taste type
router.get("/:tasteType", async (req, res) => {
  try {
    const tasteType = req.params.tasteType.toLowerCase();

    if (["spicy", "sweet", "sour", "crispy"].includes(tasteType)) {
      const response = await Menu.find({ taste: tasteType });
      console.log("Filtered menu fetched");
      res.status(200).json(response);
    } else {
      console.log("Invalid tasteType");
      res.status(404).json({ error: "Invalid tasteType" });
    }
  } catch (error) {
    console.log("Data not fetched", error);
    res.status(500).json(error);
  }
});


// UPDATED API
router.put("/:id",async(req,res)=>{
    try{ const menuId=req.params.id;
        const newMenuId=req.body;
        const response=await Menu.findByIdAndUpdate(menuId,newMenuId,{
            new:true,
            runValidators:true
        })
        if(!response){
           return res.status(404).json({error:"menu item not found"})}
           console.log("data is updated");
        res.status(200).json(response)
    }
catch(error){
res.status(500).json({error:"data is not updated"})
}})


// DELETE API

router.delete("/:id", async (req, res) => {
  try {
    const personId = req.params.id;
    const response = await Person.findByIdAndDelete(personId);

    if (!response) {
      return res.status(404).json({ error: "Person not found" });
    }

    console.log("Data is deleted");
    res.status(200).json({
      message: "Person deleted successfully",
      data: response
    });

  } catch (error) {
    console.error("Error deleting person:", error.message);
    res.status(500).json({
      error: "Failed to delete person",
      details: error.message
    });
  }
});

export default router;
