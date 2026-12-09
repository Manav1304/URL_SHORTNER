import mongoose from "mongoose";
const urlSchema = mongoose.Schema({
    full_url :{
        type : String,
        required : true
    },
    short_url :{
        type : String,
        required : true,
        unique : true,
        index : true,
    },
    clicks :{
        type : Number,
        required : true, 
        default : 0
    },
    user :{
        type : mongoose.Schema.Types.ObjectId,
        ref : "user"
       }
})

const urlModel = mongoose.model("urlModel" , urlSchema);
 export default urlModel;