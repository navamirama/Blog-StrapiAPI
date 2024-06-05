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
