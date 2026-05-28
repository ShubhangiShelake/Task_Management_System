const validationRegister = (req,res,next)=>{

    const {name,email,password}=req.body;

    if(!name || !email || !password){

        return res.status(400).json({

            message:"All fields are required"

        });

    }

    next();

};

const validationLogin = (req,res,next)=>{

    const {email,password}=req.body;

    if(!email || !password){

        return res.status(400).json({

            message:"Email and Password required"

        });

    }

    next();

};

module.exports={

    validationRegister,
    validationLogin

};