const data = [
    {
        stdName:"Ali",
        stdId: Math.ceil(Math.random() * 1000),
        stdClass: 8,
        stdSec: "A",
        stdAge: "14 Years",
        stdFatherName:"Farukh"
    },
    {
        stdName:"Ahmed",
        stdId: Math.ceil(Math.random() * 1000),
        stdClass: 7,
        stdSec: "A",
        stdAge: "13 Years",
        stdFatherName:"Bilal"
    },
    {
        stdName:"sharukh",
        stdId: Math.ceil(Math.random() * 1000),
        stdClass: 9,
        stdSec: "B",
        stdAge: "15 Years",
        stdFatherName:"Abbas"
    },    
{
        stdName:"sharukh",
        stdId: Math.ceil(Math.random() * 1000),
        stdClass: 9,
        stdSec: "B",
        stdAge: "15 Years",
        stdFatherName:"Abbas"
    },    
    {
        stdName:"sharukh",
        stdId: Math.ceil(Math.random() * 1000),
        stdClass: 9,
        stdSec: "B",
        stdAge: "15 Years",
        stdFatherName:"Abbas"
    },    
    {
        stdName:"sharukh",
        stdId: Math.ceil(Math.random() * 1000),
        stdClass: 9,
        stdSec: "B",
        stdAge: "15 Years",
        stdFatherName:"Abbas"
    },    
    {
        stdName:"sharukh",
        stdId: Math.ceil(Math.random() * 1000),
        stdClass: 9,
        stdSec: "B",
        stdAge: "15 Years",
        stdFatherName:"Abbas"
    },    
    {
        stdName:"sharukh",
        stdId: Math.ceil(Math.random() * 1000),
        stdClass: 9,
        stdSec: "B",
        stdAge: "15 Years",
        stdFatherName:"Abbas"
    },        
]

var maindiv = document.createElement("div");
maindiv.classList.add("main_div");
maindiv.style.cssText = `
display:flex;
flex-direction:;
justify-content:center;
align-items:center;
flex-wrap:wrap;
`
document.body.appendChild(maindiv);


data.forEach((Element) => {
console.log(Element );


var createDiv = document.createElement("div");
createDiv.classList.add("card");
maindiv.appendChild(createDiv);

createDiv.style.cssText = `
width:300px;
height:auto;
border-radius:10px;
background-color:#081B29;
color:white;
padding:10px;
margin:10px;
font-family:sans-serif;
`

var createh1 = document.createElement("h1");
createh1.innerText = "Student Details"
createDiv.appendChild(createh1)

var stdname = document.createElement("h3");
stdname.innerText = "Student Name:- "+  Element.stdName.toUpperCase();

var stdId = document.createElement("p");
stdId.innerText = "Student Id:- "+ Element.stdId;


var stdClasSec = document.createElement("h4");
stdClasSec.innerHTML = `Student Class & Sec:- <b>${Element.stdClass}</b> & <b>${Element.stdSec}</b> `;


var stdAge = document.createElement("p");
stdAge.innerText = `Student Age:- ${Element.stdAge}`;

var stdFatherName = document.createElement("p");
stdFatherName.innerText = `Student Father Name:- ${Element.stdFatherName}`;

createDiv.append(stdname, 
                 stdId,
                 stdClasSec,
                 stdAge, 
                 stdFatherName);
})


