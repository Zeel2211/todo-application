#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/3a71940e5c0a37c38e5f14afc889b5629c08f3a34ed05fe3068424cc36de2869/contract';
import startContract from '../../snapshots/3a71940e5c0a37c38e5f14afc889b5629c08f3a34ed05fe3068424cc36de2869/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/8622be352842b537b689cb2e809499b17f951900fdea568b613006cf86651b55/contract';
import endContract from '../../snapshots/8622be352842b537b689cb2e809499b17f951900fdea568b613006cf86651b55/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropColumn({ schema: 'public', table: 'User', column: 'updatedAt' })];
  }
}

MigrationCLI.run(import.meta.url, M);
