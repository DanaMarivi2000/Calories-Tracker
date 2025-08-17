import type {ActivityState} from "../types/index"
import type { ActivityActions, ActivityType } from "../types/index"

const localStorageActivities=():ActivityType[]=>{
    const activities=localStorage.getItem("Actividades")
    return activities?JSON.parse(activities):[]
}


export const initialState:ActivityState={
    activities:localStorageActivities(), 
    activeId:""
}

export const activityReducer=(state:ActivityState=initialState, action:ActivityActions)=>{




    
    if(action.type==='save-activity'){

        const activityExists=state.activities.find(activity=>activity.id===state.activeId)
        if(activityExists){
            const activitiesUpdated=state.activities.map(activity=>activity.id===state.activeId?action.payload.newActivity:activity)
            return{
                ...state,
                activities:activitiesUpdated,
                activeId:""
            }

        }else{

            return{
                ...state,
                activities:[...state.activities, action.payload.newActivity]
            }
        }


    }

    if(action.type==="set-activity"){
        return{
                ...state,
                activeId:action.payload.id
        
            }
    }

    if(action.type==="delete-activity"){
        const activityExists=state.activities.find(activity=>activity.id===action.payload.id)
        if(activityExists){
            const activities=state.activities.filter(activity=>activity.id!==action.payload.id)
            return{
                ...state,
                activities,
            }
        }
    }

    if(action.type==="clear-app"){
        return{
            activeId:"",
            activities:[]
        }
    }

    return state


}