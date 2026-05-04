let inputbtn = document.getElementById("inputbtn")
let inputel = document.getElementById("textinput")
myleads=[]
let leadlist = document.getElementById("leadlist")

    

inputbtn.addEventListener("click", function(){
    myleads.push(inputel.value)
    renderlist()
    inputel.value = ""
})

//function renderlist(){
  //  let liststring = "<li>" + inputel.value + "</li>"
    //leadlist.innerHTML += liststring
   
//}

function renderlist(){
    let liststring = ""
    for (let i = 0 ; i < myleads.length ; i++ ){
    
    //liststring += "<li> <a target='_blank' href ='"+ myleads[i] + "'>" + myleads[i] + "</a></li>"
    //adding anchor tages <a> tag to make it a hyperlink
    // this expression is complicated, using the template string `` marks, this can be simplified to html like lines and fewer double quotes

    liststring += `<li>
                        <a target = "_blank" href ="${myleads[i]}"> ${myleads[i]} </a>
                   </li> `
    console.log(liststring)
    }

    leadlist.innerHTML = liststring

}

