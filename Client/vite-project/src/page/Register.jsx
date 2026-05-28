import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {

const navigate = useNavigate();

const [name,setName] = useState('');
const [email,setEmail] = useState('');
const [password,setPassword] = useState('');

const handleRegister = async(e)=>{

e.preventDefault();

try{

await axios.post(
'http://localhost:5000/api/auth/register',
{
name,
email,
password
}
);

alert("Registration Successful");

navigate('/login');

}
catch(error){

alert(
error.response?.data?.message
);

}

};

return (

<div className="min-h-screen flex items-center justify-center">

<div className="p-8 rounded-2xl shadow-2xl w-full max-w-md border">

<h1 className="text-3xl font-bold text-center mb-6">

Create Account

</h1>

<form
onSubmit={handleRegister}
className="space-y-5"
>

<input
type="text"
placeholder="Enter Name"
value={name}
onChange={(e)=>setName(e.target.value)}
className="w-full px-4 py-3 border rounded-lg focus:outline-none"
/>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full px-4 py-3 border rounded-lg focus:outline-none"
/>

<input
type="password"
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="w-full px-4 py-3 border rounded-lg focus:outline-none"
/>

<button
type="submit"
className="w-full border py-3 rounded-lg font-semibold"
>

Register

</button>

</form>

<p className="text-center mt-5">

Already have an account?

<span
onClick={()=>navigate('/login')}
className="cursor-pointer font-semibold ml-1 underline"
>

Login

</span>

</p>

</div>

</div>

);

}

export default Register;