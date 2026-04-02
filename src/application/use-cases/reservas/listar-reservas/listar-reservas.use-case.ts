import { Inject, Injectable } from '@nestjs/common';
import { IListarReservasRepository } from './listar-reservas.repository.interface';
import { ObtenerReservaResponseDto } from '../obtener-reserva/obtener-reserva.response.dto';

@Injectable()
export class ListarReservasUseCase {
  constructor(
    @Inject('IListarReservasRepository')
    private readonly repository: IListarReservasRepository,
  ) {}

  async execute(): Promise<ObtenerReservaResponseDto[]> {
    const reservas = await this.repository.listarTodos();
    return reservas.map((reserva) =>
      new ObtenerReservaResponseDto({
        id: reserva.id,
        autoId: reserva.autoId,
        clienteId: reserva.clienteId,
        fechaInicio: reserva.fechaInicio,
        fechaFin: reserva.fechaFin,
        fechaRetorno: reserva.fechaRetorno,
        estado: reserva.estado,
        precioTotal: reserva.precioTotal,
        penalidad: reserva.penalidad,
        createdAt: reserva.createdAt,
        updatedAt: reserva.updatedAt,
      }),
    );
  }

  async executePorAuto(autoId: string): Promise<ObtenerReservaResponseDto[]> {
    const reservas = await this.repository.listarPorAuto(autoId);
    return reservas.map((reserva) =>
      new ObtenerReservaResponseDto({
        id: reserva.id,
        autoId: reserva.autoId,
        clienteId: reserva.clienteId,
        fechaInicio: reserva.fechaInicio,
        fechaFin: reserva.fechaFin,
        fechaRetorno: reserva.fechaRetorno,
        estado: reserva.estado,
        precioTotal: reserva.precioTotal,
        penalidad: reserva.penalidad,
        createdAt: reserva.createdAt,
        updatedAt: reserva.updatedAt,
      }),
    );
  }

  async executePorCliente(clienteId: string): Promise<ObtenerReservaResponseDto[]> {
    const reservas = await this.repository.listarPorCliente(clienteId);
    return reservas.map((reserva) =>
      new ObtenerReservaResponseDto({
        id: reserva.id,
        autoId: reserva.autoId,
        clienteId: reserva.clienteId,
        fechaInicio: reserva.fechaInicio,
        fechaFin: reserva.fechaFin,
        fechaRetorno: reserva.fechaRetorno,
        estado: reserva.estado,
        precioTotal: reserva.precioTotal,
        penalidad: reserva.penalidad,
        createdAt: reserva.createdAt,
        updatedAt: reserva.updatedAt,
      }),
    );
  }
}
