const {addTask,getTasks,updateTask,deleteTask}=require('../controller/taskController');
const {taskValidation,authmiddleware}=require('../middleware/taskmiddleware');
const express=require('express');

const router=express.Router();

router.post('/addTask',authmiddleware,taskValidation,addTask);

router.get('/getTask',authmiddleware,getTasks);

router.put('/updateTask',authmiddleware,updateTask);

router.delete('/deleteTask',authmiddleware,deleteTask);

module.exports=router

