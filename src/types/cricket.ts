export type MatchFormat = "Test" | "ODI" | "T20" | "T10";
export type ShotType = "Drive" | "Pull" | "Cut" | "Sweep" | "Flick" | "Defence" | "Other";
export type Delivery = { id:string; innings:number; over:number; ball:number; batter:string; bowler:string; runs:number; shotType:ShotType; x:number; y:number; isWicket:boolean; createdAt:number };
export type MatchState = { id:string; format:MatchFormat; homeTeam:string; awayTeam:string; battingTeam:string; innings:number; striker:string; nonStriker:string; bowler:string; status:"setup"|"live"|"completed"; updatedAt:number };
