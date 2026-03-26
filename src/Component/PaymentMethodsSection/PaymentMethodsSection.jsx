import React from 'react';
import bankLogo from '../../assets/bank.png';
import easypaisaLogo from '../../assets/Easypaisa.png';
import jazzcashLogo from '../../assets/Jazzcash.png';
import './PaymentMethodsSection.css';

const paymentMethods = [
    {
        title: 'Bank Transfer',
        subtitle: 'Meezan Bank',
        logo: bankLogo,
        accentClass: 'payment-methods__card--bank',
    },
    {
        title: 'Easypaisa',
        subtitle: 'Mobile wallet',
        logo: easypaisaLogo,
        accentClass: 'payment-methods__card--easypaisa',
    },
    {
        title: 'JazzCash',
        subtitle: 'Digital wallet',
        logo: jazzcashLogo,
        accentClass: 'payment-methods__card--jazzcash',
    },
];

function PaymentMethodsSection() {
    return (
        <section className="payment-methods py-5">
            <div className="container">
                <div className="payment-methods__header">
                    <p className="payment-methods__eyebrow">Choose how to pay</p>
                    <h3 className="payment-methods__title">Payment Methods</h3>
                    <p className="payment-methods__subtitle">
                        Select the payment option that is easiest for you. Bank transfer and mobile wallets are all available.
                    </p>
                </div>

                <div className="row g-4 justify-content-center">
                    {paymentMethods.map((method) => (
                        <div className="col-lg-4 col-md-6 col-12" key={method.title}>
                            <button type="button" className={`payment-methods__card ${method.accentClass}`}>
                                <span className="payment-methods__icon-wrap">
                                    <img
                                        src={method.logo}
                                        alt={`${method.title} logo`}
                                        className="payment-methods__logo"
                                        loading="lazy"
                                    />
                                </span>
                                <span className="payment-methods__text">
                                    <span className="payment-methods__name">{method.title}</span>
                                    <span className="payment-methods__desc">{method.subtitle}</span>
                                </span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default PaymentMethodsSection;
