const mongoose=require('mongoose');
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},career:{type:String,required:true},duration:{type:String,default:'12 weeks'},content:{type:String,required:true},completedTasks:[{type:String}]}, {timestamps:true});
module.exports=mongoose.model('LearningRoadmap',schema);
