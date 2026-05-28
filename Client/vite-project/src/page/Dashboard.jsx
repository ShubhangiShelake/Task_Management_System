import { useState } from 'react';

function Dashboard(){

const [tasks,setTasks] = useState([]);

const [title,setTitle] = useState('');
const [description,setDescription] = useState('');
const [status,setStatus] = useState('Pending');
const [priority,setPriority] = useState('Medium');
const [dueDate,setDueDate] = useState('');

const [search,setSearch] = useState('');
const [statusFilter,setStatusFilter] = useState('');
const [priorityFilter,setPriorityFilter] = useState('');

const [sortBy,setSortBy] = useState('');

const [editId,setEditId] = useState(null);

const priorityOrder={

High:3,
Medium:2,
Low:1

};


// ADD / UPDATE

const handleSubmit=(e)=>{

e.preventDefault();

if(editId){

const updatedTasks=tasks.map((task)=>

task.id===editId

?{

...task,

title,
description,
status,
priority,
dueDate

}

:task

);

setTasks(updatedTasks);

setEditId(null);

}

else{

const newTask={

id:Date.now(),

title,
description,
status,
priority,
dueDate,

createdAt:
new Date().toLocaleDateString()

};

setTasks([...tasks,newTask]);

}

setTitle('');
setDescription('');
setStatus('Pending');
setPriority('Medium');
setDueDate('');

};


// DELETE

const handleDelete=(id)=>{

const updatedTasks=

tasks.filter((task)=>

task.id!==id

);

setTasks(updatedTasks);

};


// EDIT

const handleEdit=(task)=>{

setEditId(task.id);

setTitle(task.title);
setDescription(task.description);
setStatus(task.status);
setPriority(task.priority);
setDueDate(task.dueDate);

};


// FILTER + SORT

const filteredTasks = tasks

.filter((task)=>{

const searchMatch=

task.title
.toLowerCase()
.includes(search.toLowerCase());

const statusMatch=

statusFilter===''

|| task.status===statusFilter;

const priorityMatch=

priorityFilter===''

|| task.priority===priorityFilter;

return(

searchMatch
&& statusMatch
&& priorityMatch

);

})

.sort((a,b)=>{

if(sortBy==='Newest'){

return b.id-a.id;

}

if(sortBy==='Oldest'){

return a.id-b.id;

}

if(sortBy==='DueDate'){

return new Date(a.dueDate)
-
new Date(b.dueDate);

}

if(sortBy==='Priority'){

return priorityOrder[b.priority]
-
priorityOrder[a.priority];

}

return 0;

});


return(

<div className="min-h-screen bg-gray-100 py-10">

<div className="max-w-6xl mx-auto px-6">

<h1 className="text-4xl font-bold text-center mb-8">

Dashboard

</h1>

<div className="grid md:grid-cols-2 gap-8">

{/* FORM */}

<div className="bg-white shadow-xl rounded-xl p-6">

<h2 className="text-2xl font-bold mb-5">

{editId ? 'Edit Task' : 'Add Task'}

</h2>

<form
onSubmit={handleSubmit}
className="space-y-4"
>

<input
type="text"
placeholder="Task Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
className="w-full border p-3 rounded-lg"
/>

<textarea
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
className="w-full border p-3 rounded-lg"
/>

<select
value={status}
onChange={(e)=>setStatus(e.target.value)}
className="w-full border p-3 rounded-lg"
>

<option>Pending</option>
<option>Completed</option>

</select>

<select
value={priority}
onChange={(e)=>setPriority(e.target.value)}
className="w-full border p-3 rounded-lg"
>

<option value="High">

High Priority

</option>

<option value="Medium">

Medium Priority

</option>

<option value="Low">

Low Priority

</option>

</select>

<input
type="date"
value={dueDate}
onChange={(e)=>setDueDate(e.target.value)}
className="w-full border p-3 rounded-lg"
/>

<button
className="w-full bg-blue-600 text-white py-3 rounded-lg"
>

{editId ? 'Update Task' : 'Add Task'}

</button>

</form>

</div>

{/* TASK LIST */}

<div className="bg-white shadow-xl rounded-xl p-6">

<h2 className="text-2xl font-bold mb-4">

Task List

</h2>

<p className="font-semibold mb-4">

Total Tasks:
{filteredTasks.length}

</p>

<button
onClick={()=>setTasks([])}
className="bg-red-500 text-white px-4 py-2 rounded mb-5"
>

Clear All Tasks

</button>

<div className="space-y-3 mb-5">

<input
type="text"
placeholder="Search Task..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
className="w-full border p-3 rounded-lg"
/>

<select
value={statusFilter}
onChange={(e)=>
setStatusFilter(e.target.value)
}
className="w-full border p-3 rounded-lg"
>

<option value="">

All Status

</option>

<option value="Pending">

Pending

</option>

<option value="Completed">

Completed

</option>

</select>

<select
value={priorityFilter}
onChange={(e)=>
setPriorityFilter(e.target.value)
}
className="w-full border p-3 rounded-lg"
>

<option value="">

All Priority

</option>

<option value="High">

High

</option>

<option value="Medium">

Medium

</option>

<option value="Low">

Low

</option>

</select>

<select
value={sortBy}
onChange={(e)=>
setSortBy(e.target.value)
}
className="w-full border p-3 rounded-lg"
>

<option value="">

Sort Tasks

</option>

<option value="Newest">

Newest First

</option>

<option value="Oldest">

Oldest First

</option>

<option value="DueDate">

Due Date Wise

</option>

<option value="Priority">

Priority Wise

</option>

</select>

</div>

{

filteredTasks.length===0

?

<p>No Tasks Found</p>

:

filteredTasks.map((task)=>(

<div
key={task.id}
className="border rounded-lg p-4 mb-4"
>

<h3 className="text-xl font-bold">

{task.title}

</h3>

<p>

{task.description}

</p>

<p>

Status:

<strong className="ml-2">

{task.status}

</strong>

</p>

<p className="mt-2">

Priority:

<span
className={`ml-2 text-white px-3 py-1 rounded

${task.priority==='High'

? 'bg-red-500'

: task.priority==='Medium'

? 'bg-yellow-500'

: 'bg-green-500'

}`}

>

{task.priority}

</span>

</p>

<p>

Due Date:

<strong className="ml-2">

{task.dueDate || 'N/A'}

</strong>

</p>

<p>

Created Date:

<strong className="ml-2">

{task.createdAt}

</strong>

</p>

<div className="mt-4 flex gap-3">

<button
onClick={()=>
handleEdit(task)
}
className="bg-yellow-500 text-white px-4 py-2 rounded"
>

Edit

</button>

<button
onClick={()=>
handleDelete(task.id)
}
className="bg-red-600 text-white px-4 py-2 rounded"
>

Delete

</button>

</div>

</div>

))

}

</div>

</div>

</div>

</div>

)

}

export default Dashboard;