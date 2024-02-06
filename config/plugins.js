const crypto = require("crypto");
module.exports = ({ env }) => {
  return {
    "user-permissions": {
      config: {
        jwtSecret: env("JWT_SECRET"),
      },
    },
  };
};
