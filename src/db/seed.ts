import "dotenv/config";
import bcrypt from "bcryptjs";
import { pool } from "./index.js";
import { usuarioRepository } from "../repositories/usuario.repository.js";

interface UsuarioSemilla {
	identificacion: string;
	nombre: string;
	apellido: string;
	correo: string;
	password: string;
	rol: "ADMINISTRADOR" | "DOCENTE" | "ESTUDIANTE";
}

const USUARIOS_SEMILLA: UsuarioSemilla[] = [
	{
		identificacion: "9999",
		nombre: "David",
		apellido: "Carrillo",
		correo: "david@example.com",
		password: "Password12345",
		rol: "ADMINISTRADOR",
	},
	{
		identificacion: "1796522703678",
		nombre: "Braynne",
		apellido: "Romero",
		correo: "braynne@example.com",
		password: "Password12345",
		rol: "DOCENTE",
	},
	{
		identificacion: "1796522703679",
		nombre: "Hellen",
		apellido: "Arrieta",
		correo: "hellen@example.com",
		password: "Password12345",
		rol: "ESTUDIANTE",
	},
];

async function main(): Promise<void> {
	for (const semilla of USUARIOS_SEMILLA) {
		const existente = await usuarioRepository.findByCorreoActivo(semilla.correo);
		if (existente) {
			console.log(`El usuario "${semilla.correo}" ya existe. No se modificó.`);
			continue;
		}

		const password = await bcrypt.hash(semilla.password, 10);
		const usuario = await usuarioRepository.create({
			identificacion: semilla.identificacion,
			nombre: semilla.nombre,
			apellido: semilla.apellido,
			correo: semilla.correo,
			password,
			rol: semilla.rol,
			programaId: null,
			activo: true,
			fechaCreacion: new Date().toISOString().slice(0, 19).replace("T", " "),
		});

		console.log(`Usuario creado: ${semilla.correo} (id ${usuario.id}, rol ${semilla.rol}).`);
	}
}

void main()
	.catch((error) => {
		console.error("Error en el seed de usuarios:", error);
		process.exitCode = 1;
	})
	.finally(async () => {
		await pool.end();
	});
