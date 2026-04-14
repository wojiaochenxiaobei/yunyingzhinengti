import React from 'react'
import { Routes, Route } from 'react-router-dom'
import PortalPage from './PortalPage'
import UserOperation from './UserOperation'
import NewMediaOperation from './NewMediaOperation'

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortalPage />} />
      <Route path="/user-operation" element={<UserOperation />} />
      <Route path="/new-media" element={<NewMediaOperation />} />
    </Routes>
  )
}

export default App