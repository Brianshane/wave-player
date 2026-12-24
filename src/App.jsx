import Sidebar from "./components/sidebar";
import  mainContent from "./components/mainContent";
import Player from "./components/player";

function App(){
  return(
    <div className="h-screen flex flex-col bg-black">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <mainContent />
        </div>
        <Player />
      </div>
    
  );
} export default App;