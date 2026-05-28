const express=require('express');
const {registerUser,loginUser}=require('../controller/authcontroller');
const {validationRegister,validationLogin}=require('../middleware/authmiddleware');

const router=express.Router();

router.post('/register',validationRegister,registerUser);

router.post('/login',validationLogin,loginUser);

module.exports=router