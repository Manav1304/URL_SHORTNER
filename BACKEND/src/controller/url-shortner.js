import { createShortUrl } from "../services/create-short-url.js";
import { shortid } from "../helper.js";
import urlModel from "../model/model.js";
export const generateShortUrl = async (req, res) => {
  try {
    const { url } = req.body;
    const shortid = await createShortUrl(url);
    res.send(`${process.env.LOCAL_URL}${shortid}`);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Something went wrong"
    });
  }
} 

export const redirectUrl = async (req , res) =>{
    const {id} = req.params;
    const shortId =  await urlModel.findOneAndUpdate({short_url : id} , {$inc :{clicks : 1}});
    if(shortId){
        console.log("id is present")
        return res.redirect(shortId.full_url);
    }else{
        res.send("error");
        console.log("not present");
    }
}