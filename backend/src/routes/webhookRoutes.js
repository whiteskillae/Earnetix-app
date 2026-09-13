const express = require('express');
const crypto = require('crypto');
const User = require('../models/User');
const emailQueue = require('../services/emailQueue');

const router = express.Router();

const PLAN_BY_VARIANT = {
  '2115703': {
    plan: 'Basic Starter',
    billingCycle: 'monthly',
    amount: 15,
  },
  '2115650': {
    plan: 'Basic Starter',
    billingCycle: 'yearly',
    amount: 150,
  },
  '2115701': {
    plan: 'Advanced',
    billingCycle: 'monthly',
    amount: 30,
  },
  '2115715': {
    plan: 'Advanced',
    billingCycle: 'yearly',
    amount: 300,
  },
  '2115718': {
    plan: 'Pro',
    billingCycle: 'monthly',
    amount: 50,
  },
  '2115745': {
    plan: 'Pro',
    billingCycle: 'yearly',
    amount: 500,
  },
};

const verifyLemonSqueezySignature = (req) => {
  const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;
  const signature = req.get('X-Signature') || '';

  if (!secret || !signature || !req.rawBody) {
    return false;
  }

  const digest = Buffer.from(
    crypto
      .createHmac('sha256', secret)
      .update(req.rawBody)
      .digest('hex'),
    'utf8'
  );

  const signatureBuffer = Buffer.from(signature, 'utf8');

  if (digest.length !== signatureBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(digest, signatureBuffer);
};

router.post('/lemonsqueezy', async (req, res) => {
  try {
    if (!verifyLemonSqueezySignature(req)) {
      console.error('Invalid Lemon Squeezy webhook signature');
      return res.status(401).json({
        success: false,
        message: 'Invalid webhook signature',
      });
    }

    const eventName = req.body?.meta?.event_name;

    console.log('Lemon Squeezy webhook:', eventName);

    if (
      eventName !== 'subscription_created' &&
      eventName !== 'subscription_updated'
    ) {
      return res.status(200).json({
        success: true,
        received: true,
      });
    }

    const attributes = req.body?.data?.attributes || {};

    // For now, activate only confirmed active subscriptions
    if (attributes.status !== 'active') {
      return res.status(200).json({
        success: true,
        received: true,
      });
    }

    const variantId = String(attributes.variant_id || '');

    const planDetails = PLAN_BY_VARIANT[variantId];

    if (!planDetails) {
      console.error('Unknown Lemon Squeezy variant:', variantId);

      return res.status(200).json({
        success: true,
        received: true,
      });
    }

    const customUserId =
      req.body?.meta?.custom_data?.user_id || null;

    let user = null;

    // Best method: Earnetix user ID passed through checkout
    if (customUserId) {
      user = await User.findById(customUserId);
    }

    // Fallback: match the payment email
    if (!user && attributes.user_email) {
      user = await User.findOne({
        email: attributes.user_email.toLowerCase(),
      });
    }

    if (!user) {
      console.error(
        'Earnetix user not found for Lemon Squeezy payment'
      );

      return res.status(200).json({
        success: true,
        received: true,
      });
    }

    user.membership.status = 'active';
    user.membership.plan = planDetails.plan;
    user.membership.billingCycle = planDetails.billingCycle;
    user.membership.variantId = variantId;

    user.membership.lemonSqueezySubscriptionId =
      String(req.body?.data?.id || '');

    user.membership.startedAt =
      attributes.created_at
        ? new Date(attributes.created_at)
        : new Date();

    user.membership.renewsAt =
      attributes.renews_at
        ? new Date(attributes.renews_at)
        : null;

    await user.save();
    const phone =
  user.phone ||
  user.mobile ||
  user.phoneNumber ||
  'Not provided';

try {
  await emailQueue.sendPaymentNotification({
    name: user.name,
    email: user.email,
    phone,
    plan: planDetails.plan,
    billingCycle: planDetails.billingCycle,
    amount: planDetails.amount,
    subscriptionId: String(req.body?.data?.id || ''),
    paymentDate: attributes.created_at
      ? new Date(attributes.created_at).toISOString()
      : new Date().toISOString(),
  });

  console.log('✅ Admin payment notification email sent');
} catch (emailError) {
  console.error(
    '❌ Payment notification email failed:',
    emailError.message
  );
}

    console.log(
      `✅ Membership activated: ${user.email} - ${planDetails.plan} ${planDetails.billingCycle}`
    );

    return res.status(200).json({
      success: true,
      message: 'Membership activated',
    });
  } catch (error) {
    console.error(
      'Lemon Squeezy webhook error:',
      error
    );

    return res.status(500).json({
      success: false,
      message: 'Webhook processing failed',
    });
  }
});

module.exports = router;