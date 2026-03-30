// import {useState} from 'react'
// import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
// import Navbar from './Components/Navbar'
// import Home from './Components/Home'
// import ChooseUs from './Components/ChooseUs'
// import Application from './Components/Application'
// import Services from './Components/Services'
// import Protfolio from './Components/Protfolio'
// import Footer from './Components/Footer'
// import BookNow from './assets/Pages/BookNow'
// import AboutUs from './assets/Pages/AboutUs'
// import FAQ from './Components/FAQ'
// import Contact from './assets/Pages/Contact'

// import './App.css'
// import DrivingSchoolBlog from './assets/Pages/DrivingSchoolBlog'
// import Prices from './assets/Pages/Prices'
// import Testimonials from './Components/Testimonals'
// import Terms from './assets/Pages/Terms'
// import Faq from './assets/Pages/Faq'
// import Scrolldown from './Components/Scrolldown'
// import {Toaster} from 'react-hot-toast'
// import BlogDetails from './assets/Pages/BlogDetails'
// import Privacypolicy from './Components/Privacypolicy'

// function App() {
// 	const [count, setCount] = useState(0)
	

// 	return (
// 		<Router>
// 			<Toaster/>
// 			<Navbar/>
// 			<Scrolldown/>
// 			<Routes>
// 				<Route path="/"
// 					element={
// 						<> <Home/><ChooseUs/><Services/><FAQ/><Protfolio/><Testimonials/><Application/><Footer/></>
// 					}/>
// 				<Route path="/about"
// 					element={<AboutUs/>}/>
// 				<Route path="/blog"
// 					element={<DrivingSchoolBlog/>}/>
// 					<Route path="/blog/:id" element={<BlogDetails/>} />

// 				<Route path="/prices"
// 					element={<Prices/>}/>
// 				<Route path="/book-now"
// 					element={<BookNow/>}/>

// 				<Route path="/faq"
// 					element={<Faq/>}/>
// 				<Route path="/terms"
// 					element={<Terms/>}/>
// 					<Route path="/policy"
// 					element={<Privacypolicy/>}/>
// 				<Route path="/contact"
// 					element={<Contact/>}/>

// 			</Routes>


// 		</Router>
// 	)
// }

// export default App

// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDarkMode } from './Hook/useDarkMode'; // 👈 import hook
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import ChooseUs from './Components/ChooseUs';
import Application from './Components/Application';
import Services from './Components/Services';
import Protfolio from './Components/Protfolio';
import Footer from './Components/Footer';
import BookNow from './assets/Pages/BookNow';
import AboutUs from './assets/Pages/AboutUs';
import FAQ from './Components/FAQ';
import Contact from './assets/Pages/Contact';
import DrivingSchoolBlog from './assets/Pages/DrivingSchoolBlog';
import Prices from './assets/Pages/Prices';
import Testimonials from './Components/Testimonals';
import Terms from './assets/Pages/Terms';
import Faq from './assets/Pages/Faq';
import Scrolldown from './Components/Scrolldown';
import { Toaster } from 'react-hot-toast';
import BlogDetails from './assets/Pages/BlogDetails';
import Privacypolicy from './Components/Privacypolicy';

import './App.css';

// 🔹 Create a wrapper component to use the hook (since hooks can't be used conditionally or outside components)
function AppContent() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <>
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      <Scrolldown />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <ChooseUs />
              <Services />
              <FAQ />
              <Protfolio />
              <Testimonials />
              <Application />
              <Footer />
            </>
          }
        />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/blog" element={<DrivingSchoolBlog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/prices" element={<Prices />} />
        <Route path="/book-now" element={<BookNow />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/policy" element={<Privacypolicy />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <Toaster />
      <AppContent /> {/* 👈 Wrap to use hook safely */}
    </Router>
  );
}

export default App;