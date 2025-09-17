let addTaskButton=document.getElementById("add-task")
let todocontainer=document.getElementById("Todo")
let defaultText="Add your task"

addTaskButton.addEventListener("click",()=>{
     let parentofcard=document.createElement("div")
    let taskcard=document.createElement("div")
     taskcard.innerText=defaultText
     taskcard.className="task-card"
     taskcard.contentEditable=true
      parentofcard.append(taskcard)
    


taskcard.addEventListener("click",(e)=>{
    let selectedtaskcard=e.target
    if(selectedtaskcard.innerText==defaultText){
        selectedtaskcard.innerText=""
    }
})
 

taskcard.addEventListener("blur",(e)=>{//blurr(ek event ha jo focus loose hone pe kaam karta jabki click jaise hi click karte ha) is used here when we click outside the selectedtaskcard and uske baad uska focus loose ho tab kaam karega
    let selectedtaskcard=e.target
    if(selectedtaskcard.innerText===""){
        taskcard.remove()
        selecttag.remove()
    }
})
let options=["todo","working","done"];
let selecttag=document.createElement("select")
for( let t of options){
    let optiontag=document.createElement("option")
    optiontag.innerText=t[0].toUpperCase()+t.slice(1)
    selecttag.append(optiontag)
   
}
 parentofcard.append(selecttag)
todocontainer.append(parentofcard)



selecttag.addEventListener("change",(e)=>{
let selectedoption=e.target.value
let selectedcolumn=document.getElementById(selectedoption)
   
            selectedcolumn.append(parentofcard); 
        
}) 


})
