import { useEffect, useState } from "react"
import type { Dispatch } from "react"
import { categories} from "../db"
import type {ActivityType, ActivityActions, ActivityState} from "../types/index"
import {v4 as uuidv4} from 'uuid'
import { useCalories } from "../helpers/useCalories"


// type DispatchProps={
// dispatch:Dispatch<ActivityActions>,
// state:ActivityState,
// }



const Form = () => {
  

  const {state, dispatch}=useCalories()

  const initial: ActivityType={
    id:uuidv4(),
    category:1,
    activities:'',
    calories:0
  }
  
  const [activity, setActivity]=useState<ActivityType>(initial)

    useEffect(()=>{
      if(state.activeId){
        const selectedActivity=state.activities.filter(activity=>activity.id===state.activeId)[0]
        setActivity(selectedActivity)
      }
    },[state.activeId, state.activities])

    const handleChange=(e:React.ChangeEvent<HTMLSelectElement>|React.ChangeEvent<HTMLInputElement>)=>{
      
      const isNumber=["category","calories"].includes(e.target.name);
      
      setActivity({...activity,
            [e.target.name]:isNumber?+e.target.value:e.target.value
        })
    }  
  
    const isValidActivity=()=>{
      const {activities, calories}=activity
      return activities.trim()!=="" && calories>0
    }

    const submit=(e: React.FormEvent<HTMLFormElement>)=>{
      e.preventDefault();
      dispatch({type:"save-activity", payload:{newActivity:activity}})
      setActivity({...initial, id:uuidv4()})
    }
    

    return (
    <>
     <form className="space-y-5 bg-white shadow rounded-2xl p-10 flex flex-col" onSubmit={submit}>
        <div className="flex flex-col">
        <label htmlFor="categorie" className="mb-4">Categoría: </label>
        <select name="category" id="categorie" className="rounded-lg border border-slate-300 p-2 bg-white" value={activity.category} onChange={handleChange}>
            {categories.map(categorie=>(
                <option key={categorie.id} value={categorie.id} className="hover:bg-gray-400">{categorie.name}</option>
            ))}
        </select>

        </div>
        <div className="flex flex-col">
            <label htmlFor="activity" className="mb-2">Actividad: </label>
            <input type="text" id="activity" name="activities" className="border border-gray-300 rounded-lg p-1" value={activity.activities} onChange={handleChange}/>
        </div>

        <div className="flex flex-col">
            <label htmlFor="calories" className="mb-2">Calorías</label>
            <input type="text" id="calories" name="calories" className="border border-gray-300 rounded-lg p-1" value={activity.calories} onChange={handleChange}/>
        </div>
        <input type="submit" className="bg-[#f9dbbd] hover:bg-[#450920] text-white py-1 rounded-lg w-1/2 mx-auto" value={activity.category===1?"Guardar comida":"Guardar ejercicio"} disabled={!isValidActivity()} />
     </form>
    </>
  )
}

export default Form
