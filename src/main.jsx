import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Layout from './Layout'
import AOS from "aos";
import "aos/dist/aos.css";

function AppWrapper() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      offset: 50,
    });
  }, []);
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppWrapper/>
    <Layout/>
  </StrictMode>,
)
