import type{ Totals } from "../types"
import { useMemo } from "react"
import {useCalories} from "../helpers/useCalories"

const TotalsCalories = () => {

  const {state}=useCalories()

  const consumedCalories=useMemo(()=>state.activities.reduce((total, activity)=>activity.category===1?total+activity.calories:total,0),[state.activities])
  const burnedCalories=useMemo(()=>state.activities.reduce((total, activity)=>activity.category===2?total+activity.calories:total,0),[state.activities])
  const totalCalories=useMemo(()=>consumedCalories-burnedCalories,[consumedCalories, burnedCalories])



    return (
    <>
    <div className="px-5 py-10 bg-white mt-5 mx-auto flex gap-5 justify-between items-center">
    <div>
        <h2 className="text-[#450920] text-center uppercase font-bold">Calorías Consumidas</h2>
        <p className="text-[#450920] text-center uppercase font-bold">{consumedCalories}</p>
    </div>
    <div>
      <h2 className="text-[#450920] text-center uppercase font-bold">Calorias quemadas</h2>
      <p className="text-[#450920] text-center uppercase font-bold">{burnedCalories}</p>
    </div>
    <div>
      <h2 className="text-[#450920] text-center uppercase font-bold">Total Calorias</h2>
      <p className="text-[#450920] text-center uppercase font-bold">{totalCalories}</p>
    </div>
    </div>
    </>
  )
}

export default TotalsCalories
