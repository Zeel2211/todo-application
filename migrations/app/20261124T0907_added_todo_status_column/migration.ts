#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/186c1306cdc7d206e6fc02e1c59257543e685b679ba3838477bc1864c14dfca7/contract';
import startContract from '../../snapshots/186c1306cdc7d206e6fc02e1c59257543e685b679ba3838477bc1864c14dfca7/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/709be1231bc1e4438179e6a5cf706856ecd0baabed1fd83f1a04f5dcc0cdf71e/contract';
import endContract from '../../snapshots/709be1231bc1e4438179e6a5cf706856ecd0baabed1fd83f1a04f5dcc0cdf71e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'Todo', column: 'todoStaus' }),
      this.addColumn({
        schema: 'public',
        table: 'Todo',
        column: col('todoStatus', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
