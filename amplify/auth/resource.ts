import { defineAuth } from '@aws-amplify/backend';

/**
 * Define and configure your auth resource
 * @see https://docs.amplify.aws/gen2/build-a-backend/auth
 * 
 * Note: Amplify Gen 2 does not support disabling self-signup via defineAuth.
 * To restrict user creation to admins only, you need to:
 * 1. Use Cognito User Pool settings directly via CDK
 * 2. Or implement a pre-signup Lambda trigger that rejects all signups
 * 3. Or manage users only through AWS Console/API
 * 
 * For now, keeping standard email-based authentication.
 * Users can sign up, but you can disable/delete unwanted accounts via Cognito Console.
 */
export const auth = defineAuth({
  loginWith: {
    email: true,
  },
  userAttributes: {
    email: {
      required: true,
      mutable: true,
    },
  },
});
