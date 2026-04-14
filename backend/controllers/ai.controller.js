const catchAsync = require("../middlewares/catchAsyncErrors");
const aiService=require("../services/ai.service");
const FoodItem=require("../models/foodItem")
const Restaurant=require("../models/restaurant")
const {analyzeReviewsWithAI}=require("../services/ai.service");


exports.generateFoodAI= catchAsync(async(req,res)=>{
    //manger b/w ai and response
    const {name,category,spiceLevel,price}=req.body;
    if(!name || !category || !spiceLevel || !price){
        return res.status(400).json({
            success:false,
            message:"name, category ,spiceLevel and price are required "
        })
    }
    const aiData=await aiService.generateDishDescription({
        name,
        category,spiceLevel,
        price
    })

    res.status(200).json({
        success:true,
        data:aiData,
    })
}
)

exports.generateAndSaveFoodAI=catchAsync(async(req,res)=>{
    const {foodId}=req.params;

    const food =await FoodItem.findById(foodId);
    if(!food){
        res.status(404).json({
            success:false,
            message:"Food items is not found"
        })
    }
    const aiData=await aiService.generateDishDescription({
        name:food.name,
        category:food.category ||"Veg",
        spiceLevel:food.spiceLevel || "medium",
        price:food.price,
    })

    food.aiDescription=aiData.description;
    food.aiTags=aiData.tags;
    food.aiAllergens=aiData.allergens;
    food.aiServes=aiData.serves;
    food.aiBestFor=aiData.bestFor;
    await food.save();
    res.status(200).json({
        success:true,message:"AI metadata generated and saves",
        data:aiData,
    })
})

exports.analyzeRestaurantReviews =catchAsync(async(req,res)=>{
    try {
        const {id}=req.params;
        const restaurant=await Restaurant.findById(id);

        if(!restaurant){
            return res.status(404).json({
                message:"Restaurant is not found"
            })
        }
        if(!restaurant.reviews.length){
            return res.status(400).json({
                message:"No revieews to analyze"
            })
        }

        const aiData=await analyzeReviewsWithAI(restaurant.reviews);
        restaurant.reviewSentiment=aiData.sentiment;
        restaurant.reviewSummaryBullets=aiData.summaryBullets;
        restaurant.reviewTopMentions=aiData.topMentions;

        await restaurant.save();
        res.status(200).json({success:true,aiData})
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
})