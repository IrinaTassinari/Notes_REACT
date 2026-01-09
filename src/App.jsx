import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Main from './components/Main'
import NoteList from './components/NoteList'

function App() {
  return (
    <>
      <Header/>
      <Main> 
        <NoteList/>
      </Main>
      <Footer/>
    </>
  )
}

export default App
