
import { Music, Upload, Play } from "lucide-react";

function MainContent({ songs, onImport, onPlay, currentIndex }) {

  return (
    <main className="flex-1 bg-[#121212] text-white p-8 overflow-y-auto">

      <header className="mb-8">
        <h2 className="text-3xl font-bold">
          Good evening
        </h2>

        <p className="text-gray-400 mt-2">
          Your music, your world.
        </p>
      </header>

      {/* Import music */}
      <section className="mb-10">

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
          Your Music ({songs.length})
        </h3>

        {songs.length === 0 ? (

          <div className="bg-[#242424] rounded-xl p-10 text-center">

            <Music
              size={50}
              className="mx-auto text-green-500 mb-4"
            />

            <h4 className="text-lg font-semibold">
              Your library is empty
            </h4>

            <p className="text-gray-400 mt-2">
              Import some MP3 files to get started.
            </p>

          </div>

        ) : (

          <div className="flex flex-col gap-2">

            {songs.map((song, index) => (

              <div
                key={song.id}
                onClick={() => onPlay(index)}
                className={`flex items-center justify-between p-4 rounded-lg cursor-pointer hover:bg-[#303030] ${
                  currentIndex === index
                    ? "bg-[#282828]"
                    : ""
                }`}
              >

                <div className="flex items-center gap-4">
                  {song.artwork?(
                    <img
                    src={song.artwork}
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
                      currentIndex === index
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

                <button
                  onClick={event => {
                    event.stopPropagation();
                    onPlay(index);
                  }}
                  className="text-green-500 hover:scale-110"
                >
                  <Play size={22} fill="currentColor" />
                </button>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  );
}

export default MainContent;
