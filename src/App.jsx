import Card from './Card.jsx'
import './App.css'

const USER1 = {
  imgSrc: "https://xsgames.co/randomusers/avatar.php?g=male",
  nickname: "Jeannot",
  email: "jeannot.lerigolo@gmail.com",
  description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum quo ullam esse necessitatibus aperiam eveniet amet sit similique dolore unde, non, dolor ea eum, nulla hic saepe iste culpa deserunt?'
}
const USER2 = {
  imgSrc: "https://xsgames.co/randomusers/avatar.php?g=male",
  nickname: "Jordy le jobar",
  email: "jordy.lebarjo@gmail.com",
  description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum quo ullam esse necessitatibus aperiam eveniet amet sit similique dolore unde, non, dolor ea eum, nulla hic saepe iste culpa deserunt?'
}
const USER3 = {
  imgSrc: "https://xsgames.co/randomusers/avatar.php?g=male",
  nickname: "Maurice la glisse",
  email: "maurice.laglisse@gmail.com",
  description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum quo ullam esse necessitatibus aperiam eveniet amet sit similique dolore unde, non, dolor ea eum, nulla hic saepe iste culpa deserunt?'
}

function App() {
  return(
    <>
    <h1>Listes des utilisateurs: </h1>
    <Card 
      imgSrc={USER1.imgSrc}
      nickname={USER1.nickname}
      email={USER1.email}
      description={USER1.description}
    />
    <Card 
      imgSrc={USER2.imgSrc}
      nickname={USER2.nickname}
      email={USER2.email}
      description={USER2.description}
    />
    <Card 
      imgSrc={USER3.imgSrc}
      nickname={USER3.nickname}
      email={USER3.email}
      description={USER3.description}
    />
    </>
  )
}

export default App
