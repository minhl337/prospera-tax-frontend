"use client"

import { FormOptions, TaxQuarter } from "@/types/form"

interface FormOptionsSectionProps {
  data: FormOptions
  onChange: (data: FormOptions) => void
}

export default function FormOptionsSection({
  data,
  onChange,
}: FormOptionsSectionProps) {
  const handleChange = <K extends keyof FormOptions>(
    field: K,
    value: FormOptions[K]
  ) => {
    onChange({ ...data, [field]: value })
  }

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i)
  const quarters: TaxQuarter[] = ["Q1", "Q2", "Q3", "Q4"]

  const isSpanish = data.language === "es"

  const labels = {
    formOptions: isSpanish ? "Opciones del Formulario" : "Form Options",
    selectFormType: isSpanish
      ? "Seleccionar Tipo de Formulario"
      : "Select Form Type",
    form1Label: isSpanish
      ? "Formulario 1 - Declaración del Impuesto sobre la Renta"
      : "Form 1 - Income Tax Return",
    form3Label: isSpanish
      ? "Formulario 3 - IVA al por Menor Trimestral"
      : "Form 3 - Retail VAT Quarterly",
    currency: isSpanish ? "Moneda" : "Currency",
    accountingMethod: isSpanish ? "Método Contable" : "Accounting Method",
    cash: isSpanish ? "Dinero en efectivo" : "Cash",
    accrual: isSpanish ? "Acumulación" : "Accrual",
    taxPeriod: isSpanish ? "Período Fiscal" : "Tax Period",
    taxQuarter: isSpanish ? "Trimestre Fiscal" : "Tax Quarter",
    taxYear: isSpanish ? "Año Fiscal" : "Tax Year",
    selectQuarter: isSpanish ? "Seleccionar Trimestre" : "Select Quarter",
    selectYear: isSpanish ? "Seleccionar Año" : "Select Year",
    language: isSpanish ? "Idioma" : "Language",
    english: "English",
    spanish: "Español",
    form1Title: isSpanish
      ? "Formulario 1 - Declaración del Impuesto sobre la Renta de las Personas Físicas"
      : "Form 1 - Natural Person Income Tax Return",
    form1Desc: isSpanish
      ? "Estatuto Tributario 2019, §§2-1-38-4-0-0-21, et seq. — Enviar por correo electrónico antes del 1 de abril a Próspera Tax Commissioner: gsp@prospera.hn"
      : "Tax Statute 2019, §§2-1-38-4-0-0-21, et seq. — Email by April 1 to Próspera Tax Commissioner: gsp@prospera.hn",
    form3Title: isSpanish
      ? "Formulario 3 - Declaración Trimestral del IVA al por Menor (Minorista de Personas Naturales)"
      : "Form 3 - Retail VAT Quarterly Return (Natural Person Retailer)",
    form3Desc: isSpanish
      ? "Estatuto fiscal 2019, §§2-1-38-9-0-0-56, et seq. — Envíe un correo electrónico al final de cada trimestre al Comisionado de Impuestos Próspera: gsp@prospera.hn"
      : "Tax Statute 2019, §§2-1-38-9-0-0-56, et seq. — Email at end of each quarter to Próspera Tax Commissioner: gsp@prospera.hn",
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-amber-900 border-b-2 border-amber-600 pb-2">
        {labels.formOptions}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-2">
        {/* Language Selection */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {labels.language} <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="language"
                value="en"
                checked={data.language === "en"}
                onChange={() => handleChange("language", "en")}
                className="w-4 h-4 text-amber-600 border-gray-300 focus:ring-amber-500"
              />
              <span className="text-sm font-medium text-gray-900">
                {labels.english}
              </span>
            </label>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="language"
                value="es"
                checked={data.language === "es"}
                onChange={() => handleChange("language", "es")}
                className="w-4 h-4 text-amber-600 border-gray-300 focus:ring-amber-500"
              />
              <span className="text-sm font-medium text-gray-900">
                {labels.spanish}
              </span>
            </label>
          </div>
        </div>

        {/* Form Type Selection */}
        <div className="lg:col-span-3">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {labels.selectFormType} <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="formType"
                value="form1"
                checked={data.formType === "form1"}
                onChange={() => handleChange("formType", "form1")}
                className="w-4 h-4 text-amber-600 border-gray-300 focus:ring-amber-500"
              />
              <span className="text-sm font-medium text-gray-900">
                {labels.form1Label}
              </span>
            </label>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="formType"
                value="form3"
                checked={data.formType === "form3"}
                onChange={() => handleChange("formType", "form3")}
                className="w-4 h-4 text-amber-600 border-gray-300 focus:ring-amber-500"
              />
              <span className="text-sm font-medium text-gray-900">
                {labels.form3Label}
              </span>
            </label>
          </div>
        </div>

        {/* Currency Selection */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {labels.currency} <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="currency"
                value="USD"
                checked={data.currency === "USD"}
                onChange={() => handleChange("currency", "USD")}
                className="w-4 h-4 text-amber-600 border-gray-300 focus:ring-amber-500"
              />
              <span className="text-sm font-medium text-gray-900">USD ($)</span>
            </label>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="currency"
                value="HNL"
                checked={data.currency === "HNL"}
                onChange={() => handleChange("currency", "HNL")}
                className="w-4 h-4 text-amber-600 border-gray-300 focus:ring-amber-500"
              />
              <span className="text-sm font-medium text-gray-900">
                Lempira (L)
              </span>
            </label>
          </div>
        </div>

        {/* Accounting Method */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {labels.accountingMethod} <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="accountingMethod"
                value="cash"
                checked={data.accountingMethod === "cash"}
                onChange={() => handleChange("accountingMethod", "cash")}
                className="w-4 h-4 text-amber-600 border-gray-300 focus:ring-amber-500"
              />
              <span className="text-sm font-medium text-gray-900">
                {labels.cash}
              </span>
            </label>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="accountingMethod"
                value="accrual"
                checked={data.accountingMethod === "accrual"}
                onChange={() => handleChange("accountingMethod", "accrual")}
                className="w-4 h-4 text-amber-600 border-gray-300 focus:ring-amber-500"
              />
              <span className="text-sm font-medium text-gray-900">
                {labels.accrual}
              </span>
            </label>
          </div>
        </div>

        {/* Tax Period */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {labels.taxPeriod} <span className="text-red-500">*</span>
          </label>
          <div className="space-y-3">
            {data.formType === "form3" && (
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  {labels.taxQuarter}
                </label>
                <select
                  value={data.taxQuarter || ""}
                  onChange={(e) =>
                    handleChange("taxQuarter", e.target.value as TaxQuarter)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50 text-sm"
                >
                  <option value="">{labels.selectQuarter}</option>
                  {quarters.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                {labels.taxYear}
              </label>
              <select
                value={data.taxYear}
                onChange={(e) => handleChange("taxYear", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50 text-sm"
              >
                <option value="">{labels.selectYear}</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Form Description */}
      <div className="mt-4 p-4 bg-sky-50 border border-sky-200 rounded-lg">
        {data.formType === "form1" ? (
          <div>
            <h3 className="font-semibold text-sky-900">{labels.form1Title}</h3>
            <p className="text-sm text-sky-700 mt-1">{labels.form1Desc}</p>
          </div>
        ) : (
          <div>
            <h3 className="font-semibold text-sky-900">{labels.form3Title}</h3>
            <p className="text-sm text-sky-700 mt-1">{labels.form3Desc}</p>
          </div>
        )}
      </div>
    </div>
  )
}
