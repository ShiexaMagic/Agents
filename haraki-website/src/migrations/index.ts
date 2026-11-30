import * as migration_20261129_091642_initial from './20261129_091642_initial';
import * as migration_20261130_192817_content_v2 from './20261130_192817_content_v2';

export const migrations = [
  {
    up: migration_20261129_091642_initial.up,
    down: migration_20261129_091642_initial.down,
    name: '20261129_091642_initial',
  },
  {
    up: migration_20261130_192817_content_v2.up,
    down: migration_20261130_192817_content_v2.down,
    name: '20261130_192817_content_v2'
  },
];
