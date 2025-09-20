import type { ActivityCategory, ActivityState, ActivityActions } from '../types'
import { categories } from '../db'
import { useMemo} from 'react'
import type {Dispatch} from 'react'
import {PencilSquareIcon, TrashIcon} from '@heroicons/react/24/outline'
import {useCalories} from "../helpers/useCalories"





// type ActivityListProps={
//     activities:ActivityState["activities"],
//     dispatch:Dispatch<ActivityActions>
// }



const ActivityList = () => {

  const {state, dispatch}=useCalories()

  const categoryName=useMemo(()=>(categoria:ActivityCategory["id"])=>categories.map(category=>category.id===categoria?category.name:"")
  ,[state.activities])

  return (
    <>
    {state.activities.length?state.activities.map(activity=>(
          <div key={activity.id} className='px-5 py-10 bg-white mt-5 flex justify-between'>
            <div className="space-y-2 relative">
              <p className={`absolute -top-8 -left-8 px-10 py-2 text-white uppercase font-bold ${activity.category===1?'bg-[#da627d]':'bg-[#a53860]'}`}>{categoryName(+activity.category)}</p>
              <p className='text-2xl font-bold pt-5 text-[#450920]'>{activity.activities}</p>
              <p className='font-black text-4xl text-[#f9dbbd]'>{activity.calories} <span>Calorias</span></p>
            </div>
            <div className="flex justify-around gap-5 items-center">
              <button onClick={()=>dispatch({type:'set-activity',payload:{id:activity.id}})}>
               <PencilSquareIcon className="h-8 w-8 text-[#450920]"/>
              </button>
              <button onClick={()=>dispatch({type:'delete-activity',payload:{id:activity.id}})}>
                <TrashIcon className='h-8 w-8 text-[#450920]'/>
              </button>
            </div>
          </div>
        )):(<div className='px-5 py-10 bg-white mt-5 mx-auto'>
          <h1 className='text-[#450920] text-center text-2xl'>No hay actividades</h1>
          </div>)}
    </>
  )
}

export default ActivityList
