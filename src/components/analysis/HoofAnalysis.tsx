import React, { useState } from 'react';
import { Info, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface HoofAnalysisProps {
  position: string;
  title: string;
  data: any;
  onUpdate: (data: any) => void;
  onComplete: () => void;
}

const HoofAnalysis: React.FC<HoofAnalysisProps> = ({ position, title, data, onUpdate, onComplete }) => {
  const currentData = data[position] || {};
  
  const [formData, setFormData] = useState({
    // Hufkapsel
    hornQuality: currentData.hornQuality || '',
    hornColor: currentData.hornColor || '',
    cracks: currentData.cracks || false,
    cracksDescription: currentData.cracksDescription || '',
    
    // Hufwand
    wallThickness: currentData.wallThickness || '',
    wallAngle: currentData.wallAngle || '',
    wallRings: currentData.wallRings || false,
    
    // Sohle
    soleThickness: currentData.soleThickness || '',
    soleConcavity: currentData.soleConcavity || '',
    bruises: currentData.bruises || false,
    
    // Strahl
    frogHealth: currentData.frogHealth || '',
    thrush: currentData.thrush || false,
    
    // Trachten
    heelHeight: currentData.heelHeight || '',
    heelBalance: currentData.heelBalance || '',
    
    // Weiße Linie
    whiteLineHealth: currentData.whiteLineHealth || '',
    separation: currentData.separation || false,
    
    // Gesamtbewertung
    overallRating: currentData.overallRating || '',
    notes: currentData.notes || ''
  });

  const handleChange = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onUpdate({ [position]: newData });
  };

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'gut': return 'text-green-600 bg-green-100';
      case 'okay': return 'text-yellow-600 bg-yellow-100';
      case 'schlecht': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRatingIcon = (rating: string) => {
    switch (rating) {
      case 'gut': return CheckCircle;
      case 'okay': return AlertTriangle;
      case 'schlecht': return XCircle;
      default: return Info;
    }
  };

  const assessmentSections = [
    {
      title: 'Hufkapsel',
      fields: [
        { key: 'hornQuality', label: 'Hornqualität', type: 'select', options: ['gut', 'okay', 'schlecht'] },
        { key: 'hornColor', label: 'Hornfarbe', type: 'text' },
        { key: 'cracks', label: 'Risse vorhanden', type: 'checkbox' },
        { key: 'cracksDescription', label: 'Beschreibung der Risse', type: 'textarea', condition: formData.cracks }
      ]
    },
    {
      title: 'Hufwand',
      fields: [
        { key: 'wallThickness', label: 'Wandstärke', type: 'select', options: ['normal', 'dünn', 'dick'] },
        { key: 'wallAngle', label: 'Wandwinkel', type: 'select', options: ['korrekt', 'zu steil', 'zu flach'] },
        { key: 'wallRings', label: 'Ringe/Rillen sichtbar', type: 'checkbox' }
      ]
    },
    {
      title: 'Sohle',
      fields: [
        { key: 'soleThickness', label: 'Sohlenstärke', type: 'select', options: ['ausreichend', 'dünn', 'dick'] },
        { key: 'soleConcavity', label: 'Sohlenwölbung', type: 'select', options: ['gut', 'flach', 'übermäßig'] },
        { key: 'bruises', label: 'Druckstellen/Einblutungen', type: 'checkbox' }
      ]
    },
    {
      title: 'Strahl',
      fields: [
        { key: 'frogHealth', label: 'Strahlzustand', type: 'select', options: ['gesund', 'fäulnis', 'atrophiert'] },
        { key: 'thrush', label: 'Strahlfäule', type: 'checkbox' }
      ]
    },
    {
      title: 'Trachten',
      fields: [
        { key: 'heelHeight', label: 'Trachtenhöhe', type: 'select', options: ['ausgeglichen', 'ungleich', 'zu niedrig', 'zu hoch'] },
        { key: 'heelBalance', label: 'Trachtenbalance', type: 'select', options: ['ausbalanciert', 'seitlich ungleich'] }
      ]
    },
    {
      title: 'Weiße Linie',
      fields: [
        { key: 'whiteLineHealth', label: 'Zustand weiße Linie', type: 'select', options: ['intakt', 'verfärbt', 'ausgefranst'] },
        { key: 'separation', label: 'Separation/Hohle Wand', type: 'checkbox' }
      ]
    }
  ];

  const isFormComplete = formData.overallRating !== '';

  React.useEffect(() => {
    if (isFormComplete) {
      onComplete();
    }
  }, [isFormComplete, onComplete]);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
          {position}
        </div>
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <div className="group relative">
          <Info className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-help" />
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-80 p-3 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
            Bewerten Sie systematisch alle Bereiche des Hufs. Verwenden Sie das Ampelsystem: 
            Grün = gut, Gelb = okay/behandlungsbedürftig, Rot = schlecht/dringend behandlungsbedürftig
          </div>
        </div>
      </div>

      {assessmentSections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{section.title}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {section.fields.map((field, fieldIndex) => {
              if (field.condition !== undefined && !field.condition) return null;
              
              return (
                <div key={fieldIndex} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}
                  </label>
                  
                  {field.type === 'select' && (
                    <select
                      value={formData[field.key as keyof typeof formData] as string}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    >
                      <option value="">Bitte wählen...</option>
                      {field.options?.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  )}
                  
                  {field.type === 'text' && (
                    <input
                      type="text"
                      value={formData[field.key as keyof typeof formData] as string}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    />
                  )}
                  
                  {field.type === 'checkbox' && (
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData[field.key as keyof typeof formData] as boolean}
                        onChange={(e) => handleChange(field.key, e.target.checked)}
                        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="text-gray-700">Ja</span>
                    </label>
                  )}
                  
                  {field.type === 'textarea' && (
                    <textarea
                      value={formData[field.key as keyof typeof formData] as string}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Gesamtbewertung */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Gesamtbewertung</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Ampel-Bewertung für {title}
            </label>
            <div className="flex gap-4">
              {[
                { value: 'gut', label: 'Gut', color: 'bg-green-500', textColor: 'text-green-700' },
                { value: 'okay', label: 'Okay', color: 'bg-yellow-500', textColor: 'text-yellow-700' },
                { value: 'schlecht', label: 'Schlecht', color: 'bg-red-500', textColor: 'text-red-700' }
              ].map(option => {
                const Icon = getRatingIcon(option.value);
                return (
                  <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name={`rating-${position}`}
                      value={option.value}
                      checked={formData.overallRating === option.value}
                      onChange={(e) => handleChange('overallRating', e.target.value)}
                      className="sr-only"
                    />
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      formData.overallRating === option.value
                        ? getRatingColor(option.value)
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}>
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{option.label}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Anmerkungen zu {title}
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
              placeholder="Besondere Beobachtungen, Empfehlungen..."
            />
          </div>
        </div>
      </div>

      {isFormComplete && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <span className="text-green-800 font-medium">Analyse für {title} abgeschlossen</span>
        </div>
      )}
    </div>
  );
};

export default HoofAnalysis;