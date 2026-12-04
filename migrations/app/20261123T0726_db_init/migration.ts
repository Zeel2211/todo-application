#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/890c2b61438d55fafa14c3c14a6969fe12544a55033d4a6b64449ae0309c71d7/contract';
import endContract from '../../snapshots/890c2b61438d55fafa14c3c14a6969fe12544a55033d4a6b64449ae0309c71d7/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/920a87b50729a867e21706dd0fa5c3739e273a84ed89eb2f3525633b2d6ef85c/contract';
import startContract from '../../snapshots/920a87b50729a867e21706dd0fa5c3739e273a84ed89eb2f3525633b2d6ef85c/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropTable({ schema: 'public', table: 'Post' }),
      this.createTable({
        schema: 'public',
        table: 'Todo',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('todoDescription', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('todoIcon', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('todoName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Todo',
        index: 'Todo_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Todo',
        foreignKey: {
          name: 'Todo_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
