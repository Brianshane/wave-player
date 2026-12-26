import { Music,Plus } from "lucide-react"

function MainContent(){
    return(
        <main className="flex-1 bg-[#121212] text-white p-8 overflow-y-auto">
            {/*header*/}
            <header className=" mb-8">
                <h2 className="text-3xl font-bold">
                    Good evening
                </h2>
                <p className="text-gray-400 mt-2">
                    your music,your world.
                </p>
            </header>
            {/*Recently played*/}
            <section>
                <h3 className="text-xl font-bold mb-5">
                    Recently Played
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    <div className="bg-[#242424] p-4 rounded-lg hover:bg-[#303030]cursor-poiter">
                        <div classname= "bg-[#333333] h-36 rounded-lg flex items-center justify-center">
                            <Music size={50} className = "text-green-500"/>
                        </div>
                        <h4 className="font-semibold mt-4">
                            Your Music
                        </h4>
                        <p className="text-gray-400 text-sm mt-1">
                            start building your library
                        </p>
                    </div>
                    <div className="bg-[#242424] p-4 rounded-lg hover:lg flex items-center justify-center">
                        <div className="bg-[#333333] h-36 rounded- lg flex item-center justify-center">
                            <Plus size={50} className ="text-green-500"/>
                        </div>
                        <h4 className="font-semibold mt-4">
                            Add Music
                        </h4>
                        <p className="text-gray-400 text -sm mt-1">
                            import your mp3 files
                        </p>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default MainContent;