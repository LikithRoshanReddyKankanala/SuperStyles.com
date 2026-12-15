// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { BrowserRouter } from 'react-router-dom'


// createRoot(document.getElementById('root')).render(
//   <BrowserRouter>
//   <Provider store={store}>
//     <App/>
//   </Provider>
//   </BrowserRouter>
// );


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

// Fixed: Added the missing Redux connection imports
import { Provider } from 'react-redux'
import store from './store/store' // Adjust this path if your store file lives somewhere else (e.g., @/store)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>
);
