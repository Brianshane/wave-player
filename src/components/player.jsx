import{Play,
    SkipBack,
    SkipForward,
    Volume2,
    Shuffle,
    Repeat
} from "lucide-react";
function Player(){
return(
    <footer className="h-24 bg-black border -t border-gray-800 text-white flex items-center justify-between px-6">
        {/*song information*/}
        <div className="flex item-center gap-3 w-1/4">
        <div className="w-14 h-14 bg-[#242424] rounded flex items-center justify-center">
            <Play size = {24}className="text-green-500" />

        </div>
        <div>
            <h4 className="font-semibold text-sm">no song playing</h4>
            <p className="text-gray-400 text-xs">
                select a song to begin
            </p>
        </div>
        </div>
        {/*playback Controls*/}
        <div className="flex flex-col items-center gap-2 w-2/4">
        <div className="flex items-center gap-6">
            <Shuffle size ={18} className="text-gray-400 cursor-pointer" />
            <SkipBack size= {22} className="cursor-pointer"/>
            <button className="bg-white text-black rounded-full p-2">
                <Play size= {20} fill= "black "/>
            
            </button>
            <SkipForward size ={22} className="cursor-pointer"/>
            <Repeat size ={18} className="text-gray-400 cursor-pointer" />

        </div>
        {/*progress bar*/}
        <div className="flex items-centre gap-3 w-full max-w-lg">
            <span className="text-xs text-gray-400">0:00</span>
            <div className="h-1 bg-gray-600rounded-full flex-1">
                <div className="h-1 bg-green-500 rounded-full w-0"></div></div>

            </div>
            <span classname="text-xs text-gray-400">0:00</span>
        </div>
        {/*volume*/}
        <div className="flex items-center gap-3 w-1/4 justify-end">
        <Volume2 size={20}/>
        <div className="w-24 h-1 bg-gray-600 rounded-full"></div>
        </div>
    </footer>
);
} export default Player