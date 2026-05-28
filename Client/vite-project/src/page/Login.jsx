import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {

const navigate = useNavigate();

const [email,setEmail] = useState('');
const [password,setPassword] = useState('');

const handleLogin = async(e)=>{

e.preventDefault();

try{

const response = await axios.post(
'http://localhost:5000/api/auth/login',
{
email,
password
}
);

localStorage.setItem(
'token',
response.data.token
);

alert("Login Successful");

navigate('/dashboard');

}
catch(error){

alert(
error.response?.data?.message
);

}

};

return (

<div className="min-h-screen flex items-center justify-center">

<div className="w-full max-w-md p-8 rounded-2xl shadow-2xl border">

<h1 className="text-3xl font-bold text-center mb-2">

Welcome Back

</h1>

<p className="text-center text-gray-500 mb-6">

Login to your account

</p>

<form
onSubmit={handleLogin}
className="space-y-5"
>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
/>

<input
type="password"
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
/>

<button
type="submit"
className="w-full py-3 border rounded-lg font-semibold hover:shadow-lg transition duration-300"
>

Login

</button>

</form>

<p className="text-center mt-5">

Don't have an account?

<span
onClick={()=>navigate('/register')}
className="cursor-pointer font-semibold ml-1 underline"
>

Register

</span>

</p>

</div>

</div>

)

}

export default Login;