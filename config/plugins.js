// const crypto = require("crypto");
// module.exports = ({ env }) => {
//   return {
//     "user-permissions": {
//       config: {
//         jwtSecret: env("JWT_SECRET"),
//       },
//     },
//   };
// };

"use strict";

module.exports = {
  default: ({ env }) => ({
    jwtSecret: env("JWT_SECRET"),
    jwt: {
      expiresIn: "30d",
    },
    ratelimit: {
      interval: 60000,
      max: 10,
    },
    layout: {
      user: {
        actions: {
          create: "contentManagerUser.create", // Use the User plugin's controller.
          update: "contentManagerUser.update",
        },
      },
    },
    upload: {
      config: {
        provider: "cloudinary",
        providerOptions: {
          cloud_name: env("CLOUDINARY_NAME"),
          api_key: env("CLOUDINARY_KEY"),
          api_secret: env("CLOUDINARY_SECRET"),
        },
        actionOptions: {
          upload: {},
          delete: {},
        },
      },
    },
  }),
  validator() {},
};
