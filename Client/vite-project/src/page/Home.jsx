function Home() {

return (

<div className="min-h-screen bg-gray-100 flex items-center justify-center">

<div className="text-center bg-white shadow-xl rounded-xl p-10 max-w-3xl">

<h1 className="text-5xl font-bold text-blue-600 mb-6">

WELCOME TO TASK MANAGEMENT SYSTEM

</h1>

<p className="text-gray-600 text-lg mb-6">

Manage your daily tasks easily, stay organized,
and improve your productivity.

</p>

<button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">

Get Started

</button>

<div className="grid md:grid-cols-3 gap-5 mt-10">

<div className="bg-blue-100 p-5 rounded-lg">

<h2 className="text-xl font-bold text-blue-700">

Add Tasks

</h2>

<p className="text-gray-600">

Create and organize new tasks.

</p>

</div>

<div className="bg-green-100 p-5 rounded-lg">

<h2 className="text-xl font-bold text-green-700">

Track Progress

</h2>

<p className="text-gray-600">

Monitor completed and pending tasks.

</p>

</div>

<div className="bg-purple-100 p-5 rounded-lg">

<h2 className="text-xl font-bold text-purple-700">

Stay Productive

</h2>

<p className="text-gray-600">

Focus on goals and finish work faster.

</p>

</div>

</div>

</div>

</div>

)

}

export default Home;