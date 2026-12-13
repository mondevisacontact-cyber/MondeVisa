import mongoose from 'mongoose';
const userSchema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:100},email:{type:String,required:true,unique:true,lowercase:true,trim:true},phone:{type:String,default:'',trim:true,maxlength:30},password:{type:String,required:true,select:false,minlength:8},role:{type:String,enum:['user','admin'],default:'user'},policyAcceptedAt:{type:Date},policyVersion:{type:String}},{timestamps:true});
export default mongoose.model('User',userSchema);
