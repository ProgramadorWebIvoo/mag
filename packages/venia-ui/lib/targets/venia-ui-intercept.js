/**
 * @module VeniaUI/Targets
 */
const { Targetables } = require('@magento/pwa-buildpack');
const RichContentRendererList = require('./RichContentRendererList');
const makeRoutesTarget = require('./makeRoutesTarget');
const CheckoutPagePaymentsList = require('./CheckoutPagePaymentsList');
const SavedPaymentTypes = require('./SavedPaymentTypes');

module.exports = veniaTargets => {
    const venia = Targetables.using(veniaTargets);

    venia.setSpecialFeatures(
        'cssModules',
        'esModules',
        'graphqlQueries',
        'rootComponents',
        'upward',
        'i18n'
    );

    makeRoutesTarget(venia);

    const renderers = new RichContentRendererList(venia);

    renderers.add({
        componentName: 'PlainHtmlRenderer',
        importPath: './plainHtmlRenderer'
    });

    const checkoutPagePaymentsList = new CheckoutPagePaymentsList(venia);
    checkoutPagePaymentsList.add({
        paymentCode: 'braintree',
        importPath:
            '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/creditCard'
    });
    checkoutPagePaymentsList.add({
        paymentCode: 'stripe_payments',
        importPath:
            '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/stripeCard'
    });
    checkoutPagePaymentsList.add({
        paymentCode: 'cashondelivery',
        importPath:
            '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/cashOnDelivery'
    });
    checkoutPagePaymentsList.add({
        paymentCode: 'zelle',
        importPath:
            '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/zelle'
    });
    checkoutPagePaymentsList.add({
        paymentCode: 'banesco',
        importPath:
            '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/banesco'
    });
    checkoutPagePaymentsList.add({
        paymentCode: 'movil',
        importPath:
            '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/movil'
    });
    checkoutPagePaymentsList.add({
        paymentCode: 'hs_bank_transfer',
        importPath:
            '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/bankTransfer'
    });
    checkoutPagePaymentsList.add({
        paymentCode: 'checkmo',
        importPath:
            '@magento/venia-ui/lib/components/CheckoutPage/PaymentInformation/checkmo'
    });

    const savedPaymentTypes = new SavedPaymentTypes(venia);
    savedPaymentTypes.add({
        paymentCode: 'braintree',
        importPath:
            '@magento/venia-ui/lib/components/SavedPaymentsPage/creditCard'
    });
};
