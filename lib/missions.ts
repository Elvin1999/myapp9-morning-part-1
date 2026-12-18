import { Mission, MissionInput } from "@/types/mission";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import "server-only";

const filePath = path.join(process.cwd(), "data", "missions.json");

async function readMissions(): Promise<Mission[]> {
  try {
    const data = await readFile(filePath, "utf-8");
    return JSON.parse(data) as Mission[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function saveMissions(missions: Mission[]) {
  await mkdir(path.dirname(filePath), {
    recursive: true,
  });

  await writeFile(filePath, JSON.stringify(missions, null, 2), "utf-8");
}

export async function listMissions(){
    return await readMissions();
}

export async function getMission(id:string){
    const missions=await readMissions();

    return missions.find(
        (mission)=>mission.id===id
    );
}

export async function createMission(input:MissionInput){
    const missions=await readMissions();

    const mission:Mission={
        id:randomUUID(),
        ...input
    };

    missions.push(mission);

    await saveMissions(missions);

    return mission;
}

export async function updateMission(
    id:string,
    input:MissionInput
){
    const missions=await readMissions();

    const index=missions.findIndex(
        (mission)=>mission.id===id
    );

    if(index===-1){
        return null;
    }

    missions[index]={
        id,
        ...input
    };

    await saveMissions(missions);

    return missions[index];
}

export async function deleteMission(id:string) {
    const missions=await readMissions();

    const filtered=missions.filter(
        (mission)=>mission.id!==id
    );

    if(filtered.length===missions.length){
        return false;
    }

    await saveMissions(filtered);

    return true;
}