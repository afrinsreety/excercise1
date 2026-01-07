import logo from './logo.svg';
import { useState } from 'react';
import './App.css';


// const faqs = [
//   {
//     title: "What is React?",
//     text: "React is a JavaScript library for building user interfaces."
//   },
//   {
//     title: "How do you create a React app?",
//     text: "You can create a React app using Create React App by running npx create-react-app my-app."
//   },
//   {
//     title: "What are components in React?",
//     text: "Components are the building blocks of a React application. They describe a part of the user interface."
//   }
// ];    

// export default function App() {
//   return (
//     <div >
//       <Accordion data={faqs}/>
//       </div>
//   );
// }

// function Accordion({data}){
//   return(
//     <div className='accordion'>
//       {data.map((el,i)=><AccordionItem title={el.title} text={el.text} num={i} key={el.title}/>)}


//     </div>
//   );
// }

// function AccordionItem({num, title, text}){

//   const [isOpen, setIsOpen] = useState(false);

//   function toggleIsOpen(){
//     setIsOpen(isOpen => !isOpen );
//   }




//   return(
//     <div className={`item ${isOpen ? "open": ""}`} onClick={toggleIsOpen}>  
//       <div className='item-header'>
//             <p className='number'>{num <9 ? `0${num+1}` : num+1}</p>
//             <p className='text'>{title}</p>
//             <p className='icon'>{isOpen ? "-":"+"}</p>
//       </div>

//          {isOpen && <div className='content-box'>{text}</div>}


//     </div>
//   )
// } 


const faqs = [
  {
    title: "What is React?",
    text: "React is a JavaScript library for building user interfaces."
  },
  {
    title: "How do you create a React app?",
    text: "You can create a React app using Create React App by running npx create-react-app my-app."
  },
  {
    title: "What are components in React?",
    text: "Components are the building blocks of a React application. They describe a part of the user interface."
  }
];

export default function App() {
  return (
    <div >
      <Accordion data={faqs} />
    </div>
  );
}

function Accordion({ data }) {

  const [curOpen, setCurOpen] = useState(null);


  return (
    <div className='accordion'>
      {data.map((el, i) => <AccordionItem curOpen={curOpen} onOpen={setCurOpen} title={el.title} text={el.text} num={i} key={el.title} />)}


    </div>
  );
}

function AccordionItem({ num, title, text, curOpen, onOpen }) {
  
  const isOpen = curOpen === num;
  console.log("2, isOpen", isOpen)
  debugger

  function toggleIsOpen() {
    console.log('1. isOPen', isOpen);
    debugger
    onOpen(isOpen ? null : num );
  }




  return (
    <div className={`item ${isOpen ? "open" : ""}`} onClick={toggleIsOpen}>
      <div className='item-header'>
        <p className='number'>{num < 9 ? `0${num + 1}` : num + 1}</p>
        <p className='text'>{title}</p>
        <p className='icon'>{isOpen ? "-" : "+"}</p>
      </div>

      {isOpen && <div className='content-box'>{text}</div>}


    </div>
  )
}


