import mongoose from "mongoose"

const Details = new mongoose.Schema({
    UID : {type : Number , required : true},
    Author_name : {type : String , required : true},
    Recipe_name : {type : String , required : true },
    Recipe_short_desc : {type : String , required : true}, 
    Tags : {type : [String] , required : true},
    Blog : {type : String , required : true},
    Prep_Time : {type : Number, required : true},
    Cook_Time : {type : Number, required : true},
    Servings : {type : Number, required : true},
    Instructions : {type : [String] , required : true},
    Ingredient : {type : [String] , required : true}
} , {strict : false} )


if(mongoose.models.Details) {
    delete mongoose.models.Details;
}

const Recipe = mongoose.models.User_Recipes || mongoose.model("User_Recipes", Details)


export default Recipe;