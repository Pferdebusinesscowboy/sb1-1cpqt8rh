import React, { useState } from 'react';
import { Camera, FileText, Smartphone, CheckCircle, Info, ArrowRight, Star, Users, Shield } from 'lucide-react';

interface LandingPageProps {
  onStartAnalysis: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartAnalysis }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  // Placeholder images - replace with actual screenshots
  const screenshots = [
    '/api/placeholder/800/600?text=Startscreen',
    '/api/placeholder/800/600?text=Analyse-Formular',
    '/api/placeholder/800/600?text=Fotodokumentation',
    '/api/placeholder/800/600?text=PDF-Export',
    '/api/placeholder/800/600?text=Übersicht'
  ];

  const features = [
    { icon: CheckCircle, title: '7 Analyseschritte', description: 'Strukturierte Erfassung aller wichtigen Hufparameter' },
    { icon: Smartphone, title: 'Mobil-optimiert', description: 'Perfekt für den Einsatz direkt am Stall' },
    { icon: Shield, title: 'LTZ-konform', description: 'Entspricht den aktuellen Ausbildungsstandards' }
  ];

  const pricingPlans = [
    {
      name: 'Basic',
      price: 'Kostenfrei',
      features: ['Max. 5 Analysen', '1 Gerät', 'Basis-PDF Export'],
      buttonText: 'Kostenlos starten',
      popular: false
    },
    {
      name: 'Standard',
      price: '19€/Monat',
      features: ['Unbegrenzte Analysen', 'PDF-Export', 'Kundenzuweisung', 'Cloud-Speicherung'],
      buttonText: 'Standard wählen',
      popular: true
    },
    {
      name: 'Premium',
      price: '49€/Monat',
      features: ['Teamzugang', 'Analysevergleich', 'Erweiterte Tools', 'Priority Support'],
      buttonText: 'Premium wählen',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Hufanalysebogen –<br />
            <span className="text-blue-600">HufManager Edition</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            Professionelles Tool zur digitalen Hufanalyse für Hufbearbeiter:innen und Auszubildende. 
            Erstellen Sie strukturierte, dokumentierte Analysen mit PDF-Export.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <feature.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

          <button
            onClick={onStartAnalysis}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
          >
            Jetzt Analyse starten
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Screenshot Gallery */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">👀 Ein Blick ins Tool</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Hier siehst du echte Screenshots des digitalen Hufanalyse-Tools. Vom Start der Analyse 
              über die Fotodokumentation bis zur fertigen PDF-Auswertung – alles direkt am Stall, 
              mobil und papierlos.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-2xl p-6">
              <img
                src={screenshots[activeImageIndex]}
                alt={`Screenshot ${activeImageIndex + 1}`}
                className="w-full h-96 object-cover rounded-lg mb-4"
              />
              <div className="flex justify-center gap-2">
                {screenshots.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`w-16 h-12 rounded border-2 transition-all duration-300 ${
                      index === activeImageIndex
                        ? 'border-blue-600 shadow-md'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={screenshots[index]}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover rounded"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">💰 Preise & Pakete</h2>
            <p className="text-lg text-gray-700">Wählen Sie das passende Paket für Ihre Bedürfnisse</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-lg p-8 relative transition-transform duration-300 hover:scale-105 ${
                  plan.popular ? 'border-2 border-blue-500 ring-4 ring-blue-100' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold inline-flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      Beliebt
                    </span>
                  </div>
                )}
                
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-blue-600 mb-6">{plan.price}</div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-colors duration-300 ${
                    plan.popular
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-8 border-t border-gray-200">
          <p className="text-gray-600">© 2025 HufManager Edition - Professionelle Hufanalyse</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;