let arr=[
    {
        task:"CM appointement",
        date:"2026-05-31"
    }
];

function display(){
    let tabElem=document.getElementById("tab");

    if(arr.length===0){

        tabElem.innerHTML="";

        tabElem.style.border="none";

        return;
    }

    tabElem.style.borderWidth="5px 5px 2px 5px";
    tabElem.style.borderStyle="solid";
    tabElem.style.borderColor="#d8ccae";
    tabElem.style.marginTop= "50px";

    let dataString="";
    for(let i in arr){
        let date = new Date(arr[i].date);
        let formattedDate =
        date.toLocaleDateString("en-GB");
        dataString += `
            <div class="todoCard">
                <div class="todoInfo">
                    <p class="taskText">${arr[i].task}</p>
                    <p class="dateText">${formattedDate}</p>
                </div>
                <div class="btnContainer">
                    <button onclick="deleteTask(${i});"class="deleteBtn">Delete</button>
                    <button onclick="editTask(${i});"class="editBtn">Edit</button>
                </div>
            </div>
        `;
    }
    document.getElementById("tab").innerHTML = dataString;
}

display();

function deleteTask(i){
    let res=confirm("Want to delete task?");
    if(res==false){
        return
    }
    arr.splice(i,1);
    display();
}

function editTask(i){
    let res=confirm("Want to edit the task?");
    if(res==false){
        return;
    }
    let enteredValue = prompt("enter task");
    if(enteredValue.trim()==""){
        alert("please enter something to edit");
        return;
    }
    arr[i]=enteredValue;
    display();
}

function addTask(e){
    e.preventDefault();
    let textBox=document.getElementById("textValue");
    let dateBox=document.getElementById("dateValue");
    let enteredText=textBox.value;
    let enteredDate=dateBox.value;
    if(enteredText.trim()==""){
        alert("please enter something");
        return;
    }
    if(enteredDate==""){
        alert("please select date");
        return;
    }
    arr.push({
        task:enteredText,
        date:enteredDate
    });
    display();
    textBox.value="";
    dateBox.value="";
}


