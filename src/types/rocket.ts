export interface Rocket{
    id : string;
    name:string;
    category : 'cargo'| 'explorer'| ' military ';
    level: number;
    progress: number;
    maxProgress : number;
    image : string;
    description: string;
    unlocked : boolean;
    requiredRocketId? : string;

}

export interface RocketGameState {

    rockets : Rocket[];
    energy:number;
    maxEnergy: number;
    lastEnergyUpdate:number;
    energyRegenRate:number;
    unlockedLevels:number[];
    
}