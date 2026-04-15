import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router';
import { ClerkProvider } from '@clerk/react'

const PUBLISHABLE_KEY = 'pk_test_cmVuZXdpbmctZ2F6ZWxsZS0zNS5jbGVyay5hY2NvdW50cy5kZXYk'

if(!PUBLISHABLE_KEY) {
   throw new Error('Missing Clerk Publishable Key')
}



createRoot(document.getElementById('root')).render(
 // <StrictMode>
 <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl='/'>
   <BrowserRouter>
   <App />
   
   </BrowserRouter>

 </ClerkProvider>
  
  
 // </StrictMode>,
)
