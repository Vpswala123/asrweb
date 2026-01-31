const Pricing = ({ isVisible }) => {
  const plans = [
    {
      name: 'Starter',
      price: '29',
      description: 'Perfect for individuals and small teams getting started',
      features: [
        '5 Team Members',
        '10 GB Storage',
        'Basic Analytics',
        'Email Support',
        'Mobile App Access',
      ],
      highlighted: false,
    },
    {
      name: 'Professional',
      price: '79',
      description: 'Best for growing teams and businesses',
      features: [
        '25 Team Members',
        '100 GB Storage',
        'Advanced Analytics',
        'Priority Support',
        'Custom Integrations',
        'API Access',
      ],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: '199',
      description: 'For large organizations with advanced needs',
      features: [
        'Unlimited Team Members',
        'Unlimited Storage',
        'Custom Analytics',
        '24/7 Phone Support',
        'Dedicated Account Manager',
        'Custom Solutions',
        'SLA Guarantee',
      ],
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600">
            Choose the perfect plan for your needs. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ${
                plan.highlighted
                  ? 'border-4 border-primary-500 transform md:-translate-y-4'
                  : 'border-2 border-gray-100'
              } ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.highlighted && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-600 ml-2">/month</span>
                </div>

                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 mb-8 ${
                    plan.highlighted
                      ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-xl'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </button>

                <div className="space-y-4">
                  <div className="text-sm font-semibold text-gray-900 mb-4">What's included:</div>
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-3">
                      <svg
                        className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className={`text-center mt-12 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <p className="text-gray-600">
            Need a custom plan?{' '}
            <a href="#contact" className="text-primary-600 font-semibold hover:text-primary-700">
              Contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
