import { createBrowserRouter } from "react-router-dom";
import Root from "./RootConfig.jsx";

const router = createBrowserRouter([
    {
        path:"/",
        element:<Root/>,
        children:[
            {
                path:"/home",
                element:<Home/>
            }
        ]
    }
])
export default router