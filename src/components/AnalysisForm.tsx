import React, { useState } from 'react';
import { ArrowLeft, Camera, FileText, Info, CheckCircle, Circle, AlertCircle } from 'lucide-react';
import GeneralInfo from './analysis/GeneralInfo';
import HoofAnalysis from './analysis/HoofAnalysis';
import PhotoDocumentation from './analysis/PhotoDocumentation';
import SignatureField from './analysis/SignatureField';
import PDFExport from './analysis/PDFExport';

interface AnalysisFormProps {
  onBackToLanding: () => void;
}

const AnalysisForm: React.FC<AnalysisFormProps> = ({ onBackToLanding }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [formData, setFormData] = useState({
    general: {},
    hoofData: {},
    photos: {},
    signature: null
  });

  const steps = [
    { id: 1, title: 'Allgemeine Angaben', icon: FileText },
    { id: 2, title: 'Hufzustand VL', icon: Circle },
    { id: 3, title: 'Hufzustand VR', icon: Circle },
    { id: 4, title: 'Hufzustand HL', icon: Circle },
    { id: 5, title: 'Hufzustand HR', icon: Circle },
    { id: 6, title: 'Fotodokumentation', icon: Camera },
    { id: 7, title: 'Unterschrift & Export', icon: CheckCircle }
  ];

  const markStepCompleted = (step: number) => {
    if (!completedSteps.includes(step)) {
      setCompletedSteps([...completedSteps, step]);
    }
  };

  const updateFormData = (section: string, data: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section as keyof typeof prev], ...data }
    }));
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <GeneralInfo
            data={formData.general}
            onUpdate={(data) => updateFormData('general', data)}
            onComplete={() => markStepCompleted(1)}
          />
        );
      case 2:
      case 3:
      case 4:
      case 5:
        const hoofPosition = currentStep === 2 ? 'FL' : currentStep === 3 ? 'FR' : currentStep === 4 ? 'HL' : 'HR';
        const hoofName = currentStep === 2 ? 'Vorne Links' : currentStep === 3 ? 'Vorne Rechts' : currentStep === 4 ? 'Hinten Links' : 'Hinten Rechts';
        return (
          <HoofAnalysis
            position={hoofPosition}
            title={hoofName}
            data={formData.hoofData}
            onUpdate={(data) => updateFormData('hoofData', data)}
            onComplete={() => markStepCompleted(currentStep)}
          />
        );
      case 6:
        return (
          <PhotoDocumentation
            data={formData.photos}
            onUpdate={(data) => updateFormData('photos', data)}
            onComplete={() => markStepCompleted(6)}
          />
        );
      case 7:
        return (
          <div className="space-y-6">
            <SignatureField
              signature={formData.signature}
              onUpdate={(signature) => updateFormData('signature', signature)}
            />
            <PDFExport
              formData={formData}
              onComplete={() => markStepCompleted(7)}
            />
          </div>
        );
      default:
        return <div>Schritt nicht gefunden</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBackToLanding}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Zurück zur Startseite
            </button>
            <h1 className="text-xl font-semibold text-gray-900">Hufanalyse</h1>
            <div className="w-32"></div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-gray-900">
              Schritt {currentStep} von {steps.length}: {steps[currentStep - 1].title}
            </h2>
            <div className="text-sm text-gray-600">
              {completedSteps.length} / {steps.length} abgeschlossen
            </div>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => setCurrentStep(step.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    currentStep === step.id
                      ? 'bg-blue-600 text-white'
                      : completedSteps.includes(step.id)
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {completedSteps.includes(step.id) ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <step.icon className="w-4 h-4" />
                  )}
                  <span className="text-sm font-medium">{step.title}</span>
                </button>
                {index < steps.length - 1 && (
                  <div className="w-6 h-0.5 bg-gray-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            {renderCurrentStep()}
            
            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              <button
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Zurück
              </button>
              <button
                onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}
                disabled={currentStep === steps.length}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Weiter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisForm;