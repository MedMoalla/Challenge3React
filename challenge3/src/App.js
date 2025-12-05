import { useState } from "react";
import "./App.css";

const  cards = [
    {
        Id : 1,
        number : "01",
        question : "Where are these chairs assembled ?",
        answer : "lorem ipsum dolor sit amet",

    },
    {

        Id : 2,
        number : "02",
        question : "How do i have to return my chair ?",
        answer : "lorem ipsum dolor sit amet",
    },
    {
        Id : 3,
        number : "03",
        question : "Do you ship to countries outside the EU ?",
        answer : "lorem ipsum dolor sit amet",
    },
];

export default function challenge3(){
    function handleToggle(id){
        if(openItem.includes(id)){
            setOpenItem((cur) => cur.filter((item) => item !== id));
        } else {
            setOpenItem((cur) => [...cur, id]);
        }
    }




    const [openItem , setOpenItem] = useState([]);
    return(
        <div>
            <h1>Challenge 3 : FAQ Accordion Card</h1>
            {cards.map((card) => (
                <Accordian 
                key={card.Id}
                card={card}
                openItem={openItem.includes(card.Id)}
                ontoggle={() => handleToggle(card.Id)}
                />
            ))}
        </div>
    );
}
function Accordian({card, openItem , ontoggle}){
    return(
        <div className="accordian-card" onClick={ontoggle}
        style={{
            padding : "15px",
            margin : "10px",
            cursor : "pointer",
            transition : "all 0.3s ease",
            border : "1px solid black",
            boxShadow : openItem ? "0px 10px 10px green" : "0 4px 8px rgba(0,0,0,0.2)",

        }}>
            <div className="accordian-header" 
            style={{
                display : "flex",
                alignItems : "center",
                justifyContent : "space-between",
                width : "100%",
                gap : "20px",
                color : openItem ? "green" : "",
            }}>
                <h2>{card.number}</h2>
                <p>{card.question}</p>
                <span className="accordian-icon">{openItem ? "-" : "+"}</span>
            </div>
            {openItem && <p className="accordian-answer" style={{
                textAlign : "center",
                fontSize : "20px",
            }}>{card.answer}</p>}
        </div>

        

    )
}