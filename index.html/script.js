function toggleMenu()  {
   const nav = 
document.getElementById("myTopnav")
;

nav.classList.toggle("responsive");
}

function showSection(id) {

document.getElementById('login').style.display = 'none';

ducument.getElementById('registrasi').style.display = 'none';

ducument.getElementById(id).style.display = 'block';
}

function openJobDetail(jobName) {
    alert("Detail lowongan: " + jobName);
}