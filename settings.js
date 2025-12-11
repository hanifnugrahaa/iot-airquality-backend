module.exports = {
  // Port dari environment variable (cloud akan set ini)
  uiPort: process.env.PORT || 1880,
  
  // Allow CORS untuk React di Netlify
  httpNodeCors: {
    origin: "*",
    methods: "GET,PUT,POST,DELETE"
  },
  
  // WebSocket settings
  webSocketNode: {
    enabled: true
  },
  
  // Default flow file
  flowFile: 'flows.json',
  
  // Credential encryption
  credentialSecret: process.env.NODE_RED_CREDENTIAL_SECRET || "airquality-secret-key",
  
  // Admin auth (opsional)
  adminAuth: null,
  
  // Logging
  logging: {
    console: {
      level: "info"
    }
  }
};