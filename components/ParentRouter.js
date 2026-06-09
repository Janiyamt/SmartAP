'use strict';

module.exports = {
  metadata: () => ({
    name: 'ParentRouter',
    properties: {
      userAction: { required: true, type: 'string' },
    },
    supportedActions: [
      'submit_po',
      'submit_non_po',
      'check_invoice',
      'check_payment',
      'view_rejected',
      'help_submission',
      'contact_ap',
      'unknown'
    ]
  }),

  invoke: async (context) => {
    const { userAction } = context.properties();
    const action = (userAction || '').toLowerCase().trim();

    // If no action yet, wait for user input
    if (!action) {
      context.keepTurn(false);
      return;
    }

    if (action.includes('po invoice') || action.includes('submit po') || action.includes('po inv')) {
      context.keepTurn(true);
      context.transition('submit_po');
    } else if (action.includes('non-po') || action.includes('non po') || action.includes('nonpo')) {
      context.keepTurn(true);
      context.transition('submit_non_po');
    } else if (action.includes('invoice status') || action.includes('check invoice')) {
      context.keepTurn(true);
      context.transition('check_invoice');
    } else if (action.includes('payment status') || action.includes('check payment')) {
      context.keepTurn(true);
      context.transition('check_payment');
    } else if (action.includes('rejected') || action.includes('view rejected')) {
      context.keepTurn(true);
      context.transition('view_rejected');
    } else if (action.includes('help') || action.includes('submission')) {
      context.keepTurn(true);
      context.transition('help_submission');
    } else if (action.includes('contact') || action.includes('ap team')) {
      context.keepTurn(true);
      context.transition('contact_ap');
    } else {
      context.keepTurn(false);
      context.transition('unknown');
    }
  }
};