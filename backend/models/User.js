const mongoose=require("mongoose");
 const userSchema=new mongoose.Schema(
    {
      name:{
        type:String,
        required:true
      },
      age:{
        type:Number,
        required:true,
        min:18
      },
      email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
      },
      isActive:{
        type: Boolean,
        default: true
      },
      isDeleted:{
        type:Boolean,
        default:false
      }
    },
    {timestamps:true}
 );
 module.exports=mongoose.model("User",userSchema);