// DARK MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
themeBtn.innerHTML = "☀️";
localStorage.setItem("theme","dark");
}else{
themeBtn.innerHTML = "🌙";
localStorage.setItem("theme","light");
}

});

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark");
themeBtn.innerHTML = "☀️";
}


// JOB DATA

let jobs = [

{
title:"Frontend Developer",
company:"TCS",
state:"Odisha",
city:"Bhubaneswar",
salary:"₹5 LPA",
workTime:"Full Time"
},

{
title:"Software Engineer",
company:"Infosys",
state:"Karnataka",
city:"Bangalore",
salary:"₹8 LPA",
workTime:"Full Time"
},

{
title:"Data Analyst",
company:"Wipro",
state:"Maharashtra",
city:"Pune",
salary:"₹6 LPA",
workTime:"Hybrid"
},

{
title:"UI UX Designer",
company:"Google",
state:"Telangana",
city:"Hyderabad",
salary:"₹12 LPA",
workTime:"Remote"
},

{
title:"Java Developer",
company:"Accenture",
state:"West Bengal",
city:"Kolkata",
salary:"₹7 LPA",
workTime:"Full Time"
}

];


// RENDER JOBS

function renderJobs(filteredJobs = jobs){

const container = document.getElementById("jobContainer");

container.innerHTML = "";

filteredJobs.forEach(job => {

container.innerHTML += `
<div class="job-card">

<h3>${job.title}</h3>

<p><b>Company:</b> ${job.company}</p>

<p><b>State:</b> ${job.state}</p>

<p><b>City:</b> ${job.city}</p>

<p><b>Salary:</b> ${job.salary}</p>

<p><b>Work Type:</b> ${job.workTime}</p>

<button onclick="applyJob('${job.title}')">
Apply Now
</button>

</div>
`;

});

}


// SEARCH

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup",()=>{

let value = searchInput.value.toLowerCase();

let filteredJobs = jobs.filter(job =>

job.title.toLowerCase().includes(value) ||

job.company.toLowerCase().includes(value) ||

job.city.toLowerCase().includes(value) ||

job.state.toLowerCase().includes(value)

);

renderJobs(filteredJobs);

});


// APPLY

function applyJob(jobTitle){

let name = prompt("Enter Your Name");

if(name){

alert(
"Application Submitted Successfully!\n\n" +
"Applicant: " + name +
"\nJob: " + jobTitle
);

}

}


// IST CLOCK

function updateClock(){

const options = {
timeZone: "Asia/Kolkata",
hour: "2-digit",
minute: "2-digit",
second: "2-digit"
};

const time = new Date().toLocaleTimeString("en-IN", options);

const clock = document.getElementById("clock");

if(clock){
clock.innerHTML = time;
}

}

setInterval(updateClock,1000);
updateClock();


// INITIAL LOAD

renderJobs();