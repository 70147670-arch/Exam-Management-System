document.addEventListener("DOMContentLoaded", () => {

const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit", function(e){

e.preventDefault();

const role = document.getElementById("role").value;

if(role === "admin"){

window.location.href = "admin.html";

}

else if(role === "teacher"){

window.location.href = "teacher-dashboard.html";

}

else if(role === "student"){

window.location.href = "student-dashboard.html";

}

else{

alert("Please Select Role");

}

});

}

});