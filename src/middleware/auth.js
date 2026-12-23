const {verify}=require("../auth");
function requireAuth(req,res,next){const t=(req.headers.authorization||"").replace("Bearer ","");const p=verify(t);if(!p)return res.status(401).json({error:"unauthorized"});req.user=p;next()}
function requireRole(...roles){return(req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({error:"forbidden: requires "+roles.join("/")})}
module.exports={requireAuth,requireRole};
