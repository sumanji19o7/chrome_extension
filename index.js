
const inputbtn = document.getElementById("inputbtn")
const inputel = document.getElementById("textinput")
const deletebtn = document.getElementById("deletebtn")
const tabbtn = document.getElementById("tabbtn")

myleads=[]
let leadlist = document.getElementById("leadlist")
const leadsFromLocalStorage =JSON.parse(localStorage.getItem("myleads"))


//after reopening the application , the myleads array is set to empty
//have to get the leads, store it in variable and log out the same variable
if (leadsFromLocalStorage){
    myleads = leadsFromLocalStorage
    render(myleads)
}


function render(leads){
    let liststring = ""
    for (let i = 0 ; i < leads.length ; i++ ){
    
    //liststring += "<li> <a target='_blank' href ='"+ myleads[i] + "'>" + myleads[i] + "</a></li>"
    //adding anchor tages <a> tag to make it a hyperlink
    // this expression is complicated, using the template string `` marks, this can be simplified to html like lines and fewer double quotes

    liststring += `<li>
                        <a target = "_blank" href ="${leads[i]}"> ${leads[i]} </a>
                   </li> `
    
    }

    leadlist.innerHTML = liststring

}


//with the help of local storage of the browser, save the key value pairs of the website into the storage to retreive it later after
//reopening of the application
    

inputbtn.addEventListener("click", function(){
    myleads.push(inputel.value)
    
    inputel.value = ""
    localStorage.setItem("myleads", JSON.stringify(myleads))
    render(myleads)
})


deletebtn.addEventListener("click",function(){
    myleads = []
    localStorage.clear()
    render(myleads)

})


tabbtn.addEventListener("click",function(){

    chrome.tabs.query({active : true, currentWindow : true} , function(tabs){
        myleads.push(tabs[0].url)
        localStorage.setItem("myleads" , JSON.stringify(myleads))
        render(myleads)

    })




    
    
})



//function renderlist(){
  //  let liststring = "<li>" + inputel.value + "</li>"
    //leadlist.innerHTML += liststring
   
//}
