import React from 'react'
import AddTask from './Components/AddTask'
import './Styles/AddTask.css'
import Header from './Components/Header'
const App = () => {
  return (
    <div className='container'>
      <Header/>
        <AddTask/>
    </div>
  )
}

export default App