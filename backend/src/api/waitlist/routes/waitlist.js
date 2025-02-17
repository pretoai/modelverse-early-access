'use strict';

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/waitlist',
      handler: 'waitlist.create',
      config: {
        policies: ['global::rate-limit']
      }
    },
    {
      method: 'POST',
      path: '/waitlist/verify',
      handler: 'waitlist.verify',
      config: {
        policies: ['global::rate-limit']
      }
    },
    {
      method: 'GET',
      path: '/waitlist/status/:email',
      handler: 'waitlist.status',
      config: {
        policies: ['global::rate-limit']
      }
    }
  ]
};
