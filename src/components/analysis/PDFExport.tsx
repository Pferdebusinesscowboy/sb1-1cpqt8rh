import React, { useState } from 'react';
import { FileText, Download, Mail, Printer, CheckCircle } from 'lucide-react';

interface PDFExportProps {
  formData: any;
  onComplete: () => void;
}

const PDFExport: React.FC<PDFExportProps> = ({ formData, onComplete }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  const generatePDF = async () => {
    setIsGenerating(true);
    
    // Simulate PDF generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Here you would implement actual PDF generation using jsPDF or similar
    // For now, we'll create a simple blob URL for demonstration
    const pdfContent = generatePDFContent();
    const blob = new Blob([pdfContent], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    
    // Create download link
    const link = document.createElement('a');
    link.href = url;
    link.download = `Hufanalyse_${formData.general?.horseName || 'Pferd'}_${new Date().toISOString().split('T')[0]}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setIsGenerating(false);
    setExportComplete(true);
    onComplete();
  };

  const generatePDFContent = () => {
    // This is a simplified PDF content generation
    // In a real implementation, you would use jsPDF or similar library
    return `
      HUFANALYSE-BERICHT
      ===================
      
      Pferd: ${formData.general?.horseName || 'N/A'}
      Besitzer: ${formData.general?.ownerName || 'N/A'}
      Datum: ${formData.general?.date || 'N/A'}
      Ort: ${formData.general?.location || 'N/A'}
      
      HUFERGEBNISSE:
      ${Object.entries(formData.hoofData || {}).map(([position, data]: [string, any]) => `
      ${position}: ${data.overallRating || 'Nicht bewertet'}
      Anmerkungen: ${data.notes || 'Keine'}
      `).join('\n')}
      
      Fotodokumentation: ${Object.keys(formData.photos || {}).length} Hufe dokumentiert
      
      Unterschrift: ${formData.signature ? 'Vorhanden' : 'Nicht vorhanden'}
      
      Erstellt mit HufManager Edition
    `;
  };

  const analysisId = `HMA${String(Math.floor(Math.random() * 100000)).padStart(5, '0')}`;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="w-6 h-6 text-blue-600" />
        <h3 className="text-xl font-semibold text-gray-900">PDF-Export & Abschluss</h3>
      </div>

      {/* Analysis Summary */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Zusammenfassung der Analyse</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-700">Analyse-ID:</span>
            <span className="ml-2 text-gray-900 font-mono">{analysisId}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Pferd:</span>
            <span className="ml-2 text-gray-900">{formData.general?.horseName || 'N/A'}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Datum:</span>
            <span className="ml-2 text-gray-900">{formData.general?.date || 'N/A'}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Hufe analysiert:</span>
            <span className="ml-2 text-gray-900">{Object.keys(formData.hoofData || {}).length} / 4</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Fotos erfasst:</span>
            <span className="ml-2 text-gray-900">
              {Object.values(formData.photos || {}).reduce((total: number, hoofPhotos: any) => 
                total + Object.keys(hoofPhotos || {}).length, 0
              )} Fotos
            </span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Unterschrift:</span>
            <span className="ml-2 text-gray-900">{formData.signature ? 'Vorhanden' : 'Nicht vorhanden'}</span>
          </div>
        </div>
      </div>

      {/* Hoof Ratings Overview */}
      <div className="bg-white border rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Bewertungsübersicht</h4>
        <div className="grid md:grid-cols-4 gap-4">
          {['FL', 'FR', 'HL', 'HR'].map(position => {
            const rating = formData.hoofData?.[position]?.overallRating;
            let ratingColor = 'bg-gray-100 text-gray-600';
            if (rating === 'gut') ratingColor = 'bg-green-100 text-green-700';
            if (rating === 'okay') ratingColor = 'bg-yellow-100 text-yellow-700';
            if (rating === 'schlecht') ratingColor = 'bg-red-100 text-red-700';
            
            return (
              <div key={position} className="text-center">
                <div className="text-sm font-medium text-gray-700 mb-2">
                  {position === 'FL' ? 'Vorne Links' : 
                   position === 'FR' ? 'Vorne Rechts' : 
                   position === 'HL' ? 'Hinten Links' : 'Hinten Rechts'}
                </div>
                <div className={`px-3 py-2 rounded-lg font-medium ${ratingColor}`}>
                  {rating || 'Nicht bewertet'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Export Actions */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">PDF-Export Optionen</h4>
        <div className="space-y-4">
          <button
            onClick={generatePDF}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                PDF wird erstellt...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                PDF herunterladen
              </>
            )}
          </button>

          <div className="grid md:grid-cols-2 gap-4">
            <button
              disabled={!exportComplete}
              className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Mail className="w-4 h-4" />
              Per E-Mail versenden
            </button>
            <button
              disabled={!exportComplete}
              className="flex items-center justify-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Printer className="w-4 h-4" />
              Drucken
            </button>
          </div>
        </div>
      </div>

      {exportComplete && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <div>
            <span className="text-green-800 font-medium block">Analyse erfolgreich abgeschlossen!</span>
            <span className="text-green-700 text-sm">
              PDF wurde heruntergeladen und Analyse unter ID {analysisId} gespeichert.
            </span>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="text-center py-6 border-t text-sm text-gray-600">
        <p>Erstellt mit HufManager Edition - Professionelle Hufanalyse</p>
        <p className="mt-1">© 2025 HufManager. Alle Rechte vorbehalten.</p>
      </div>
    </div>
  );
};

export default PDFExport;