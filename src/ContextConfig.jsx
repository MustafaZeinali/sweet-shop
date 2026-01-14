import { createContext , useContext } from "react";

export const ContextRoute = createContext();

const ContextProvider = ({children})=>{

    return(
        <ContextRoute.Provider value={{}}>
            {children}
        </ContextRoute.Provider>
    )
}
export default ContextProvider