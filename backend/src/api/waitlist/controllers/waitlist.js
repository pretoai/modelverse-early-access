'use strict';

const { createCoreController } = require('@strapi/strapi').factories;
const crypto = require('crypto');

module.exports = createCoreController('api::waitlist.waitlist', ({ strapi }) => ({
  async create(ctx) {
    const { email, businessRole } = ctx.request.body;

    // Check if email already exists
    const existingEntry = await strapi.db.query('api::waitlist.waitlist').findOne({
      where: { email }
    });

    if (existingEntry) {
      return ctx.conflict('Email already registered');
    }

    // Generate verification token
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const tokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

    // Create waitlist entry
    const entry = await strapi.entityService.create('api::waitlist.waitlist', {
      data: {
        email,
        businessRole,
        verificationToken,
        tokenExpiry,
        attempts: 0,
        status: 'pending'
      },
    });

    // Send verification email
    try {
      await strapi.plugins['email'].services.email.send({
        to: email,
        subject: 'Verify your waitlist registration',
        html: `
          <h2>Welcome to Cascade!</h2>
          <p>Click the button below to verify your email address. This link will expire in 1 hour.</p>
          <a href="${process.env.FRONTEND_URL}/verify?token=${verificationToken}" 
             style="display: inline-block; padding: 12px 24px; background-color: #4F46E5; color: white; text-decoration: none; border-radius: 6px;">
            Verify Email
          </a>
          <p>If you didn't request this, please ignore this email.</p>
        `
      });
    } catch (error) {
      console.error('Email sending failed:', error);
      // Continue even if email fails - we'll handle retry logic in the frontend
    }

    // Return sanitized response
    return {
      success: true,
      message: 'Verification email sent',
      expiryTime: tokenExpiry
    };
  },

  async verify(ctx) {
    const { token } = ctx.request.body;

    // Find entry by token
    const entry = await strapi.db.query('api::waitlist.waitlist').findOne({
      where: { verificationToken: token }
    });

    if (!entry) {
      return ctx.notFound('Invalid verification token');
    }

    // Check if already verified
    if (entry.status === 'verified') {
      return ctx.badRequest('Email already verified');
    }

    // Check if blocked
    if (entry.status === 'blocked') {
      return ctx.forbidden('Too many verification attempts');
    }

    // Check token expiry
    if (new Date() > new Date(entry.tokenExpiry)) {
      return ctx.badRequest('Verification token expired');
    }

    // Check attempts
    if (entry.attempts >= 3) {
      await strapi.entityService.update('api::waitlist.waitlist', entry.id, {
        data: { status: 'blocked' }
      });
      return ctx.forbidden('Too many verification attempts');
    }

    // Update attempts
    await strapi.entityService.update('api::waitlist.waitlist', entry.id, {
      data: {
        attempts: entry.attempts + 1,
        lastAttempt: new Date(),
        status: 'verified',
        verificationToken: null // Clear token after successful verification
      }
    });

    return {
      status: 'verified'
    };
  },

  async status(ctx) {
    const { email } = ctx.params;

    const entry = await strapi.db.query('api::waitlist.waitlist').findOne({
      where: { email }
    });

    if (!entry) {
      return ctx.notFound('Email not found');
    }

    // Calculate cooldown
    const cooldownRemaining = entry.lastAttempt 
      ? Math.max(0, 300000 - (Date.now() - new Date(entry.lastAttempt).getTime())) 
      : 0;

    return {
      status: entry.status,
      attempts: entry.attempts,
      lastAttempt: entry.lastAttempt,
      isInCooldown: cooldownRemaining > 0,
      cooldownRemaining
    };
  }
}));
