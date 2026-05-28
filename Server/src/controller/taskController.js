const Task = require('../modules/task');


// Add Task
const addTask = async(req,res)=>{

try{

    const {title,description,status}=req.body;

    const task = await Task.create({
        title,
        description,
        status
    });

    res.status(201).json({
        message:"Task Added Successfully",
        task
    });

}
catch(error){

    res.status(500).json({
        message:error.message
    });

}

};


// Get Tasks
const getTasks = async(req,res)=>{

try{

const tasks = await Task.find();

res.status(200).json(tasks);

}
catch(error){

res.status(500).json({
    message:error.message
});

}

};


// Update Task
const updateTask = async(req,res)=>{

try{

const task = await Task.findByIdAndUpdate(

req.params.id,
req.body,
{new:true}

);

if(!task){

return res.status(404).json({
    message:"Task Not Found"
});

}

res.status(200).json({

message:"Task Updated",
task

});

}
catch(error){

res.status(500).json({
message:error.message
});

}

};


// Delete Task
const deleteTask = async(req,res)=>{

try{

const task = await Task.findByIdAndDelete(req.params.id);

if(!task){

return res.status(404).json({
    message:"Task Not Found"
});

}

res.status(200).json({

message:"Task Deleted"

});

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

module.exports={
    addTask,
    getTasks,
    updateTask,
    deleteTask
};