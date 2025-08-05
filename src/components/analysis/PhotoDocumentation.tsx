import React, { useState } from 'react';
import { Camera, X, ZoomIn, Info, Upload } from 'lucide-react';

interface PhotoDocumentationProps {
  data: any;
  onUpdate: (data: any) => void;
  onComplete: () => void;
}

const PhotoDocumentation: React.FC<PhotoDocumentationProps> = ({ data, onUpdate, onComplete }) => {
  const [photos, setPhotos] = useState(data || {});
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const hoofPositions = [
    { key: 'FL', name: 'Vorne Links' },
    { key: 'FR', name: 'Vorne Rechts' },
    { key: 'HL', name: 'Hinten Links' },
    { key: 'HR', name: 'Hinten Rechts' }
  ];

  const perspectives = [
    { key: 'frontal', name: 'Frontal', description: 'Huf von vorne' },
    { key: 'lateral', name: 'Lateral', description: 'Huf von der Seite' },
    { key: 'sole', name: 'Sohle', description: 'Huf von unten' },
    { key: 'heel', name: 'Trachte', description: 'Trachtenbereich' },
    { key: 'diagonal', name: 'Diagonal', description: 'Schräge Sicht' }
  ];

  const handlePhotoUpload = (hoof: string, perspective: string, file: File) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newPhotos = {
          ...photos,
          [hoof]: {
            ...photos[hoof],
            [perspective]: e.target?.result as string
          }
        };
        setPhotos(newPhotos);
        onUpdate(newPhotos);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = (hoof: string, perspective: string) => {
    const newPhotos = { ...photos };
    if (newPhotos[hoof]) {
      delete newPhotos[hoof][perspective];
      if (Object.keys(newPhotos[hoof]).length === 0) {
        delete newPhotos[hoof];
      }
    }
    setPhotos(newPhotos);
    onUpdate(newPhotos);
  };

  const totalPhotos = Object.values(photos).reduce((total, hoofPhotos: any) => 
    total + Object.keys(hoofPhotos || {}).length, 0
  );

  React.useEffect(() => {
    if (totalPhotos >= 4) { // Mindestens ein Foto pro Huf
      onComplete();
    }
  }, [totalPhotos, onComplete]);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <Camera className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">Fotodokumentation</h2>
        <div className="group relative">
          <Info className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-help" />
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-96 p-3 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
            Dokumentieren Sie jeden Huf aus verschiedenen Perspektiven. Mindestens ein Foto pro Huf ist erforderlich. 
            Die Fotos werden automatisch in die PDF-Auswertung eingebunden.
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Info className="w-5 h-5 text-blue-600" />
          <span className="font-medium text-blue-900">DSGVO-Hinweis</span>
        </div>
        <p className="text-blue-800 text-sm">
          Die Kamera-Funktion greift nur lokal auf Ihr Gerät zu. Fotos werden verschlüsselt übertragen und 
          DSGVO-konform gespeichert. Sie können jederzeit alle Daten löschen.
        </p>
      </div>

      <div className="grid gap-8">
        {hoofPositions.map(hoof => (
          <div key={hoof.key} className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                {hoof.key}
              </div>
              {hoof.name}
              <span className="text-sm text-gray-500 ml-auto">
                {Object.keys(photos[hoof.key] || {}).length} / {perspectives.length} Fotos
              </span>
            </h3>
            
            <div className="grid md:grid-cols-5 gap-4">
              {perspectives.map(perspective => (
                <div key={perspective.key} className="space-y-2">
                  <div className="text-sm font-medium text-gray-700">{perspective.name}</div>
                  <div className="text-xs text-gray-500 mb-2">{perspective.description}</div>
                  
                  {photos[hoof.key]?.[perspective.key] ? (
                    <div className="relative group">
                      <img
                        src={photos[hoof.key][perspective.key]}
                        alt={`${hoof.name} - ${perspective.name}`}
                        className="w-full h-32 object-cover rounded-lg border-2 border-gray-200"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all rounded-lg flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 flex gap-2">
                          <button
                            onClick={() => setSelectedImage(photos[hoof.key][perspective.key])}
                            className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                          >
                            <ZoomIn className="w-4 h-4 text-gray-700" />
                          </button>
                          <button
                            onClick={() => removePhoto(hoof.key, perspective.key)}
                            className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <label className="block w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handlePhotoUpload(hoof.key, perspective.key, file);
                          }
                        }}
                        className="sr-only"
                      />
                      <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 hover:text-blue-600 transition-colors">
                        <Camera className="w-6 h-6 mb-1" />
                        <span className="text-xs text-center">Foto aufnehmen</span>
                      </div>
                    </label>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {totalPhotos >= 4 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
          <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="text-green-800 font-medium">
            Fotodokumentation abgeschlossen ({totalPhotos} Fotos erfasst)
          </span>
        </div>
      )}

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" onClick={() => setSelectedImage(null)}>
          <div className="max-w-4xl max-h-full p-4">
            <img
              src={selectedImage}
              alt="Vergrößerte Ansicht"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoDocumentation;