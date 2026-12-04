#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/186c1306cdc7d206e6fc02e1c59257543e685b679ba3838477bc1864c14dfca7/contract';
import endContract from '../../snapshots/186c1306cdc7d206e6fc02e1c59257543e685b679ba3838477bc1864c14dfca7/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/8622be352842b537b689cb2e809499b17f951900fdea568b613006cf86651b55/contract';
import startContract from '../../snapshots/8622be352842b537b689cb2e809499b17f951900fdea568b613006cf86651b55/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'Todo',
        column: col('todoStaus', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
