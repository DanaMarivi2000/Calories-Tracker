
export type ActivityType={
  id:string,
  category:number,
  activities:string,
  calories:number,
}


export type ActivityState={
  activities: ActivityType[],
  activeId:ActivityType["id"]
}


export type ActivityCategory={
  id:number,
  name:string
}


export type Totals={
  activities:ActivityType[]
}



export type ActivityActions={type:"save-activity", payload:{newActivity: ActivityType}} |
{type:"set-activity", payload:{id:ActivityType["id"]}} |
{type:"delete-activity", payload:{id:ActivityType["id"]}} |
{type:"clear-app"}
