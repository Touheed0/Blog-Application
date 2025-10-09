import { useState } from "react"
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom"


//Components
import Login from "./components/account/login"
import DataProvider from "./context/dataProvider"
import Home from "./components/home/home"
import Header from "./header/header"
import CreatePost from "./create/createPost"
import DetailView from "./details/detailView"
import UpdatePost from "./create/updatePost"
import About from "./components/about/about"
import Contact from "./components/contact/contact"


const PrivateRoute = ({ isAuthenticated, ...props }) => {
  return (
    <>
      {isAuthenticated ? <><Outlet /> <Header /></> : <Navigate replace to="/login" />}
    </>
  )
}

function App() {
  const [isAuthenticated, isUserAuthenticated] = useState(false);
  return (
    <DataProvider>
      <BrowserRouter>
        <div style={{ marginTop: "64px" }}>
          <Routes>
            <Route path="/login" element={<Login isUserAuthenticated={isUserAuthenticated} />} />

            <Route path="/" element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
              <Route path="/" element={<Home />} />
            </Route>

            <Route path="/create" element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
              <Route path="/create" element={<CreatePost />} />
            </Route>

            <Route path="/details/:id" element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
              <Route path="/details/:id" element={<DetailView />} />
            </Route>

            <Route path="/update/:id" element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
              <Route path="/update/:id" element={<UpdatePost />} />
            </Route>

            <Route path="/about" element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
              <Route path="/about" element={<About />} />
            </Route>

            <Route path="/contact" element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
              <Route path="/contact" element={<Contact />} />
            </Route>

          </Routes>
        </div>
      </BrowserRouter>
    </DataProvider>
  )
}

export default App