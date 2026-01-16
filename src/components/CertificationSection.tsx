'use client';

import { CertificationData } from '@/types/form';

interface CertificationSectionProps {
  data: CertificationData;
  onChange: (data: CertificationData) => void;
}

export default function CertificationSection({ data, onChange }: CertificationSectionProps) {
  const handleChange = <K extends keyof CertificationData>(field: K, value: CertificationData[K]) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Certification Header */}
      <div className="bg-sky-100 border-2 border-sky-300 rounded-lg overflow-hidden">
        <div className="bg-sky-600 text-white px-4 py-2">
          <h2 className="text-lg font-bold">CERTIFICATION</h2>
        </div>
        <div className="p-4">
          <p className="text-sm text-gray-700 leading-relaxed">
            Each undersigned certifies the truth of the information submitted in this return and, for good and valuable 
            consideration, agrees to be held liable by the Próspera General Service Provider (North Bay GSP, Inc.) for the civil 
            penalty applicable to the tort of fraud under the Próspera Civil Penalty Schedule – Intentional Torts, §5-2-93-0-0-0-1,{' '}
            <a 
              href="https://pzgps.hn/resolution-approving-use-and-publication-of-prospera-civil-penalty-schedule-intentional-torts-resolucion-por-la-que-se-aprueba-el-uso-y-la-publicacion-de-la-lista-de-penas-civiles-prospectivas/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 hover:text-sky-800 underline"
            >
              https://pzgps.hn/resolution-approving-use-and-publication-of-prospera-civil-penalty-schedule-intentional-torts-resolucion-por-la-que-se-aprueba-el-uso-y-la-publicacion-de-la-lista-de-penas-civiles-prospectivas/
            </a>
            , if found by the Próspera default Arbitration Provider to have knowingly made any material misrepresentation in this return.
          </p>
        </div>
      </div>

      {/* Taxpayer Signature */}
      <div className="bg-sky-50 border border-sky-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-sky-900 mb-4">Taxpayer Signature</h3>
        
        <div className="space-y-4">
          {/* Signature Acknowledgment */}
          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="signatureChecked"
              checked={data.signatureChecked}
              onChange={(e) => handleChange('signatureChecked', e.target.checked)}
              className="mt-1 w-5 h-5 text-sky-600 border-gray-300 rounded focus:ring-sky-500"
            />
            <label htmlFor="signatureChecked" className="text-sm text-gray-700">
              <span className="text-red-500 font-bold">*</span>{' '}
              By checking this box, I acknowledge that this constitutes my legal signature and I agree to the certification above.
            </label>
          </div>

          {/* Signature Name */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type your full name as signature <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-400 font-mono">/s/</span>
                <input
                  type="text"
                  value={data.signatureName}
                  onChange={(e) => handleChange('signatureName', e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-white font-serif italic text-lg"
                  placeholder="Your Full Legal Name"
                />
              </div>
              {data.signatureName && (
                <p className="mt-2 text-sm text-gray-600">
                  Signed as: <span className="font-mono">/s/ {data.signatureName}</span>
                </p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={data.signatureDate}
                onChange={(e) => handleChange('signatureDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Preparer Section (Optional) */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          Preparer Information <span className="text-sm font-normal text-gray-500">(if different than Taxpayer)</span>
        </h3>
        
        <div className="space-y-4">
          {/* Preparer Signature */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preparer Signature
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-400 font-mono text-sm">/s/</span>
                <input
                  type="text"
                  value={data.preparerSignature}
                  onChange={(e) => handleChange('preparerSignature', e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-white font-serif italic"
                  placeholder="Preparer Name"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                (e)Resident Permit Number
              </label>
              <input
                type="text"
                value={data.preparerPermitNumber}
                onChange={(e) => handleChange('preparerPermitNumber', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-white"
                placeholder="Permit Number"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <input
                type="date"
                value={data.preparerDate}
                onChange={(e) => handleChange('preparerDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-white"
              />
            </div>
          </div>

          {/* Preparer Contact Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preparer Name, Company, Mailing Address
              </label>
              <textarea
                value={data.preparerName}
                onChange={(e) => handleChange('preparerName', e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-white"
                placeholder="Name, Company, Address..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={data.preparerEmail}
                onChange={(e) => handleChange('preparerEmail', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-white"
                placeholder="preparer@email.com"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
