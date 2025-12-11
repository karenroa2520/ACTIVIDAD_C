// app5.js

import { actualizarPerfil } from "./modules/actualizarperfil.js";

// Perfil inicial
const perfil = { nombre: "Darcy", edad: 20, ciudad: "Piedecuesta" };

// Actualizaciones parciales
const perfilActualizado = actualizarPerfil(
perfil,
{ edad: 22 },
{ ciudad: "Bogota" },
{ hobby: "Programación" }
);

// Mostrar resultados
console.log("Perfil original:", perfil);
console.log("Perfil actualizado:", perfilActualizado);
