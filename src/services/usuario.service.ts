import type { UpdateUsuarioRequest } from '../dto';
import { toUsuarioResponse } from '../mappers';
import { programaRepository } from '../repositories/catalog.repository';
import { usuarioRepository } from '../repositories/usuario.repository';
import { BadRequestError, NotFoundError } from '../utils/http-error';

export const usuarioService = {
  async listarUsuarios() {
    const rows = await usuarioRepository.findAllActivoConPrograma();
    return rows.map(toUsuarioResponse);
  },

  async obtenerUsuarioPorId(id: number) {
    const row = await usuarioRepository.findByIdActivoConPrograma(id);
    if (!row) {
      throw new NotFoundError('Usuario no encontrado.');
    }
    return toUsuarioResponse(row);
  },

  async actualizarUsuario(id: number, request: UpdateUsuarioRequest) {
    const usuario = await usuarioRepository.findByIdActivo(id);
    if (!usuario) {
      throw new NotFoundError('Usuario no encontrado.');
    }

    if (usuario.correo !== request.correo) {
      const usuarioConCorreo = await usuarioRepository.findByCorreoActivo(request.correo);
      if (usuarioConCorreo && usuarioConCorreo.id !== usuario.id) {
        throw new BadRequestError('El correo ya está registrado.');
      }
    }

    let programaId: number | null = null;
    if (request.programaId !== undefined && request.programaId !== null) {
      const programa = await programaRepository.findById(request.programaId);
      if (!programa) {
        throw new BadRequestError('El programa académico no existe.');
      }
      programaId = programa.id;
    }

    await usuarioRepository.update(id, {
      nombre: request.nombre,
      apellido: request.apellido,
      correo: request.correo,
      programaId,
    });

    const actualizado = await usuarioRepository.findByIdActivoConPrograma(id);
    return toUsuarioResponse(actualizado!);
  },

  async eliminarUsuario(id: number): Promise<void> {
    const usuario = await usuarioRepository.findByIdActivo(id);
    if (!usuario) {
      throw new NotFoundError('Usuario no encontrado.');
    }

    await usuarioRepository.update(id, { activo: false });
  },
};
