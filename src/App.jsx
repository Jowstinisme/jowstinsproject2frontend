import './App.css'
import { Routes, Route } from 'react-router'
import CommonLayout from './layouts/CommonLayout'
import Homepage from './components/Homepage.jsx'
import Login from "./components/common/pages/Login/Login.jsx";
import {LoginProvider} from "./components/common/contexts/LoginContext.jsx";
import Posts from "./components/common/pages/Posts/Posts.jsx";
import IndividualPosting from "./components/common/pages/Posts/IndividualPosting.jsx";


function App() {



  return (
      <LoginProvider>
          <div>
            <Routes>
              <Route element={<CommonLayout />}>
                <Route path="/" element={<Homepage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/posts" element={<Posts />} />
                  <Route path="/posts/:postID" element={<IndividualPosting />} />
              </Route>
            </Routes>
          </div>
      </LoginProvider>
  )
}
export default App
