const jwt = require('jsonwebtoken');

const taskValidation=async(req,res,next)=>{
     
    const {title,description}=req.body;

    if(!title||!description){
        res.status(400).json({
            message:"requried tital and description"
        });
    }

    next();

};


const authmiddleware = (req,res,next)=>{

try{

const token = req.headers.authorization;

if(!token){

return res.status(401).json({
    message:"No Token Provided"
});

}

const splitToken = token.split(" ")[1];

const decoded = jwt.verify(
    splitToken,
    process.env.JWT_SECRET
);

req.user = decoded;

next();

}
catch(error){

res.status(401).json({
    message:"Invalid Token"
});

}

};

module.exports={taskValidation,authmiddleware};