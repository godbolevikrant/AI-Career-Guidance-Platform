const mongoose=require('mongoose');
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},recommendations:{type:String,required:true},profileSnapshot:{type:mongoose.Schema.Types.Mixed}}, {timestamps:true});
module.exports=mongoose.model('CareerRecommendation',schema);
