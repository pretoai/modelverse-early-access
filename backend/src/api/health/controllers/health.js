'use strict';

module.exports = {
  async check(ctx) {
    try {
      // Check database connection
      await strapi.db.connection.raw('SELECT 1');

      // Check email service
      const emailConfig = strapi.config.get('plugin.email');
      const isEmailConfigured = emailConfig && emailConfig.provider;

      // Get system metrics
      const metrics = {
        uptime: process.uptime(),
        memoryUsage: process.memoryUsage(),
        timestamp: new Date().toISOString()
      };

      ctx.status = 200;
      return {
        status: 'healthy',
        version: process.env.APP_VERSION || '1.0.0',
        services: {
          database: 'connected',
          email: isEmailConfigured ? 'configured' : 'not_configured'
        },
        metrics
      };
    } catch (error) {
      ctx.status = 503;
      return {
        status: 'unhealthy',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }
  }
};
