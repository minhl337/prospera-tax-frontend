"use client"

import { Form1Data, Currency, Language } from "@/types/form"
import { useEffect, useRef } from "react"

interface Form1BodyProps {
  data: Form1Data
  currency: Currency
  onChange: (data: Form1Data) => void
  language: Language
}

export default function Form1Body({
  data,
  currency,
  onChange,
  language,
}: Form1BodyProps) {
  const currencySymbol = currency === "USD" ? "$" : "L"
  const isInitialMount = useRef(true)
  const isSpanish = language === "es"

  const parseNum = (val: string): number => {
    const num = parseFloat(val.replace(/,/g, ""))
    return isNaN(num) ? 0 : num
  }

  const formatNum = (num: number): string => {
    if (num === 0) return ""
    return num.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }

  const handleChange = (field: keyof Form1Data, value: string) => {
    onChange({ ...data, [field]: value })
  }

  // Calculate Line 2: 50% of Line 1 less deduction
  const calcLine2 = () => {
    const line1 = parseNum(data.line1_employmentRevenue)
    const deductionAmount = currency === "USD" ? 8000 : 8000 * 24.75
    return Math.max(0, line1 * 0.5 - deductionAmount)
  }

  // Calculate Line 4: 50% of Line 3
  const calcLine4 = () => {
    const line3 = parseNum(data.line3_businessRevenue)
    return line3 * 0.5
  }

  // Calculate Line 6: Line 2 + Line 4 - Line 5 (uses stored values)
  const calcLine6 = () => {
    const line2 = parseNum(data.line2_presumedIncomeEmployment)
    const line4 = parseNum(data.line4_presumedIncomeBusiness)
    const line5 = parseNum(data.line5_deduction)
    return line2 + line4 - line5
  }

  // Calculate Line 7: 10% of Line 6 (uses stored value)
  const calcLine7 = () => {
    const line6 = parseNum(data.line6_aggregatePresumedIncome)
    return Math.max(0, line6 * 0.1)
  }

  // Calculate Line 9: Line 7 - Line 8 (uses stored values)
  const calcLine9 = () => {
    const line7 = parseNum(data.line7_initialIncomeTax)
    const line8 = parseNum(data.line8_marketableTaxCredit)
    return Math.max(0, line7 - line8)
  }

  // Calculate Line 11 & 12: Based on Line 9 and Line 10
  const calcLine11And12 = () => {
    const line9 = parseNum(data.line9_incomeTaxLiability)
    const line10 = parseNum(data.line10_taxWithheld)
    const diff = line9 - line10
    return {
      line11: Math.max(0, diff),
      line12: Math.max(0, -diff),
    }
  }

  // Effect for Line 2 (depends on Line 1 and currency)
  useEffect(() => {
    if (isInitialMount.current) return
    const newVal = formatNum(calcLine2())
    if (newVal !== data.line2_presumedIncomeEmployment) {
      onChange({ ...data, line2_presumedIncomeEmployment: newVal })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.line1_employmentRevenue, currency])

  // Effect for Line 4 (depends on Line 3)
  useEffect(() => {
    if (isInitialMount.current) return
    const newVal = formatNum(calcLine4())
    if (newVal !== data.line4_presumedIncomeBusiness) {
      onChange({ ...data, line4_presumedIncomeBusiness: newVal })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.line3_businessRevenue])

  // Effect for Line 6 (depends on Line 2, Line 4, Line 5)
  useEffect(() => {
    if (isInitialMount.current) return
    const newVal = formatNum(calcLine6())
    if (newVal !== data.line6_aggregatePresumedIncome) {
      onChange({ ...data, line6_aggregatePresumedIncome: newVal })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    data.line2_presumedIncomeEmployment,
    data.line4_presumedIncomeBusiness,
    data.line5_deduction,
  ])

  // Effect for Line 7 (depends on Line 6)
  useEffect(() => {
    if (isInitialMount.current) return
    const newVal = formatNum(calcLine7())
    if (newVal !== data.line7_initialIncomeTax) {
      onChange({ ...data, line7_initialIncomeTax: newVal })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.line6_aggregatePresumedIncome])

  // Effect for Line 9 (depends on Line 7, Line 8)
  useEffect(() => {
    if (isInitialMount.current) return
    const newVal = formatNum(calcLine9())
    if (newVal !== data.line9_incomeTaxLiability) {
      onChange({ ...data, line9_incomeTaxLiability: newVal })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.line7_initialIncomeTax, data.line8_marketableTaxCredit])

  // Effect for Line 11 & 12 (depends on Line 9, Line 10)
  useEffect(() => {
    if (isInitialMount.current) return
    const { line11, line12 } = calcLine11And12()
    const newLine11 = formatNum(line11)
    const newLine12 = formatNum(line12)
    if (
      newLine11 !== data.line11_amountOwed ||
      newLine12 !== data.line12_refund
    ) {
      onChange({
        ...data,
        line11_amountOwed: newLine11,
        line12_refund: newLine12,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.line9_incomeTaxLiability, data.line10_taxWithheld])

  // Mark initial mount complete after first render
  useEffect(() => {
    isInitialMount.current = false
  }, [])

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50 text-right font-mono"
  const calculatedClass =
    "w-full px-3 py-2 border border-sky-300 rounded-md shadow-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-sky-50 text-right font-mono"

  const deductionDisplay = currency === "USD" ? "8,000.00" : "198,000.00"

  const labels = {
    title: isSpanish
      ? "CÁLCULO DEL IMPUESTO SOBRE LA RENTA"
      : "INCOME TAX CALCULATION",
    stateIn: isSpanish ? "Estado en" : "State in",
    usdOrLempira: isSpanish
      ? currency === "USD"
        ? "USD"
        : "Lempira"
      : currency === "USD"
      ? "USD"
      : "Lempira",
    autoCalculated: isSpanish
      ? "Auto-calculado • Editable"
      : "Auto-calculated • Editable",
    line1: isSpanish
      ? "Los ingresos que surgen, proceden o se derivan de Próspera ZEDE por el empleo, incluidos los sueldos, salarios y otras compensaciones"
      : "Revenue arising in, sourced or derived from Próspera ZEDE from employment, including wages, salary and other compensation",
    line2: isSpanish
      ? `Renta presunta del empleo (50% de la línea 1 menos ${currencySymbol}${deductionDisplay} (o su equivalente en lempiras) según los §§2-1-38-2-0-0-4, et seq.; introduzca 0 $ si es negativo)`
      : `Presumed Income from Employment (50% of line 1 less ${currencySymbol}${deductionDisplay} per §§2-1-38-2-0-0-4, et seq.; enter $0 if negative)`,
    line3: isSpanish
      ? "Los ingresos que surgen, proceden o se derivan de Próspera ZEDE por su empresa, incluidos los cánones, dividendos o repartos (distintos de los incluidos en la línea 1)"
      : "Revenue arising in, sourced or derived from Próspera ZEDE from trade, profession, business or company, including royalties, dividends or distributions (other than amounts included in line 1)",
    line4: isSpanish
      ? "Renta presunta de la empresa (50% de la línea 3 según §§2-1-38-3-0-0-8, et seq.)"
      : "Presumed Income from Business (50% of line 3 per §§2-1-38-3-0-0-8, et seq.)",
    line5: isSpanish
      ? "Deducción conforme a la §2-1-38-4-0-0-21(2) por el 10% del importe distribuido a usted de cada empresa de la que usted sea propietario efectivo y que haya pagado impuestos sobre la renta por dicho importe en Próspera ZEDE a nivel de empresa como componente de la renta presunta de la empresa"
      : "Deduction pursuant to §2-1-38-4-0-0-21(2) for 10% of amount distributed to you from each company that you beneficially own and which paid income taxes on such amount in Próspera ZEDE at the company level as a component of the company's presumed income.",
    line6: isSpanish
      ? "Ingreso presunto agregado (sume los montos de las líneas 2 y 4 y reste el monto de la línea 5)"
      : "Aggregate Presumed Income (add amounts in lines 2 and 4 and subtract amount in line 5)",
    line7: isSpanish
      ? "Cálculo inicial del impuesto sobre la renta (10% de la línea 6; si se aplica una exención o un tipo diferente, calcule en consecuencia y especifique en una hoja separada con soporte)"
      : "Initial Income Tax Calculation (10% of line 6; if exemption or different rate applies, calculate accordingly and specify on separate sheet with support)",
    line8: isSpanish
      ? "Crédito para el crédito fiscal negociable aplicado (adjunte los formularios MTC para respaldar la cantidad; NO PUEDE EXCEDER LA CANTIDAD en la línea 7)"
      : "Credit for Marketable Tax Credit Applied (attach MTC forms to support amount; CANNOT EXCEED AMOUNT in line 7)",
    line8Warning: isSpanish
      ? `Advertencia: El crédito excede el monto de la línea 7 (${currencySymbol}${
          data.line7_initialIncomeTax || "0.00"
        })`
      : `Warning: Credit exceeds line 7 amount (${currencySymbol}${
          data.line7_initialIncomeTax || "0.00"
        })`,
    line9: isSpanish
      ? "Impuesto sobre la renta del año fiscal (reste la cantidad de la línea 8 de la línea 7)"
      : "Income Tax Liability for Tax Year (subtract amount in line 8 from line 7)",
    line10: isSpanish
      ? "Importe de la retención del IRPF por parte de Próspera ZEDE en el ejercicio fiscal (sólo aplicable a declarantes que no sean parte de un contrato de residencia)"
      : "Amount of Income Tax Withheld by Próspera ZEDE for Tax Year (only applicable to filers that are not party to a residency contract)",
    line11: isSpanish
      ? "Cantidad que debe (envíe un correo electrónico a gsp@prospera.hn para conocer las opciones de pago)"
      : "Amount You Owe (email gsp@prospera.hn for payment options)",
    line12: isSpanish
      ? "Reembolso al que tiene derecho (si el importe calculado en la línea 11 es negativo, introdúzcalo aquí como número positivo; no lo tenga en cuenta en caso contrario)"
      : "Refund to Which You are Entitled (if amount calculated in line 11 would be negative, enter here as positive number; disregard otherwise)",
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b-2 border-amber-600 pb-2">
        <h2 className="text-xl font-semibold text-amber-900">{labels.title}</h2>
        <span className="text-sm font-medium text-gray-600">
          {labels.stateIn} {labels.usdOrLempira}
        </span>
      </div>

      <div className="space-y-4">
        {/* Line 1 */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">1.</span> {labels.line1}
              <span className="text-red-500 ml-1">*</span>
            </label>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line1_employmentRevenue}
                onChange={(e) =>
                  handleChange("line1_employmentRevenue", e.target.value)
                }
                className={`${inputClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 2 - Calculated */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">2.</span> {labels.line2}
              <span className="text-red-500 ml-1">*</span>
            </label>
            <p className="text-xs text-sky-600 mt-1">{labels.autoCalculated}</p>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line2_presumedIncomeEmployment}
                onChange={(e) =>
                  handleChange("line2_presumedIncomeEmployment", e.target.value)
                }
                className={`${calculatedClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 3 */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">3.</span> {labels.line3}
              <span className="text-red-500 ml-1">*</span>
            </label>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line3_businessRevenue}
                onChange={(e) =>
                  handleChange("line3_businessRevenue", e.target.value)
                }
                className={`${inputClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 4 - Calculated */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">4.</span> {labels.line4}
              <span className="text-red-500 ml-1">*</span>
            </label>
            <p className="text-xs text-sky-600 mt-1">{labels.autoCalculated}</p>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line4_presumedIncomeBusiness}
                onChange={(e) =>
                  handleChange("line4_presumedIncomeBusiness", e.target.value)
                }
                className={`${calculatedClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 5 */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">5.</span> {labels.line5}
              <span className="text-red-500 ml-1">*</span>
            </label>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line5_deduction}
                onChange={(e) =>
                  handleChange("line5_deduction", e.target.value)
                }
                className={`${inputClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 6 - Calculated */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">6.</span> {labels.line6}
              <span className="text-red-500 ml-1">*</span>
            </label>
            <p className="text-xs text-sky-600 mt-1">{labels.autoCalculated}</p>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line6_aggregatePresumedIncome}
                onChange={(e) =>
                  handleChange("line6_aggregatePresumedIncome", e.target.value)
                }
                className={`${calculatedClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 7 - Calculated */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">7.</span> {labels.line7}
              <span className="text-red-500 ml-1">*</span>
            </label>
            <p className="text-xs text-sky-600 mt-1">{labels.autoCalculated}</p>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line7_initialIncomeTax}
                onChange={(e) =>
                  handleChange("line7_initialIncomeTax", e.target.value)
                }
                className={`${calculatedClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 8 */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">8.</span> {labels.line8}
              <span className="text-red-500 ml-1">*</span>
            </label>
            {parseNum(data.line8_marketableTaxCredit) >
              parseNum(data.line7_initialIncomeTax) &&
              parseNum(data.line7_initialIncomeTax) > 0 && (
                <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {labels.line8Warning}
                </p>
              )}
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line8_marketableTaxCredit}
                onChange={(e) =>
                  handleChange("line8_marketableTaxCredit", e.target.value)
                }
                className={`${inputClass} pl-7 ${
                  parseNum(data.line8_marketableTaxCredit) >
                    parseNum(data.line7_initialIncomeTax) &&
                  parseNum(data.line7_initialIncomeTax) > 0
                    ? "border-amber-500 bg-amber-100"
                    : ""
                }`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 9 - Calculated */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">9.</span> {labels.line9}
              <span className="text-red-500 ml-1">*</span>
            </label>
            <p className="text-xs text-sky-600 mt-1">{labels.autoCalculated}</p>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line9_incomeTaxLiability}
                onChange={(e) =>
                  handleChange("line9_incomeTaxLiability", e.target.value)
                }
                className={`${calculatedClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 10 */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">10.</span> {labels.line10}
            </label>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line10_taxWithheld}
                onChange={(e) =>
                  handleChange("line10_taxWithheld", e.target.value)
                }
                className={`${inputClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 11 - Calculated */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">11.</span> {labels.line11}
            </label>
            <p className="text-xs text-sky-600 mt-1">{labels.autoCalculated}</p>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line11_amountOwed}
                onChange={(e) =>
                  handleChange("line11_amountOwed", e.target.value)
                }
                className={`${calculatedClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 12 - Calculated */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">12.</span> {labels.line12}
              <span className="text-red-500 ml-1">*</span>
            </label>
            <p className="text-xs text-sky-600 mt-1">{labels.autoCalculated}</p>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line12_refund}
                onChange={(e) => handleChange("line12_refund", e.target.value)}
                className={`${calculatedClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
