import { Inject, Injectable } from '@nestjs/common';
import { IListarClientesRepository } from './listar-clientes.repository.interface';
import { CrearClienteResponseDto } from '../crear-cliente/crear-cliente.response.dto';

@Injectable()
export class ListarClientesUseCase {
  constructor(
    @Inject('IListarClientesRepository')
    private readonly repository: IListarClientesRepository,
  ) {}

  async execute(): Promise<CrearClienteResponseDto[]> {
    const clientes = await this.repository.listarTodos();
    return clientes.map((cliente) =>
      new CrearClienteResponseDto({
        id: cliente.id,
        nombre: cliente.nombre,
        apellido: cliente.apellido,
        dni: cliente.dni,
        telefono: cliente.telefono,
        email: cliente.email,
        createdAt: cliente.createdAt,
        updatedAt: cliente.updatedAt,
      }),
    );
  }
}
