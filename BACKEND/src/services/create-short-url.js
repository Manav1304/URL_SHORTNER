import urlModel from "../model/model.js";
import { shortid } from "../helper.js";
export const createShortUrl = async (url) =>{

    const shortID = shortid(7);
    if(!shortID) throw new Error("short Url not generated");
    
    const model = new urlModel({
      full_url: url,
      short_url: shortID
    });

    await model.save();
    return shortID;
}