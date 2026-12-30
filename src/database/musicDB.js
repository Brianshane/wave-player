import { openDB }   from "idb";
const DB_NAME ="WavePlayerDB";
const STORE_NAME ="songs";

export const dbPromise = openDB(DB_NAME,1,{
    upgrade(db){
        if(!db.objectStoreNames.contains(STORE_NAME)){
            db.createObjectStore(STORE_NAME,{
                keyPath:"id"
            });
        }
    }
});

export async function saveSong(song){
    const db = await dbPromise;
    await db.put(STORE_NAME,song);
}
export async function getAllSongs(){
    const db = await dbPromise;
    return db.getAll(STORE_NAME);
}

export async function deleteSong(id){
    const db = await dbPromise;
    await db.delete(STORE_NAME, id);
}