import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import User from './User'

function App() {
  const [user, setUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [userData, setUserData] = useState(null);

  async function fetchUserData(user) {
    const url = `https://api.github.com/users/${user}`;
    try{
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('User not found');
      }
      const data = await response.json();
  
      setErrorMessage(null); 
      setUserData(data);
      
    }
    catch (error) {
      setErrorMessage(error.message)
    }

  }

  return (
    <div className='github-profile-finder-container'>
      <h1>Search for GitHub Profile</h1>
      <div className='github-profile-search'>
        <input
          type='text'
          placeholder='Enter GitHub username'
          onChange={(event) => {
            setUser(event.target.value);
            setUserData(null)
          }


          }
        ></input>
        <button onClick={() => fetchUserData(user)}>Search</button>

      </div>
      {errorMessage && <p>{errorMessage}</p>}
      {userData && <User userData={userData}/>}
      
      
    </div>
  )
}

export default App
