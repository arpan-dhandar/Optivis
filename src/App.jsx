import Navbar from './components/Navbar';
import CollectionPage from './pages/CollectionPage';
import HomePage from './pages/HomePage'
import { Routes,Route } from "react-router-dom";
 import { ToastContainer, toast } from 'react-toastify';


const App = () => {
  return (
    <div className="w-full min-h-screen text-white bg-gray-950">
    < Navbar/>
    
    <Routes>
      <Route path='/' element={<HomePage />} />
 <Route path='/collection' element={<CollectionPage />} />
    </Routes>

        <ToastContainer />
    </div>
  );
};

export default App;
