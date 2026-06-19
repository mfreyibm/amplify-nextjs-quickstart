import { defineStorage } from '@aws-amplify/backend';

/**
 * Define and configure your storage resource
 * @see https://docs.amplify.aws/gen2/build-a-backend/storage
 */
export const storage = defineStorage({
  name: 'fireflyImages',
  access: (allow) => ({
    'original/{entity_id}/*': [
      allow.entity('identity').to(['read', 'write', 'delete']),
    ],
    'processed/{entity_id}/*': [
      allow.entity('identity').to(['read', 'write', 'delete']),
    ],
    'masks/{entity_id}/*': [
      allow.entity('identity').to(['read', 'write', 'delete']),
    ],
    'temp/*': [
      allow.authenticated.to(['read', 'write', 'delete']),
    ],
  }),
});
