import { createContext, useReducer } from "react"
import { activityReducer, initialState } from "../reducers/activity-reducer";
import type { ActivityState, ActivityActions} from "../types";
import type {Dispatch, ReactNode} from "react"

type CaloriesContextReducerProps={
    state: ActivityState,
    dispatch: Dispatch<ActivityActions>
}

type ChildrenProps={
    children:ReactNode
}

export const CaloriesContextReducer=createContext<CaloriesContextReducerProps>({} as CaloriesContextReducerProps)

const CaloriesContext = ({children}:ChildrenProps) => {
    const [state, dispatch]=useReducer(activityReducer, initialState)

  return (
    <CaloriesContextReducer.Provider value={{state, dispatch}}>
        {children}
    </CaloriesContextReducer.Provider>
  )
}

export default CaloriesContext
