import {Router} from 'express';import bcrypt from 'bcryptjs';import jwt from 'jsonwebtoken';import {db} from '../db.js';
const r=Router();
r.post('/login',async(req,res)=>{try{const [u]=await db.query('SELECT * FROM users WHERE email=? AND active=1',[req.body.email]);if(!u.length||!await bcrypt.compare(req.body.password||'',u[0].password_hash))return res.status(401).json({message:'Invalid email or password'});const x=u[0],user={id:x.id,name:x.name,email:x.email,role:x.role};res.json({user,token:jwt.sign(user,process.env.JWT_SECRET,{expiresIn:'10h'})})}catch(e){res.status(500).json({message:e.message})}});
export default r;
