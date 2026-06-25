module.exports = targets => {
    const { specialFeatures } = targets.of('@magento/pwa-buildpack');
    specialFeatures.tap(flags => {
        /**
         *  Wee need to activate esModules, cssModules and GQL Queries to allow build pack to load our extension
         * {@link https://magento.github.io/pwa-studio/pwa-buildpack/reference/configure-webpack/#special-flags}.
         */
        flags[targets.name] = {
            esModules: true,
            cssModules: true,
            graphqlQueries: true
        };
    });

    const { checkoutPagePaymentTypes } = targets.of('@magento/venia-ui');
    checkoutPagePaymentTypes.tap(payments =>
        payments.add({
            paymentCode: 'cashondelivery',
            importPath:
                '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/cashOnDelivery.js'
        })
    );

    checkoutPagePaymentTypes.tap(payments =>
        payments.add({
            paymentCode: 'zelle',
            importPath:
                '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/zelle.js'
        })
    );

    checkoutPagePaymentTypes.tap(payments =>
        payments.add({
            paymentCode: 'banesco',
            importPath:
                '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/banesco.js'
        })
    );

    checkoutPagePaymentTypes.tap(payments =>
        payments.add({
            paymentCode: 'movil',
            importPath:
                '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/movil.js'
        })
    );

    checkoutPagePaymentTypes.tap(payments =>
        payments.add({
            paymentCode: 'hs_bank_transfer',
            importPath:
                '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/bankTransfer.js'
        })
    );

    checkoutPagePaymentTypes.tap(payments =>
        payments.add({
            paymentCode: 'checkmo',
            importPath:
                '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/checkmo.js'
        })
    );

    checkoutPagePaymentTypes.tap(payments =>
        payments.add({
            paymentCode: 'stripe_payments',
            importPath:
            '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/stripeCard.js'
        })
    );
};
