import { json } from 'stream/consumers';
import { RocketGameState } from '../types/rocket';

const STORAGE_KEY = 'rocket-game-state';

export const rocketStorage ={
    loadGameState() :RocketGameState | null{
        try{
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : null;

        } catch{
            return null;
        }

    },
    saveGameState(state:RocketGameState)
    {
        try{
             localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

        }catch{
            return null
        }
    },
    clearGameState() {
        localStorage.removeItem(STORAGE_KEY)
    },
};