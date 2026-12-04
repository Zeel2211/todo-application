#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/5280a2602122d1ab4981d34d7b8f7732c005640be350b278e71f7001a019c9f6/contract';
import endContract from '../../snapshots/5280a2602122d1ab4981d34d7b8f7732c005640be350b278e71f7001a019c9f6/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/890c2b61438d55fafa14c3c14a6969fe12544a55033d4a6b64449ae0309c71d7/contract';
import startContract from '../../snapshots/890c2b61438d55fafa14c3c14a6969fe12544a55033d4a6b64449ae0309c71d7/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'password',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
