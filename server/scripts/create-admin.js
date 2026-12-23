require('dotenv').config();
const mongoose=require('mongoose');const bcrypt=require('bcryptjs');const User=require('../models/User');
(async()=>{try{
 if(!process.env.MONGO_URI||!process.env.ADMIN_NAME||!process.env.ADMIN_EMAIL||!process.env.ADMIN_PASSWORD) throw new Error('Set MONGO_URI, ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in server/.env.');
 if(process.env.ADMIN_PASSWORD.length<12) throw new Error('ADMIN_PASSWORD must be at least 12 characters.');
 await mongoose.connect(process.env.MONGO_URI);const email=process.env.ADMIN_EMAIL.toLowerCase();
 if(await User.findOne({email})) throw new Error('An account with ADMIN_EMAIL already exists. No changes made.');
 await User.create({name:process.env.ADMIN_NAME,email,password:await bcrypt.hash(process.env.ADMIN_PASSWORD,12),role:'admin'});
 console.log('Admin account created. Remove ADMIN_PASSWORD from your environment after use.');
}catch(e){console.error(e.message);process.exitCode=1;}finally{await mongoose.disconnect().catch(()=>{});}})();
