import jwt from 'jsonwebtoken';
export function auth(req,res,next){const t=(req.headers.authorization||'').replace(/^Bearer\s+/,'');if(!t)return res.status(401).json({message:'Login required'});try{req.user=jwt.verify(t,process.env.JWT_SECRET);next()}catch{return res.status(401).json({message:'Session expired'})}}
export const allow=(...roles)=>(req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({message:'Insufficient role permission'});
