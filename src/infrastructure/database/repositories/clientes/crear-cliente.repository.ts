import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityRepository, MikroORM } from '@mikro-orm/core';
import { Cliente } from '../../../../domain/entities/cliente.entity';
import { ClienteEntity } from '../../../database/entities/cliente.entity';
import { ICrearClienteRepository } from '../../../../application/use-cases/clientes/crear-cliente/crear-cliente.repository.interface';

@Injectable()
export class CrearClienteRepository implements ICrearClienteRepository {
  constructor(
    @InjectRepository(ClienteEntity)
    private readonly repository: EntityRepository<ClienteEntity>,
    private readonly orm: MikroORM,
  ) {}

  async crear(cliente: Cliente): Promise<Cliente> {
    return this.orm.em.transactional(async (em) => {
      const entity = new ClienteEntity(
        cliente.nombre,
        cliente.apellido,
        cliente.dni,
        cliente.telefono,
      );
      entity.id = cliente.id;
      entity.email = cliente.email;
      entity.createdAt = cliente.createdAt;
      entity.updatedAt = cliente.updatedAt;
      await em.persist(entity).flush();
      return this.aDominio(entity);
    });
  }

  async existePorDni(dni: string): Promise<boolean> {
    const count = await this.repository.count({ dni });
    return count > 0;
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
