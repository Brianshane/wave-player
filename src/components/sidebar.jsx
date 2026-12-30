import {Home,Search,Library,Plus,Heart} from "lucide-react"
function Sidebar (){
    return(
        <aside className="hidden md:flex w-64 shrink-0 bg-black text-gray-300 p-6 flex-col gap-8">
            {/*application logo */}
            <h1 className="text-2xl font-bold text-green-500">wavePlayer

            </h1>
            {/*navigation*/}
            <nav className="flex flex-ol gap-5">
                <div className="flex items-center gap-3 cursor-pointer hover:text-white">
                    <Home size={22} />
                    <span>Home</span>
                </div>
                <div className=""flex items-center gap-3 cursor-pointer hover:text-white>
                    <Search size={22} />
                    <span>search</span>
                </div>
                <div className ="flax items-center gap-3 cursor -pointer hover:text-white">
                    <Library size ={22} />
                    <span>Your Library</span>

                </div>

            </nav>
            {/*Library actions*/}
            <div className="flex flex-col gap-5 mt-4">
                <div className="flex items-center gap-3 cursor-ponter hover:text-white">
                    <Plus size={22} />
                    <span>Create playlist</span>
            </div>
            <div className="flex items-center gap-3 cursor-pointer hover:text-white">
                <Heart size={22} />
                <span>Liked songs</span>
            </div>
            </div>
        </aside>
    );
}
export default Sidebar;