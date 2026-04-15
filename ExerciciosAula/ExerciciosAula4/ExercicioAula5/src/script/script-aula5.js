const nomeUsuario = document.querySelector("#nome-usuario");
nomeUsuario.textContent = "Mateus Lopes Ferreira";

const fotoPerfil = document.querySelector("#foto-perfil");
fotoPerfil.src = "https://i.pravatar.cc/150?img=12"; 

const container = document.querySelector("#container-perfil");
container.style.backgroundColor = "#2c3e50";


const status = document.querySelector("#badge-status");
status.textContent = "Status: Ativo";
status.classList.add("online");

const skills = document.querySelectorAll(".skill");
console.log("Total de skills:", skills.length);
