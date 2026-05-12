import Card from './Card.jsx'
import './App.css'
import { useState } from 'react'

const USERS = [
  {
    id: 0,
    imgSrc: "https://xsgames.co/randomusers/avatar.php?g=male",
    nickname: "Jeannot",
    email: "jeannot.lerigolo@gmail.com",
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum quo ullam esse necessitatibus aperiam eveniet amet sit similique dolore unde, non, dolor ea eum, nulla hic saepe iste culpa deserunt?',
    sexe: "homme"
  },
  {
    id: 1,
    imgSrc: "https://xsgames.co/randomusers/avatar.php?g=female",
    nickname: "Jordy le jobar",
    email: "jordy.lebarjo@gmail.com",
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum quo ullam esse necessitatibus aperiam eveniet amet sit similique dolore unde, non, dolor ea eum, nulla hic saepe iste culpa deserunt?',
    sexe: "femme"
  },
  {
    id: 2,
    imgSrc: "https://xsgames.co/randomusers/avatar.php?g=male",
    nickname: "Maurice la glisse",
    email: "maurice.laglisse@gmail.com",
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum quo ullam esse necessitatibus aperiam eveniet amet sit similique dolore unde, non, dolor ea eum, nulla hic saepe iste culpa deserunt?',
    sexe: "non-binaire"
  }
]

function App() {

  const [searchBar, setSearchBar] = useState("")

  const USERS_LIST = USERS.filter((e)=>{
    if(!e.nickname.includes(searchBar)){
      return false
    }
    else {
      return true
    }
  })
  function handleMouseOver(event, className){
    event.currentTarget.classList.add(className)
  }

  function handleMouseLeave(event,className){
    event.currentTarget.classList.remove(className)
  }

  return(
    <>
      {USERS.length>0 ? <h1>Listes des utilisateurs: </h1> : <h1>Aucun utilisateur inscrit</h1>}
      {USERS.length>0 && <p>Il y'a {USERS.length} utilisateurs inscrits !</p>}
      Chercher un utilisateur: <input type="text" onChange={(e)=>setSearchBar(e.target.value)} className='searchbar' placeholder='Michel'/>
      {USERS_LIST.map(user=>(
        <Card
          key={user.id}
          imgSrc={user.imgSrc}
          nickname={user.nickname}
          email={user.email}
          description={user.description}
          sexe={user.sexe}
          style={{backgroundColor: 
                    user.sexe === "homme" 
                      ? "lightblue" 
                      : user.sexe === "femme"
                      ? "lightpink"
                      : "lemonchiffon"
                    }}
          onMouseOver={event => handleMouseOver(event, "border")}
          onMouseLeave={event => handleMouseLeave(event, "border")}
        />
      ))}
    </>
  )
}

export default App
