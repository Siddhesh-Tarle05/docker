import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const App = () => {
  const [users, setusers] = useState([])
  useEffect(() => {
    axios.get('/api/users')
    .then((resposnse)=>{
      setusers(resposnse.data.users)
    })
    .catch((error)=>{
      console.log(error)
    })
  }, [])
  
  return (
    <div>
      <h1>Users</h1>
      {users.map((user) => {
        return (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
        )
      })
    }
    </div>
  )
}

export default App
