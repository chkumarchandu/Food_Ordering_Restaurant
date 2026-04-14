const express = require("express");
const router = express.Router();
const aiController = require("../controllers/ai.controller");

router.get("/test",(req,res)=>{
    res.send("AI route is working");
});

//GENERATE KEY
router.post("/generate-food-ai",aiController.generateFoodAI);

//GENERATE AND SAVE
router.post("/generate-food-ai/:foodId",(req,res,next)=>{
    console.log("FOOD ID:",req.params.foodId);
    next();
},aiController.generateAndSaveFoodAI);

//analyzer
router.put("/admin/restaurants/:id/analyze",aiController.analyzeRestaurantReviews);
module.exports=router;