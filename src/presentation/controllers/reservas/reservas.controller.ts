import { Controller, Post, Body, Get, Param, Put, Delete, HttpCode, HttpStatus, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { CrearReservaUseCase } from '../../../application/use-cases/reservas/crear-reserva/crear-reserva.use-case';
import { ObtenerReservaUseCase } from '../../../application/use-cases/reservas/obtener-reserva/obtener-reserva.use-case';
import { ListarReservasUseCase } from '../../../application/use-cases/reservas/listar-reservas/listar-reservas.use-case';
import { ActualizarReservaUseCase } from '../../../application/use-cases/reservas/actualizar-reserva/actualizar-reserva.use-case';
import { EliminarReservaUseCase } from '../../../application/use-cases/reservas/eliminar-reserva/eliminar-reserva.use-case';
import { DevolverAutoUseCase } from '../../../application/use-cases/reservas/devolver-auto/devolver-auto.use-case';
import { CrearReservaRequestDto } from '../../../application/use-cases/reservas/crear-reserva/crear-reserva.request.dto';
import { ActualizarReservaRequestDto } from '../../../application/use-cases/reservas/actualizar-reserva/actualizar-reserva.request.dto';
import { DevolverAutoRequestDto } from '../../../application/use-cases/reservas/devolver-auto/devolver-auto.request.dto';
import { CrearReservaResponseDto } from '../../../application/use-cases/reservas/crear-reserva/crear-reserva.response.dto';
import { ObtenerReservaResponseDto } from '../../../application/use-cases/reservas/obtener-reserva/obtener-reserva.response.dto';

@ApiTags('Reservas')
@Controller('reservas')
export class ReservasController {
  constructor(
    private readonly crearReservaUseCase: CrearReservaUseCase,
    private readonly obtenerReservaUseCase: ObtenerReservaUseCase,
    private readonly listarReservasUseCase: ListarReservasUseCase,
    private readonly actualizarReservaUseCase: ActualizarReservaUseCase,
    private readonly eliminarReservaUseCase: EliminarReservaUseCase,
    private readonly devolverAutoUseCase: DevolverAutoUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva reserva' })
  @ApiResponse({ status: 201, description: 'Reserva creada exitosamente', type: CrearReservaResponseDto })
  @ApiResponse({ status: 400, description: 'Datos inválidos o auto no disponible' })
  async crear(@Body() dto: CrearReservaRequestDto): Promise<CrearReservaResponseDto> {
    return this.crearReservaUseCase.execute(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las reservas' })
  @ApiResponse({ status: 200, description: 'Lista de reservas', type: [CrearReservaResponseDto] })
  async listar(
    @Query('autoId') autoId?: string,
    @Query('clienteId') clienteId?: string,
  ): Promise<ObtenerReservaResponseDto[]> {
    if (autoId) {
      return this.listarReservasUseCase.executePorAuto(autoId);
    }
    if (clienteId) {
      return this.listarReservasUseCase.executePorCliente(clienteId);
    }
    return this.listarReservasUseCase.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una reserva por ID' })
  @ApiParam({ name: 'id', description: 'ID de la reserva' })
  @ApiResponse({ status: 200, description: 'Reserva encontrada', type: CrearReservaResponseDto })
  @ApiResponse({ status: 404, description: 'Reserva no encontrada' })
  async obtener(@Param('id') id: string): Promise<ObtenerReservaResponseDto> {
    return this.obtenerReservaUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una reserva' })
  @ApiParam({ name: 'id', description: 'ID de la reserva' })
  @ApiResponse({ status: 200, description: 'Reserva actualizada', type: CrearReservaResponseDto })
  @ApiResponse({ status: 404, description: 'Reserva no encontrada' })
  async actualizar(
    @Param('id') id: string,
    @Body() dto: ActualizarReservaRequestDto,
  ): Promise<ObtenerReservaResponseDto> {
    return this.actualizarReservaUseCase.execute(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una reserva' })
  @ApiParam({ name: 'id', description: 'ID de la reserva' })
  @ApiResponse({ status: 204, description: 'Reserva eliminada' })
  @ApiResponse({ status: 404, description: 'Reserva no encontrada' })
  async eliminar(@Param('id') id: string): Promise<void> {
    return this.eliminarReservaUseCase.execute(id);
  }

  @Post(':id/devolver')
  @ApiOperation({ summary: 'Registrar la devolución de un auto' })
  @ApiParam({ name: 'id', description: 'ID de la reserva' })
  @ApiResponse({ status: 200, description: 'Devolución registrada', type: CrearReservaResponseDto })
  @ApiResponse({ status: 400, description: 'La reserva no está en curso' })
  @ApiResponse({ status: 404, description: 'Reserva no encontrada' })
  async devolver(
    @Param('id') id: string,
    @Body() dto: DevolverAutoRequestDto,
  ): Promise<ObtenerReservaResponseDto> {
    return this.devolverAutoUseCase.execute(id, dto);
  }
}
