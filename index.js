
let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn= document.getElementById("delete-btn")
const tabBtn= document.getElementById("tab-btn")
const leadsFromLocalStorage= JSON.parse(localStorage.getItem("myLeads"))


if(leadsFromLocalStorage){
    myLeads= leadsFromLocalStorage
    render(myLeads)
}


tabBtn.addEventListener("click", function(){
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            myLeads.push(tabs[0].url)
            localStorage.setItem("myLeads", JSON.stringify(myLeads))
            render(myLeads)
        })
})


function render(leads) {
    let listItems = ""
    for (let i = 0; i < myLeads.length; i++) {
// listItems += "<li><a target=_blank href='" + myLeads[i] + "'>" + myLeads[i] + "</a></li>"  NORMAL STRING        
// Below is TEMPLATE STRING in which dollar sign and curly brackets  
// are used to describe a variable and in this type of string
// you can break the code in lines like in HTML.
        listItems += `
            <li>
                <a target='_blank' href='${leads[i]}'>
                    ${leads[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems  
}

deleteBtn.addEventListener("dblclick", function(){
    localStorage.clear()
    myLeads= []
    render(myLeads)
})

inputBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)        
    inputEl.value = ""                   //Clearing out the input field
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
})
//innerHTML is used in place of textContent to print the list properly //This method can replace innerHTML :-
//const li =document.createElement=("li")
//li.textContent=myLeads[i]
//ulEl.append(li)



// TO STORE IN THE LOCAL STORAGE
// string to array to string
// let myLeads = `["www.awesomelead.com"]`

//1.Turn the myLeads string into an array
// myLeads = JSON.parse(myLeads)
//2.Push a new value to the array
// myLeads.push("www.lead2.com")
//3.Turn the array into a string again
// myLeads = JSON.stringify(myLeads)
//4.Console.log the string using typeof to verify that it's a string
// console.log(typeof myLeads)