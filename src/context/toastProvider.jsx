import { createContext, useContext, useState } from "react";
import MySnackbar from "../MySnackbar";

const ToastContext = createContext({});

export const ToastProvider= ({children})=>{

      const [open, setOpen] = useState(false);
      
      const [message, setMessage] = useState();
      
    function showhidetoast(msg) {
      setMessage(msg);
      setOpen(true);
    
      setTimeout(() => {
        setOpen(false);
      }, 2000);
    }


    return (

        <ToastContext.Provider value={{ showhidetoast }}>
            {children}
            <MySnackbar message={message} open={open} />
        </ToastContext.Provider>

    );
    


}



export function useToast(){
    const ctx = useContext(ToastContext);
    if(!ctx) throw new Error("useToast must be used inside Toast Provider");
    return ctx;

}


