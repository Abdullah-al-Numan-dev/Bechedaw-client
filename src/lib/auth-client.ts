import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  plugins: [
    jwtClient(),
    inferAdditionalFields({
      user: {
        accountType: { type: "string", required: false },
        role: { type: "string", required: false, input: false },
        sellerStatus: { type: "string", required: false, input: false },
        phone: { type: "string", required: false },
        address: { type: "string", required: false },
        businessName: { type: "string", required: false },
        businessDescription: { type: "string", required: false },
      },
    }),
  ],
});