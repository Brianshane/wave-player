
import{useState} from "react"
import { Music, Upload, Play,Heart,Plus,Trash2,Search } from "lucide-react";

function MainContent({ 
  songs, 
  onImport, 
  onPlay, 
  currentIndex, 
  playlists,
  onCreatePlaylist,
  onDeletePlaylist,
  onAddToPlaylist,
  likedSongs,
  onToggleLike,
  recentlyPlayed
  }) {
    const[searchQuery,setSearchQuerry] = useState("");
    const[activeView, setActiveView]= useState("all");
    const [selectedPLaylist,setSelectedPlaylist]= useState(null);

    //prepare the song list
    let visibleSongs = songs.map((song,index)=>({
      ...song,
      originalIndex:index
    }));

    //show liked songs
    if(activeView ==="liked"){
      visibleSongs=visibleSongs.filter(song=>likedSongs.includes(song.id)
    );
    }

    //show recently played
    if(activeView ==="recent"){
      visibleSongs.sort((a,b)=>
      recentlyPlayed.indexOf(a.id) - 
    recentlyPlayed.indexof(b.id)
  );

  visibleSongs = visibleSongs.filter(song =>
    recentlyPlayed.includes(song.id)
  );
    }

    //show selected playlist
    if (activeView ==="playlist"&& selectedPLaylist){
      const playlist = playlists.find(
        item =>item.id === selectedPLaylist
      );
      visibleSongs=visibleSongs.filter(song=>
        playlist?.songIds.includes(song.id)
      );
    }
    //search by title or atist
    visibleSongs = visibleSongs.filter(song =>
      `${song.title} ${song.artists}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
    );

  return (
    <main className="flex-1 bg-[#121212] text-white p-8 overflow-y-auto">
       {/*Header*/}
      <header className="mb-8">
        <h2 className="text-3xl font-bold">
          Good evening
        </h2>

        <p className="text-gray-400 mt-2">
          Your music, your world.
        </p>
      </header>
     {/*search */}
     <div className="flex items-center gap-3 bg-[#242424] rounded-full px-4 py-3 mb-8 max-w-md">
      <Search size={20} className="text-gray-400" />
      <input
      type="text"
      placeholder ="search songs or artiste.."
      value={searchQuery}
      onChange={event =>
        setSearchQuerry(event.target.value)
      }
      className="bg-transparent outline-none text-white w-full"
      />
     </div>
     {/*navigation*/}
     <div className="flex flex-wrap gap-3 mb-8">
      <button
      onClick={()=>setActiveView("all")}
        className={`px-5 py-5 rounded-full ${
          activeView ==="all"
          ? "bg-white text-black"
          :"bg-[#242424] text-white"
        }`}
        >
        all songs
        </button>
        <button
        onClick={()=>setActiveView("liked")}
        className={`px-5 py-2 rounded-full ${
          activeView === "liked"
          ? "big-white text-black"
          :"bg-[#242424] text-white"
        }`}>
          Liked Songs
        </button>
     
     <button
     onClick={()=>setActiveView("recent")}
     className={`px-5 py-5 rounded-full ${
      activeView ==="recent"
      ? "bg-white text-black"
      : "bg-white text-black" 
    }`
     }>
      recently played
     </button>
       </div> 

       {/*playlist management*/}
       <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">
            your playlists
          </h3>
          <button
          onClick={onCreatePlaylist}
          className="flex items-center gap-2 bg-green-500 text-black px-4 py-2 rounded-ful font-semibold hover:bg-green-400"
          >
            <Plus size={18} />
            create playlist
          </button>
        </div>
        <div className="flex flex-wrap gap-3">
          {playlists.map(playlist =>(
            <div
            key={playlist.id}
            className="flex items-center gap-2 bg-[#242424] rounded-lg p-3">
              <button
                onClick={()=>{
                  setSelectedPlaylist(playlist.id);
                  setActiveView("playlist");
                }}
                  
                  className="font-medium hover:text-green-500" 
                  >
                    {playlist.name}
                    <span className="text-gray-400 text-xs ml-2">
                      {playlist.songIds.length}
                    </span>
              </button>
              <button
              onClick={()=> onDeletePlaylist(playlist.id)}
              title="Delete playlist"
              className="text-gray-400 hover:text-red-500"
              >
                <Trash2 size={16}/>
              </button>
           </div>
        
          ))}
          {playlists.length === 0 &&(
            <p className="text-gray-400 text-sm">
              you haven't created any playlists yet.
            </p>
          )}
          </div>

       </section>
      {/* Import music */}
      <section className="mb-">

        <label className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-black font-semibold px-5 py-3 rounded-full cursor-pointer">

          <Upload size={20} />

          Add Music

          <input
            type="file"
            accept="audio/*"
            multiple
            hidden
            onChange={onImport}
          />

        </label>

      </section>


      {/* Music library */}
      <section>

        <h3 className="text-xl font-bold mb-5">
          {activeView === "liked"
          ?"liked songs"
          :activeView === "recent"
          ? "recently played"
          :activeView === "playlist" 
          ?playlists.find(p=>p.id === selectedPLaylist)?.name || "playlist"
          : "Your music"
          }
          <span className="text-gray-400 text-sm ml-2">
            ({visibleSongs.length})
          </span>

        </h3>


        {visibleSongs.length === 0 ? (

          <div className="bg-[#242424] rounded-xl p-10 text-center">

            <Music
              size={45}
              className="mx-auto text-green-500 mb-4"
            />

            <h4 className="text-lg font-semibold">
              no songs found
            </h4>

            <p className="text-gray-400 mt-2">
              Import music or try another search.
            </p>

          </div>

        ) : (

          <div className="flex flex-col gap-2">

            {visibleSongs.map(song => (

              <div
                key={song.id}
                onClick={() => onPlay(song.originalIndex)}
                className="flex items-center justify-between  gap-3 p-3 rounded-lg cursor-pointer hover:bg-[#303030]" 
                  >
                    
                    {/*song information*/}
                <div className="flex items-center gap-4" min-w-0>
                  {song.artworkUrl ?(
                    <img
                    src={song.artworkUrl}
                    alt={song.title}
                    className="w-12 h-12 rounded object-cover" />

                  ):(
                  <Music
                    size={24}
                    className="text-green-500"
                  />
                  )}

                  <div>
                    <h4 className={`font-semibold ${
                      currentIndex === song.originalIndex
                        ? "text-green-500"
                        : "text-white"
                    }`}>
                      {song.title}
                    </h4>

                    <p className="text-gray-400 text-sm">
                      {song.artist}
                    </p>
                  </div>

                </div>
                {/*song actions */}
                <div className="flex items-center gap-4">
                  <button
                  onClick={event=>{
                    event.stopPropagation();
                    onToggleLike(song.id);
                  }}
                  title="likes song"
                  className={likedSongs.includes(song.id) 
                    ?"text-green-500"
                    :"text-gray-400 hover:text-while"
                  }>
                    <Heart 
                    size={20}
                    fill={
                      likedSongs.includes(song.id)
                      ? "currentColor"
                      :"none"
                    } 
                    />
                  </button>
                  {/*add to playlist */}
                  <select 
                  value=""
                  onClick={event =>event.stopPropagation()}
                  onChange={event =>{
                    if(event.target.value){
                      onAddToPlaylist(
                        event.target.value,
                        song.id
                      );
                    }
                  }}
                  className="bg-[#242424] text-gray-300 text-xs p-2 rounded max-w-28" 
                  >
                    <option value="">
                   +playlist
                   </option>
                   {playlists.map(playlist =>(
                    <option
                    key={playlist.id}
                    value={playlist.id}>
                      {playlist.name}
                    </option>
                   ))}
                   </select>

                <button
                  onClick={event => {
                    event.stopPropagation();
                    onPlay(song.originalIndex);
                  }}
                  className="text-green-500 "
                >
                  <Play size={21} fill="currentColor" />
                </button>

              </div>
             </div>
            ))}

          </div>

        )}

      </section>

    </main>
  );
}

export default MainContent;
