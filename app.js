let url="https://universities.hipolabs.com/search?name=";

let btn=document.querySelector("button");

btn.addEventListener("click",async()=>{
    console.log("button clicked"); 
    country=document.querySelector("input").value;
    let college=await getCollege(country);
    show(college);
    console.log('cccc=>',college);
    let len= college.length;
    console.log(len)
})

function show(college){

 let len=document.querySelector("#len");
 len.innerText=college.length
 

 let list=document.querySelector("#list");
 list.innerText="";
 for(col of college){
       
        let li = document.createElement("li");
        li.innerText=col.name;
        list.appendChild(li)
        
    }
}


async function getCollege(country){
    try{
        let res=await axios.get(url+country);
        return res.data;

    }
    catch(e){
        console.log(e);
    }
}

