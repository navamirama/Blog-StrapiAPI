// // ~/strapi-aws-s3/backend/config/middlewares.js

// module.exports = [
//   "strapi::errors",
//   /* Replace 'strapi::security', with this snippet */
//   /* Beginning of snippet */
//   {
//     name: "strapi::security",
//     config: {
//       contentSecurityPolicy: {
//         useDefaults: true,
//         directives: {
//           "connect-src": ["'self'", "https:"],
//           "img-src": [
//             "'self'",
//             "data:",
//             "blob:",
//             "dl.airtable.com",
//             "strapi-blog-nr.s3.amazonaws.com",
//           ],
//           "media-src": [
//             "'self'",
//             "data:",
//             "blob:",
//             "dl.airtable.com",
//             "strapi-blog-nr.s3.amazonaws.com",
//           ],
//           upgradeInsecureRequests: null,
//         },
//       },
//     },
//   },
//   /* End of snippet */
//   "strapi::cors",
//   "strapi::poweredBy",
//   "strapi::logger",
//   "strapi::query",
//   "strapi::body",
//   "strapi::session",
//   "strapi::favicon",
//   "strapi::public",
// ];

// const BUCKET = process.env.AWS_BUCKET;
// const BUCKET_URL = `https://${BUCKET}.s3.amazonaws.com`;

// module.exports = [
//   "strapi::errors",
//   "strapi::security",
//   "strapi::cors",
//   "strapi::poweredBy",
//   "strapi::logger",
//   "strapi::query",
//   "strapi::body",
//   "strapi::session",
//   "strapi::favicon",
//   "strapi::public",
//   {
//     name: "strapi::security",
//     config: {
//       contentSecurityPolicy: {
//         useDefaults: true,
//         directives: {
//           "connect-src": ["'self'", "https:"],
//           "img-src": ["'self'", "data:", "blob:", BUCKET_URL],
//           "media-src": ["'self'", "data:", "blob:", BUCKET_URL],
//           upgradeInsecureRequests: null,
//         },
//       },
//     },
//   },
// ];

module.exports = [
  "strapi::errors",
  {
    name: "strapi::security",
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          "connect-src": ["'self'", "https:"],
          "img-src": ["'self'", "data:", "blob:", "*.amazonaws.com"],
          "media-src": ["'self'", "data:", "blob:"],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
  "strapi::cors",
  "strapi::poweredBy",
  "strapi::logger",
  "strapi::query",
  "strapi::body",
  "strapi::favicon",
  "strapi::public",
];
