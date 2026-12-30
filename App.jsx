import {useEffect} from 'react';
import {Routes,Route,Link,useLocation} from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PortfolioPage from './pages/PortfolioPage';
import ThemeToggle from './components/ThemeToggle';
export default function App(){
  const {pathname}=useLocation();
  useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[pathname]);
  return <><ThemeToggle/><div className="page" key={pathname}><Routes>
    <Route path="/" element={<LandingPage/>}/>
    <Route path="/portfolio" element={<PortfolioPage/>}/>
    <Route path="*" element={<main className="hero wrap"><div><h1>404</h1><p>This page does not exist.</p><Link className="btn" to="/">Go home</Link></div></main>}/>
  </Routes></div></>;
}
