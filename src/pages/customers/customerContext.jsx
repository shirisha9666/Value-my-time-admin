import { createContext, useState } from "react";


export const CustomerContext=createContext()


const CustomerComponent=({children})=>{
    const [count,setCout]=useState(0)
    return(
        <CustomerContext.Provider value={{count}}>{children}</CustomerContext.Provider>
    )
}

export default CustomerComponent