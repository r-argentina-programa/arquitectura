import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityRepository, MikroORM } from '@mikro-orm/core';
import { Cliente } from '../../../../domain/entities/cliente.entity';
import { ClienteEntity } from '../../../database/entities/cliente.entity';
import { IEliminarClienteRepository } from '../../../../application/use-cases/clientes/eliminar-cliente/eliminar-cliente.repository.interface';

@Injectable()
export class EliminarClienteRepository implements IEliminarClienteRepository {
  constructor(
    @InjectRepository(ClienteEntity)
    private readonly repository: EntityRepository<ClienteEntity>,
    private readonly orm: MikroORM,
  ) {}

  async obtenerPorId(id: string): Promise<Cliente | null> {
    const entity = await this.repository.findOne({ id });
    if (!entity) {
      return null;
    }
    return this.aDominio(entity);
  }

  async eliminar(id: string): Promise<void> {
    return this.orm.em.transactional(async (em) => {
      const entity = await this.repository.findOne({ id });
      if (entity) {
        await em.remove(entity).flush();
      }
    });
  }

  private aDominio(entity: ClienteEntity): Cliente {
    return Cliente.reconstruct({
      id: entity.id,
      nombre: entity.nombre,
      apellido: entity.apellido,
      dni: entity.dni,
      telefono: entity.telefono,
      email: entity.email,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }
}
