import './App.css'
import Users from './componennt/Users';

const userPromise = fetch('http://localhost:3000/users')
  .then(res=>res.json());


function App() {
  
 

  return (
    <>
     <div>
       <h1>Users Managment Appliction</h1>
      {
        <Users userPromise={userPromise}></Users>
      }
     </div>
    </>
  )
}

export default App
