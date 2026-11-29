import * as migration_20261129_091642_initial from './20261129_091642_initial';

export const migrations = [
  {
    up: migration_20261129_091642_initial.up,
    down: migration_20261129_091642_initial.down,
    name: '20261129_091642_initial'
  },
];
