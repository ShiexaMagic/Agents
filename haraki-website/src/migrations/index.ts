import * as migration_20261129_091642_initial from './20261129_091642_initial';
import * as migration_20261130_192817_content_v2 from './20261130_192817_content_v2';
import * as migration_20261130_205454_media_posters from './20261130_205454_media_posters';
import * as migration_20261130_210659_blob_object_key from './20261130_210659_blob_object_key';
import * as migration_20261130_213827_seed_human_edited from './20261130_213827_seed_human_edited';

export const migrations = [
  {
    up: migration_20261129_091642_initial.up,
    down: migration_20261129_091642_initial.down,
    name: '20261129_091642_initial',
  },
  {
    up: migration_20261130_192817_content_v2.up,
    down: migration_20261130_192817_content_v2.down,
    name: '20261130_192817_content_v2',
  },
  {
    up: migration_20261130_205454_media_posters.up,
    down: migration_20261130_205454_media_posters.down,
    name: '20261130_205454_media_posters',
  },
  {
    up: migration_20261130_210659_blob_object_key.up,
    down: migration_20261130_210659_blob_object_key.down,
    name: '20261130_210659_blob_object_key',
  },
  {
    up: migration_20261130_213827_seed_human_edited.up,
    down: migration_20261130_213827_seed_human_edited.down,
    name: '20261130_213827_seed_human_edited'
  },
];
