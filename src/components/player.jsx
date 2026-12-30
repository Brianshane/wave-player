import{
    Play,
    Pause,
    SkipBack,
    SkipForward,
    Volume2,
    Shuffle,
    Repeat,
    Repeat1

} from "lucide-react";

function formatTime(time){
    if(!Number.isFinite(time)) return "0.00";
    const minutes = Math.floor(time/60);
    const seconds = Math.floor(time%60);
    return `${minutes}:${seconds.toString().padStart(2,"0")}`;

}
function Player({
    currentSong,
    isPlaying,
    togglePlay,
     nextSong,
    previousSong,
    currentTime,
    duration,
     onSeek,
     volume,
     onVolumeChange,
     isShuffle,
     onShuffle,
     repeatMode,
     onRepeat}){
return(
   <footer className="min-h-24 bg-black border-t border-gray-800 text-white flex items-center justify-between px-3 md:px-6 gap-2">
    {/*song infomation*/}
    <div className="flex items-center gap-3 w-1/4 min-w-0">
    <div className="w-14 h-14 bg-[#242424] rounded  overflow-hidden flex items-center juster-center shrink-0">
      {currentSong?.artworkUrl ?(
        <img
        src={currentSong.artworkUrl}
        alt={currentSong.artworkUrl}
        className="w-full h-full object-cover" />
      ):(

        <Volume2 size={24} className="text-green-500" />
      )}
    </div>
    <div className="min-w-0">
        <h4 className="font-semibold text-sm truncate">
            {currentSong?.title || "No song playing"}
            </h4>
            <p className="text-gray-400 text-xs">
                {currentSong?.artist || "select a song"}
            </p>

    </div>
    </div>
    {/*playback controls*/}
    <div className="flex flex-col item-center gap-2 w-2/4">
    <div className ="flex items-center gap-6">
       {/*shuffle*/}
       <button
       onClick={onShuffle}
       title="shuffle"
       className={isShuffle?"text-green-500":"text-gray-400"}>
        <Shuffle size={19} />
       </button>
       
       
        <button onClick={previousSong}>
            <SkipBack size ={22} />

        </button>
        {/*play/pause*/}
        <button
        onClick={togglePlay}
        className="bg-white text-black rounded-full p-2 hover:scale-105">
            {isPlaying 
            ?<Pause size={20} fill="black" />
            :<Play size={20} fill="black" />
            }
        </button>
        <button onClick={nextSong}>
            <SkipForward size={22}/>
        </button> 

        {/*repeat song*/}
        <button
        onClick={onRepeat}
        title={`repeat:${repeatMode}`}
        className={repeatMode !=="off" ? "text-green-500" : "text-gray-400"}>
            
            {repeatMode === "one"
            ?<Repeat1 size={19} />
            :<Repeat size={19} />
        }
      </button>

    </div>
    {/*progress bar*/}
    <div className = "flex items-center gap-3 w-full max-w-lg">
        <span className="text-xs text-gray-400">
            {formatTime(currentTime)}
        </span>
        <input
        type="range"
        min="0"
        max={duration ||0}
        value={Math.min(currentTime,duration || 0)}
        onChange={event=>onSeek(Number(event.target.value))}
        className="flex-1 accent-green-500 cursor-pointer" />
        <span className="text-xs text-gray-400">
            {formatTime(duration)}
        </span>
    </div>
    </div>
    {/*volume controls*/}
    <div className="hidden sm:flex items-center gap-2 w-1/4 justify-end">
    <Volume2 size={20} />
    <input
    type="range"
    min="0"
    max="1"
    step="0.01"
    value={volume}
    onChange={event=>onVolumeChange(Number(event.target.value))}
    className="w-24 accent-green-500 cursor-pointer" />
    </div>
   </footer>
);
} export default Player