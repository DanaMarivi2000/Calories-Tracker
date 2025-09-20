import { useContext } from "react"
import { CaloriesContextReducer } from "../context/CaloriesContext"



export const useCalories=()=>{


        const myContext=useContext(CaloriesContextReducer)
        return myContext
}