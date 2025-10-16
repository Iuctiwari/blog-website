import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import DetailView from './components/details/DetailView';
import About from './components/about/About';
import Contact from './components/contact/Contact';
import './App.css';
import Login from './components/account/Login';
import Home from './components/home/Home';
import Header from './components/header/Header';
import DataProvider from './context/DataProvider';
import CreatePost from './components/create/CreatePost';
import Update from './components/create/Update';
import FileUpload from './components/common/FileUpload';
// const PrivateRoute = ({ isAuthenticated }) => {
//   return isAuthenticated ?
//   <> <Header/>
//   <Outlet /> </>: <Navigate to="/login" />;
// };

// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   return (
//     <DataProvider>
//       <BrowserRouter>
//         {isAuthenticated && <Header />} 
//         <div style={{ marginTop: 64 }}>
//           <Routes>
//             <Route path="/login" element={<Login isUserAuthenticated={setIsAuthenticated} />} />

//             <Route path= '/' element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
//               <Route path='/' element={<Home />} />
//             </Route>
//             {/* <Route path= '/create' element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
//               <Route path='/create' element={<CreatePost />} />
//             </Route> */}
//             <Route path="/create" element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
//   <Route path="/create" element={<CreatePost />} />
// </Route>
//           </Routes> 
//         </div>
//       </BrowserRouter>
//     </DataProvider>
//   );
// }

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login isUserAuthenticated={setIsAuthenticated} />} />
          
          <Route path="/" element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
            <Route index element={<Home />} />
            <Route path="create" element={<CreatePost />} />
            <Route path="/about" element={<About />} /> 
            <Route path="/contact" element={<Contact />} />
            <Route path="upload" element={<FileUpload />} />
            <Route path="details/:id" element={<DetailView />} />
            <Route path="update/:id" element={<Update/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}



const PrivateRoute = ({ isAuthenticated }) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export default App;
