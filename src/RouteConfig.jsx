import { createBrowserRouter } from "react-router-dom";
import Root from "./RootConfig.jsx";
import Home from "./components/home-page/Home.jsx";
const router = createBrowserRouter([
    {
        path:"/",
        element:<Root/>,
        children:[
            {
                path:"/",
                element:<Home/>
            }
        ]
    }
])
export default router