import Card from './Card.jsx'
import './App.css'

const USERS = [
  {
    id: 0,
    imgSrc: "https://xsgames.co/randomusers/avatar.php?g=male",
    nickname: "Jeannot",
    email: "jeannot.lerigolo@gmail.com",
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum quo ullam esse necessitatibus aperiam eveniet amet sit similique dolore unde, non, dolor ea eum, nulla hic saepe iste culpa deserunt?'
  },
  {
    id: 1,
    imgSrc: "https://xsgames.co/randomusers/avatar.php?g=male",
    nickname: "Jordy le jobar",
    email: "jordy.lebarjo@gmail.com",
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum quo ullam esse necessitatibus aperiam eveniet amet sit similique dolore unde, non, dolor ea eum, nulla hic saepe iste culpa deserunt?'
  },
  {
    id: 2,
    imgSrc: "https://xsgames.co/randomusers/avatar.php?g=male",
    nickname: "Maurice la glisse",
    email: "maurice.laglisse@gmail.com",
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum quo ullam esse necessitatibus aperiam eveniet amet sit similique dolore unde, non, dolor ea eum, nulla hic saepe iste culpa deserunt?'
  }
]

function App() {
  return(
    <>
    <h1>Listes des utilisateurs: </h1>
      {USERS.map(user=>(
        <Card
          key={user.id}
          imgSrc={user.imgSrc}
          nickname={user.nickname}
          email={user.email}
          description={user.description}
        />
      ))}
    </>
  )
}

export default App
