"use client"

import {
  FormOptions,
  FormType,
  Currency,
  AccountingMethod,
  TaxQuarter,
} from "@/types/form"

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

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-amber-900 border-b-2 border-amber-600 pb-2">
        Form Options
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Form Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Select Form Type <span className="text-red-500">*</span>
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
                Form 1 - Income Tax Return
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
                Form 3 - Retail VAT Quarterly
              </span>
            </label>
          </div>
        </div>

        {/* Currency Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Currency <span className="text-red-500">*</span>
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
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Accounting Method <span className="text-red-500">*</span>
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
              <span className="text-sm font-medium text-gray-900">Cash</span>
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
              <span className="text-sm font-medium text-gray-900">Accrual</span>
            </label>
          </div>
        </div>

        {/* Tax Period */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Tax Period <span className="text-red-500">*</span>
          </label>
          <div className="space-y-3">
            {data.formType === "form3" && (
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Tax Quarter
                </label>
                <select
                  value={data.taxQuarter || ""}
                  onChange={(e) =>
                    handleChange("taxQuarter", e.target.value as TaxQuarter)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50 text-sm"
                >
                  <option value="">Select Quarter</option>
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
                Tax Year
              </label>
              <select
                value={data.taxYear}
                onChange={(e) => handleChange("taxYear", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50 text-sm"
              >
                <option value="">Select Year</option>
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
            <h3 className="font-semibold text-sky-900">
              Form 1 - Natural Person Income Tax Return
            </h3>
            <p className="text-sm text-sky-700 mt-1">
              Tax Statute 2019, §§2-1-38-4-0-0-21, et seq. — Email by April 1 to
              Próspera Tax Commissioner: gsp@prospera.hn
            </p>
          </div>
        ) : (
          <div>
            <h3 className="font-semibold text-sky-900">
              Form 3 - Retail VAT Quarterly Return (Natural Person Retailer)
            </h3>
            <p className="text-sm text-sky-700 mt-1">
              Tax Statute 2019, §§2-1-38-9-0-0-56, et seq. — Email at end of
              each quarter to Próspera Tax Commissioner: gsp@prospera.hn
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
