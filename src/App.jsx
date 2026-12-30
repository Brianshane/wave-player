import { useState,useRef,useEffect } from "react";
import { saveSong,getAllSongs,deleteSong } from "./database/musicDB";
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
//clean up temporary audio URLS in memory after the app closes
const songsRef =useRef([]);
//get currently slected song 
const currentSong = songs[currentIndex] ||null

//ensuring the local storage loads safer
function getSavedData(key) {
  try {
    const savedData = localStorage.getItem(key);

    if (!savedData || savedData === "undefined") {
      return [];
    }

    const parsedData = JSON.parse(savedData);

    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    console.error(`Error loading ${key}:`, error);
    return [];
  }
}



const [playlists, setPlaylists] = useState(() =>
  getSavedData("wavePlaylists")
);

const [likedSongs, setLikedSongs] = useState(() =>
  getSavedData("waveLikedSongs")
);

const [recentlyPlayed, setRecentlyPlayed] = useState(() =>
  getSavedData("waveRecentlyPlayed")
);
const [isLibraryLoaded,setIsLibraryLoaded] = useState(false);
useEffect(()=>{
  async function loadLibrary(){
    try{
      const savedSongs= await getAllSongs();
      const songWithUrls =savedSongs.map(song =>({
        ...song,
        url:URL.createObjectURL(song.file),
        artworkUrl:song.artworkBlob
        ? URL.createObjectURL(song.artworkBlob)
        :null
      }));
      setSongs(songWithUrls);
    }
    catch(error){
      console.error("Could not load music library",error);
    }
    finally{
      setIsLibraryLoaded(true);
    }
  }
  loadLibrary();

},[]);

useEffect(()=>{
  songsRef.current = songs;
},[songs]);

useEffect(()=>{
  return ()=>{
    songsRef.current.forEach(song=>{
      URL.revokeObjectURL(song.url);

      if(song.artworkUrl){
        URL.revokeObjectURL(song.artworkUrl);
      }
    });
  };
},[]);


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

function getSongMetadata(file){
  return new Promise(resolve =>{
    jsmediatags.read(file,{
      onSuccess:result=>{
        const tags =result.tags;
        const picture =tags.picture;

        let artworkBlob=null;

        if (picture){
          artworkBlob= new Blob(
            [new Uint8Array(picture.data)],
            {type:picture.format}
          );
        }
        resolve({
          title:tags.title || file.name.replace(/\.[^/.]+$/,""),
          artist:tags.artist ||"unknown Artists",
          album:tags.album ||"unkwon album",
          artworkBlob
        });
      },
    
    onError:()=>{
      resolve({
        title:file.name.replace(/\.[^/.]+$/,""),
        artist:"unknown artist",
        album:"unknown Album",
        artworkBlob:null
      });
    }
  });
});
}

//import music files
async function handleImport(event){
  const files =Array.from(event.target.files);
  event.target.value ="";
  const audioFiles = files.filter(file =>file.type.startsWith("audio/") ||
/\.(mp3|wav|ogg|m4a|flac)$/i.test(file.name)
);
try{
const importedSongs =await Promise.all(
audioFiles.map(async file =>{
  const metadata = await getSongMetadata(file);
  return { 
  id:crypto.randomUUID(),
  ...metadata,
  file,
  url:URL.createObjectURL(file),
  artworkUrl:metadata.artworkBlob
  ?URL.createObjectURL(metadata.artworkBlob)
  :null
  };
  })
);
await Promise.all(
importedSongs.map(song=>{
  const {
  url,
  artworkUrl,
  ...storedSong}=song;
  return saveSong(storedSong);
})
  );
  setSongs(previous =>[
    ...previous,
    ...importedSongs
    ]);
} catch(error){
 console.error("could not import music",error);
 alert("something went wrong while importing your music");
}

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
      <div className="flex flex-1 min-h-0 overflow-hidden">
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