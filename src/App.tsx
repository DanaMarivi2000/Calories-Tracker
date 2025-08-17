import ActivityList from "./components/ActivityList"
import Form from "./components/Form"
import TotalsCalories from "./components/TotalsCalories"
import { activityReducer, initialState } from "./reducers/activity-reducer"
import { useReducer, useEffect, useMemo } from "react"


function App() {

  const [state, dispatch]=useReducer(activityReducer, initialState)
   

  const canRestartApp=()=>useMemo(()=>state.activities.length, [state.activities])

  useEffect(()=>{localStorage.setItem("Actividades", JSON.stringify(state.activities))}
    ,[state.activities])
  
  
  
  return (
    <>
      <header className="bg-[#a53860]" >
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-center text-lg font-bold text-white uppercase mx-2">Contador de calorías</h1>
         <button className="bg-[#f9dbbd] hover:bg-[#450920] rounded-lg px-1 text-white mx-2 disabled:opacity-70" onClick={()=>dispatch({type:'clear-app'})} disabled={!canRestartApp()}>Reiniciar App</button>
        </div>

      </header>
      <section className="bg-[#da627d] py-20 px-5">
        <div>
         <Form dispatch={dispatch} state={state} />
        </div>
      </section>
      <section className="bg-[#a53860] p-10 mx-auto">
      <TotalsCalories activities={state.activities}/>
      </section>
      <section className="bg-[#ffa5ab] p-10 mx-auto max-w-4xl">
        <ActivityList activities={state.activities} dispatch={dispatch}/>
      </section>
    </>
  )
}

export default App
