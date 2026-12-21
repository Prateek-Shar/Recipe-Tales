import Recipe from "@/Schema/recipeDet";
import Connect from "@/middleware/mongo_connect";
import crypto from "crypto"


export const POST = async(request: Request) => {

  try {

    const UID = crypto.randomInt(1000 , 10000)

    await Connect();

    const body = await request.json();

    if(!body) {
      console.log(`Request body is null`);
      return;
    }

    const { Author_name , Recipe_name , Recipe_short_desc , Tags , Blog , Instructions , Prep_Time , Cook_Time , Servings , Ingredient } = body

    if(!Recipe_name || !Recipe_short_desc || !Tags || !Blog || !Instructions || !Prep_Time || !Cook_Time || !Servings || !Ingredient || !Author_name) {
      return new Response(JSON.stringify({message  : "Missing Fields !"}) , {
        status : 401
      })
    }
    
    await Recipe.create({ 
      UID : UID,
      Author_name : Author_name,
      Recipe_name : Recipe_name , 
      Recipe_short_desc :  Recipe_short_desc , 
      Tags : Tags , 
      Blog : Blog ,
      Instructions : Instructions , 
      Prep_Time : Prep_Time , 
      Cook_Time :  Cook_Time , 
      Servings : Servings , 
      Ingredient :  Ingredient
    })

    
    return new Response(JSON.stringify({message : "Data Added Successfully"}) , {
      status : 201
    })

  }

  catch(error) {
    console.log("Error : " , error)
    return new Response(JSON.stringify({error : "Something Went Wrong!"}) , {status : 500})
  }

}