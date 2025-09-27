
export default function Nav () {
    let user = localStorage.getItem("user");
    user = user ? JSON.parse(user) : null;
    console.log(user);
    return (
        <>
            <nav className="bg-blue-600 text-white p-4">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Ticketing System</h1>
                <div>
                    <span className="mr-4">Hello, {user.name} [{user.role}]</span>
                    <button className="bg-red-500 px-3 py-1 rounded">Logout</button>
                </div>
            </div>
            </nav>
        </>
    );
}