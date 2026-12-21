  import {
  createRoutesFromElements,
  createBrowserRouter,
  Route,
  RouterProvider,
} from "react-router-dom";
import Registation from "./pages/Registation";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TeamRequest from "./pages/TeamRequest";
import MyProject from "./pages/MyProject";
import TeamMember from "./pages/TeamMember";
import Profile from "./pages/Profile";
import RootLayout from "./components/RootLayout";
import Error from "./pages/Error";

const router = createBrowserRouter(
  createRoutesFromElements(
   <>
    <Route path="/" element={<Registation />}></Route>
    <Route path="/login" element={<Login />}></Route>
    <Route path="/*" element={<Error />}></Route>


    <Route path="/home" element={<RootLayout />}>
        <Route path="dashboard" element={<Dashboard />}></Route>
        <Route path="myproject" element={<MyProject />}></Route>
        <Route path="teammember" element={<TeamMember />}></Route>
        <Route path="teamrequest" element={<TeamRequest />}></Route>
        <Route path="profile" element={<Profile />}></Route>
        

    </Route>
    
    
   </>
  )
);
const App = () => {
  return (
      <RouterProvider router={router} />
  )
}

export default App