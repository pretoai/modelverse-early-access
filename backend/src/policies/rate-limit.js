'use strict';

const rateLimit = {
  waitlist: new Map(),
  verify: new Map(),
  status: new Map()
};

const LIMITS = {
  waitlist: { max: 5, window: 3600000 }, // 5 requests per hour
  verify: { max: 3, window: 300000 },    // 3 requests per 5 minutes
  status: { max: 10, window: 60000 }     // 10 requests per minute
};

const clearOldEntries = (store, window) => {
  const now = Date.now();
  for (const [key, value] of store.entries()) {
    if (now - value.timestamp > window) {
      store.delete(key);
    }
  }
};

module.exports = (config, { strapi }) => {
  return async (ctx, next) => {
    const ip = ctx.request.ip;
    const path = ctx.request.path;
    let store, limit;

    // Determine which limit to apply
    if (path.endsWith('/waitlist')) {
      store = rateLimit.waitlist;
      limit = LIMITS.waitlist;
    } else if (path.includes('/verify')) {
      store = rateLimit.verify;
      limit = LIMITS.verify;
    } else if (path.includes('/status')) {
      store = rateLimit.status;
      limit = LIMITS.status;
    }

    if (store && limit) {
      clearOldEntries(store, limit.window);

      const record = store.get(ip) || { count: 0, timestamp: Date.now() };
      
      if (Date.now() - record.timestamp > limit.window) {
        record.count = 0;
        record.timestamp = Date.now();
      }

      if (record.count >= limit.max) {
        return ctx.tooManyRequests('Rate limit exceeded. Please try again later.');
      }

      record.count++;
      store.set(ip, record);
    }

    await next();
  };
};
