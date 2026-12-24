#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/87268e2c93da0469843c5b06968759c46a77feba9b0608036e9315438f100cc9/contract.js';
import startContract from '../../snapshots/87268e2c93da0469843c5b06968759c46a77feba9b0608036e9315438f100cc9/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/aa06d5fc0835b29fced91d7844b7df6417b37be74bc69bb225391e04abbaad23/contract.js';
import endContract from '../../snapshots/aa06d5fc0835b29fced91d7844b7df6417b37be74bc69bb225391e04abbaad23/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';


export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'passwordHash',
        type: 'text',
        temporaryDefault: sql`'$2b$10$Uz3U4mBwsgUKte9bQKBNX.5LGJjYw1Z9Qvhxzy4gxdZrahpUU9/N2'`,      
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);