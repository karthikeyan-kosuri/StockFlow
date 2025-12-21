const jwt = require("jsonwebtoken");

const checkauth=(req,res,next)=>{
  const token=req.cookies?.jwt;
  if(!token){
    return res.status(401).json({msg:"Token not found"});
  }
  try{
    const decoded=jwt.verify(token,process.env.JWT)
    req.user=decoded;
    return res.status(200).json({msg:decoded});
  }
  catch(error){
    return res.status(403).json({msg:"Invalid Token"});
  }
}

const checkauth2 = (req, res,next) => {
  const token = req.cookies?.jwt;
  if (!token) {
    return res.status(401).json({ msg: "Token not found" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_DEV);
    req.user=decoded;
    next()
  } catch (error) {
    return res.status(403).json({ msg: "Invalid Token" });
  }
};

module.exports={checkauth2,checkauth};