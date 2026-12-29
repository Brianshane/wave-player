import { useState,useRef,useEffect } from "react";
import Sidebar from "./components/sidebar";
import MainContent from "./components/mainContent";
import Player from "./components/player";
import jsmediatags from "jsmediatags";
function App(){
  //stores all imporrted music
  const[songs,setSongs] = useState([]);
//store the index of the currently selected song
  const[currentIndex,setCurrentIndex] = useState(0);
//tracks whether the music is playing
const[isPlaying,setIsPlaying] =  useState(false)
const [volume, setVolume]=useState(0.7);
const[isShuffle,setIsShuffle] = useState(false);
const[repeatMode,setRepeatMode] = useState("off")
//track playback time
const[duration,setDuration] = useState(0);
const[currentTime,setCurrentTime] = useState(0);

//gives us access to the actual audio element
const audioRef = useRef(null);
//get currently slected song 
const currentSong = songs[currentIndex] ||null
const[playlists,setPlaylists]= useState(()=>{
  return JSON.parse(localStorage.getItem("wavePlaylist")||"[]");
});
const[likedSongs,setLikedSongs] = useState(()=>{
  return JSON.parse(localStorage.getItem("waveLikedSongs")||"[]");
});
const[recentlyPlayed,setRecentlyPlayed] = useState(()=>{
  return JSON.parse(localStorage.getItem("waveRecentlyPlayed")||"[]");
});

useEffect(()=>{
  localStorage.setItem(
    "wavePlaylists",
    JSON.stringify(playlists)
  );
},[playlists]);
useEffect(()=>{
  localStorage.setItem("waveLikedSongs",
    JSON.stringify(likedSongs)
  );
},[likedSongs])
useEffect(()=>{
  localStorage.setItem(
    "waveRecentlyPlayed",
    JSON.stringify(recentlyPlayed)
  );
},[recentlyPlayed])
 
function createPlaylist(){
  const name = prompt("enter playlist name:");

  if(!name ||!name.trim()) return;
  const newPlaylist ={
    id:crypto.randomUUID(),
    name:name.trim(),
    songIds:[]
  };
  setPlaylists(previous =>[
    ...previous,
    newPlaylist
  ]);
}  

//aading a song to the playlist
function addSongToPlaylist(playlistId,songId){
  setPlaylists(previous=>
    previous.map(playlist => {
      if(playlist.id !== playlistId){
        return playlist;
      }
      if(playlist.songIds.includes(songId)){
        return playlist;
      }
      return{
        ...playlist,
        songIds:[...playlist.songIds,songId]
      };
    })
  );
}
//adding song to like
function toggleLike(songId){
  setLikedSongs(previous =>{
    if (previous.includes(songId)){
      return previous.filter(id => id!== songId);
    }
    return[...previous,songId];
  });
}

//deleting a playlist
function deletePLaylist(playlistId){
  setPlaylists(previous => 
    previous.filter(
      playlist =>playlist.id !== playlistId
    )
  );
}
//tracked recently played songs
function playSong(index){
  setCurrentIndex(index);
  setIsPlaying(true);

  const songId = songs[index].id;

  setRecentlyPlayed(previous =>[
    songId,
    ...previous.filter(id =>id !==songId)
  ].slice(0,10));
}

function getArtwork(file){
  return new Promise(resolve=>{
jsmediatags.read(file,{
  onSuccess:result =>{
    const picture= result.tags.picture;

    if(!picture){
      resolve(null);
      return;
    }
    const imageBlob = new Blob(
      [new Uint8Array(picture.data)],
      {type:picture.formart}
    );
    resolve(URL.createObjectURL(imageBlob));
  },
  onError:()=>resolve(null)
})
  });
}

//import music files
async function handleImport(event){
  const files =Array.from(event.target.files);
const importedSongs = await Promise.all(
  files
.filter(file =>file.type.startsWith("audio/"))
.map(async file =>({
  id:`${file.name}-${file.size}-${file.lastModified}`,
  title: file.name.replace(/\.[^/.]+$/,""),
  artist:"unkown Artists",
  url:URL.createObjectURL(file),
  artWork:await getArtwork(file),
  file:file
}))
);
setSongs(previousSongs =>[
  ...previousSongs, 
  ...importedSongs
]);
  event.target.value = "";

}

//play or pause
function togglePlay(){
  if(!currentSong && songs.length >0){
    setCurrentIndex(0);
    setIsPlaying(true);
    return;
  }
  setIsPlaying(previous => !previous);
}
//play next song
function nextSong(){
  if (songs.length === 0) return;
  if(isShuffle && songs.length>1){
    let randomIndex;

    do{
      randomIndex = Math.floor(Math.random()*songs.length);
    }while(randomIndex===currentIndex)
    setCurrentIndex(randomIndex);
  }else{
    if (repeatMode==="off" && currentIndex === songs.length-1){
      setIsPlaying(false);
      return;
    }
    setCurrentIndex(previous =>
      (previous+1)%songs.length);
  }
  setIsPlaying(true);
}
//play previous song
function previousSong(){
  if (songs.length ===0) return;
  if(currentTime>3){
    audioRef.current.currentTime = 0;
    return;
  }
  setCurrentIndex(previous =>(previous -1 + songs.length)% songs.length);
  setIsPlaying(true);
}
  //controll  the audio element
  useEffect(()=>{
  const audio =audioRef.current;
  if (!audio) return;
  if(!currentSong){
    audio.pause();
    audio.removeAttribute("src");
    setCurrentTime(0);
    setDuration(0);
    return;
  }
  if(audio.getAttribute("src") !== currentSong.url){
    audio.src = currentSong.url;
    audio.load();
  }
  if (isPlaying){
    audio.play().catch(error =>{
      console.error("playbackfailed",error);

    });
  }else{
    audio.pause();
  }
},[currentSong,isPlaying]);

useEffect(()=>{
  if(audioRef.current){
    audioRef.current.volume =volume;
  }
},[volume]);

useEffect(()=>{
  if(audioRef.current){
    audioRef.current.loop = repeatMode === "one";

  }
},[repeatMode]);
  return(
    <div className="h-screen flex flex-col bg-black">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <MainContent
        songs={songs}
        onImport ={handleImport}
        onPlay={playSong}
        currentIndex={currentIndex}
        playlists={playlists}
        onCreatePlaylist={createPlaylist}
        onDeletePlaylist={deletePLaylist}
        onAddToPlaylist={addSongToPlaylist}

        likedSongs={likedSongs}
        onToggleLike={toggleLike}

        recentlyPlayed={recentlyPlayed}
        
        />
        </div>
        <Player 
        currentSong={currentSong}
        isPlaying ={isPlaying}
        togglePlay ={togglePlay}
        nextSong ={nextSong}
        previousSong ={previousSong}
        currentTime = {currentTime}
        duration = {duration}
        volume={volume}
        onVolumeChange={setVolume}
        isShuffle={isShuffle}
        onShuffle={() =>setIsShuffle(previous => !previous)}
        repeatMode={repeatMode}
        onRepeat={()=>{
          setRepeatMode(previous=>{
            if (previous ==="off") return "all";
            if(previous === "all") return "one";
            return "off";
          });
        }}
        onSeek = {value =>{
          if(audioRef.current){
            audioRef.current.currentTime = value;
          }
        }}
        />
        <audio 
        ref ={audioRef}
        onTimeUpdate={event =>
          setCurrentTime(event.target.currentTime)
        }
        onLoadedMetadata={event => setDuration(event.target.duration)}
        onEnded={nextSong}
        />
      </div>
    
  );
} export default App;