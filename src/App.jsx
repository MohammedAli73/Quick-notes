import { useState } from 'react';
import Header from './components/header';
import Nav from './components/nav-bar';
import NoteContainer from './components/notes-container';
import MainHeader from './components/main-header';
//import { notesObj } from './hooks/use-notes';
//import './App.css';



const Footer = () => {
  return (
    <div className='col-span-2 flex 
    justify-center items-center'>
      <h2>
        Quick Note © All rights reserved
      </h2>
    </div>
  )
};

const App = () => {
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState('Z to A');
  return (
      <main className='w-screen h-screen
      grid grid-rows-[75px_57px_1fr_40px]
      grid-cols-[200px_1fr] dark:bg-creamy'>

        <Header></Header>
        <Nav category={cat} onNavTo={setCat} />
        <MainHeader category={cat} onSort={setSort} /> 
        <NoteContainer category={cat} sortBy={sort} />
        <Footer />
        
      </main>
  )
};

export default App;



