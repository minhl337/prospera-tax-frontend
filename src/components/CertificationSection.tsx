'use client';

import { CertificationData, Language } from '@/types/form';

interface CertificationSectionProps {
  data: CertificationData;
  onChange: (data: CertificationData) => void;
  language: Language;
}

export default function CertificationSection({ data, onChange, language }: CertificationSectionProps) {
  const handleChange = <K extends keyof CertificationData>(field: K, value: CertificationData[K]) => {
    onChange({ ...data, [field]: value });
  };

  const isSpanish = language === 'es';

  const labels = {
    certificationTitle: isSpanish ? 'CERTIFICACIÓN' : 'CERTIFICATION',
    certificationText: isSpanish
      ? 'Cada uno de los abajo firmantes certifica la veracidad de la información presentada en esta declaración y, por buena y valiosa consideración, acepta ser considerado responsable por el Proveedor de Servicios Generales de Próspera (North Bay GSP, Inc.) de la sanción civil aplicable al agravio de fraude bajo el Programa de Sanciones Civiles de Próspera - Agravios Intencionales, §5-2-93-0-0-0-1,'
      : 'Each undersigned certifies the truth of the information submitted in this return and, for good and valuable consideration, agrees to be held liable by the Próspera General Service Provider (North Bay GSP, Inc.) for the civil penalty applicable to the tort of fraud under the Próspera Civil Penalty Schedule – Intentional Torts, §5-2-93-0-0-0-1,',
    certificationTextEnd: isSpanish
      ? ', si el Proveedor de Arbitraje por defecto de Próspera encuentra que ha hecho a sabiendas cualquier tergiversación material en esta declaración.'
      : ', if found by the Próspera default Arbitration Provider to have knowingly made any material misrepresentation in this return.',
    taxpayerSignature: isSpanish ? 'Firma del Contribuyente' : 'Taxpayer Signature',
    signatureAcknowledgment: isSpanish
      ? 'Al marcar esta casilla, reconozco que esto constituye mi firma legal y acepto la certificación anterior.'
      : 'By checking this box, I acknowledge that this constitutes my legal signature and I agree to the certification above.',
    typeFullName: isSpanish ? 'Escriba su nombre completo como firma' : 'Type your full name as signature',
    date: isSpanish ? 'La fecha' : 'Date',
    signedAs: isSpanish ? 'Firmado como' : 'Signed as',
    preparerInfo: isSpanish ? 'Información del Preparador' : 'Preparer Information',
    preparerInfoNote: isSpanish ? '(si es diferente del Contribuyente)' : '(if different than Taxpayer)',
    preparerSignature: isSpanish ? 'Firma del Preparador' : 'Preparer Signature',
    residentPermitNumber: isSpanish ? 'Número del permiso de (e)Residencia' : '(e)Resident Permit Number',
    preparerNameCompany: isSpanish ? 'Nombre del Preparador, Compañía, Dirección Postal' : 'Preparer Name, Company, Mailing Address',
    emailAddress: isSpanish ? 'Dirección de correo electrónico' : 'Email Address',
    yourFullLegalName: isSpanish ? 'Su Nombre Legal Completo' : 'Your Full Legal Name',
    preparerName: isSpanish ? 'Nombre del Preparador' : 'Preparer Name',
    permitNumber: isSpanish ? 'Número de Permiso' : 'Permit Number',
    nameCompanyAddress: isSpanish ? 'Nombre, Compañía, Dirección...' : 'Name, Company, Address...',
  };

  return (
    <div className="space-y-6">
      {/* Certification Header */}
      <div className="bg-sky-100 border-2 border-sky-300 rounded-lg overflow-hidden">
        <div className="bg-sky-600 text-white px-4 py-2">
          <h2 className="text-lg font-bold">{labels.certificationTitle}</h2>
        </div>
        <div className="p-4">
          <p className="text-sm text-gray-700 leading-relaxed">
            {labels.certificationText}{' '}
            <a 
              href="https://pzgps.hn/resolution-approving-use-and-publication-of-prospera-civil-penalty-schedule-intentional-torts-resolucion-por-la-que-se-aprueba-el-uso-y-la-publicacion-de-la-lista-de-penas-civiles-prospectivas/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 hover:text-sky-800 underline"
            >
              https://pzgps.hn/resolution-approving-use-and-publication-of-prospera-civil-penalty-schedule-intentional-torts-resolucion-por-la-que-se-aprueba-el-uso-y-la-publicacion-de-la-lista-de-penas-civiles-prospectivas/
            </a>
            {labels.certificationTextEnd}
          </p>
        </div>
      </div>

      {/* Taxpayer Signature */}
      <div className="bg-sky-50 border border-sky-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-sky-900 mb-4">{labels.taxpayerSignature}</h3>
        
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
              {labels.signatureAcknowledgment}
            </label>
          </div>

          {/* Signature Name */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {labels.typeFullName} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-400 font-mono">/s/</span>
                <input
                  type="text"
                  value={data.signatureName}
                  onChange={(e) => handleChange('signatureName', e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-white font-serif italic text-lg"
                  placeholder={labels.yourFullLegalName}
                />
              </div>
              {data.signatureName && (
                <p className="mt-2 text-sm text-gray-600">
                  {labels.signedAs}: <span className="font-mono">/s/ {data.signatureName}</span>
                </p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {labels.date} <span className="text-red-500">*</span>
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
          {labels.preparerInfo} <span className="text-sm font-normal text-gray-500">{labels.preparerInfoNote}</span>
        </h3>
        
        <div className="space-y-4">
          {/* Preparer Signature */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {labels.preparerSignature}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-400 font-mono text-sm">/s/</span>
                <input
                  type="text"
                  value={data.preparerSignature}
                  onChange={(e) => handleChange('preparerSignature', e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-white font-serif italic"
                  placeholder={labels.preparerName}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {labels.residentPermitNumber}
              </label>
              <input
                type="text"
                value={data.preparerPermitNumber}
                onChange={(e) => handleChange('preparerPermitNumber', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-white"
                placeholder={labels.permitNumber}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {labels.date}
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
                {labels.preparerNameCompany}
              </label>
              <textarea
                value={data.preparerName}
                onChange={(e) => handleChange('preparerName', e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-white"
                placeholder={labels.nameCompanyAddress}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {labels.emailAddress}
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
