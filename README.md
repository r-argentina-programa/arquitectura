# Rentadora Autos

Proyecto de ejemplo para demostrar **Clean Architecture** con NestJS y MikroORM.

## Slides de la Clase

[Ver presentación](https://docs.google.com/presentation/d/1Hf2pUWK4uaJmgrl4XWM30xRTuxq7r3GYMjdX20GJkQc/edit?slide=id.g3d43dd60a97_0_249#slide=id.g3d43dd60a97_0_249)

## Arquitectura

```
src/
├── domain/           # Entidades puras (sin decoradores)
├── application/     # Casos de uso
├── infrastructure/  # Repositorios, MikroORM
└── presentation/     # Controladores REST
```

### Principios Clave

| Regla | Descripción |
|-------|-------------|
| **Dominio Puro** | Entidades sin decoradores de framework |
| **Repository por Operación** | Un repositorio por caso de uso, no uno gordo |
| **Transacciones** | Siempre usar `transactional()` |
| **Imports Directos** | Sin barrel files |

## Comenzar

```bash
npm install
npm run start:dev
```

## Documentación

- [Arquitectura](./docs/01_ARQUITECTURA.md)
- [Entidades](./docs/02_ENTIDADES.md)
- [Casos de Uso](./docs/03_CASOS_DE_USO.md)
- [API](./docs/04_API.md)
- [Máquina de Estados](./docs/05_MAQUINA_ESTADOS.md)
- [Excepciones](./docs/06_EXCEPCIONES.md)
- [Testing](./docs/07_TESTING.md)
