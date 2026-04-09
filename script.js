
document.getElementById("searchForm").addEventListener("submit",function(e){

e.preventDefault();

let village = document.getElementById("village").value;
let survey = document.getElementById("survey").value;

let formData = new FormData();

formData.append("village",village);
formData.append("survey",survey);

fetch("/search",{
method:"POST",
body:formData
})

.then(response=>response.json())

.then(data=>{

let resultDiv=document.getElementById("result");

if(data.message){

resultDiv.innerHTML="<h3>"+data.message+"</h3>";

}

else{

resultDiv.innerHTML=`

<h3>Litigation Found</h3>

<p><b>Village:</b> ${data.village}</p>
<p><b>Survey Number:</b> ${data.survey_no}</p>
<p><b>Case Number:</b> ${data.case_no}</p>
<p><b>Court:</b> ${data.court}</p>
<p><b>Status:</b> ${data.status}</p>
<p><b>Petitioner:</b> ${data.petitioner}</p>
<p><b>Respondent:</b> ${data.respondent}</p>

`;

}

})

})
