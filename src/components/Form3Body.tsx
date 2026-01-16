"use client"

import { Form3Data, Currency } from "@/types/form"
import { useEffect, useRef } from "react"

interface Form3BodyProps {
  data: Form3Data
  currency: Currency
  onChange: (data: Form3Data) => void
}

export default function Form3Body({
  data,
  currency,
  onChange,
}: Form3BodyProps) {
  const currencySymbol = currency === "USD" ? "$" : "L"
  const isInitialMount = useRef(true)
  const prevInputsRef = useRef<string>("")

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

  const handleChange = (field: keyof Form3Data, value: string) => {
    onChange({ ...data, [field]: value })
  }

  // Calculate all derived fields
  const calculateFields = () => {
    const line1 = parseNum(data.line1_retailValue)
    const line4 = parseNum(data.line4_marketableTaxCredit)

    // Line 2: 50% of Line 1
    const line2_calc = line1 * 0.5

    // Line 3: 5% of Line 2
    const line3_calc = line2_calc * 0.05

    // Line 5: Line 3 - Line 4 (cannot be negative)
    const line5_calc = Math.max(0, line3_calc - line4)

    return {
      line2: formatNum(line2_calc),
      line3: formatNum(line3_calc),
      line5: formatNum(line5_calc),
    }
  }

  // Only auto-fill on input field changes (not calculated fields)
  const inputsKey = `${data.line1_retailValue}|${data.line4_marketableTaxCredit}|${currency}`

  useEffect(() => {
    // Skip initial mount
    if (isInitialMount.current) {
      isInitialMount.current = false
      prevInputsRef.current = inputsKey
      return
    }

    // Only recalculate if input fields changed
    if (prevInputsRef.current !== inputsKey) {
      prevInputsRef.current = inputsKey
      const calc = calculateFields()

      onChange({
        ...data,
        line2_presumedValueAdded: calc.line2,
        line3_initialVATCalculation: calc.line3,
        line5_vatLiability: calc.line5,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputsKey])

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50 text-right font-mono"
  const calculatedClass =
    "w-full px-3 py-2 border border-sky-300 rounded-md shadow-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-sky-50 text-right font-mono"

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b-2 border-amber-600 pb-2">
        <h2 className="text-xl font-semibold text-amber-900">
          RETAIL VALUE ADDED TAX CALCULATION
        </h2>
        <span className="text-sm font-medium text-gray-600">
          State in {currency === "USD" ? "USD" : "Lempira"}
        </span>
      </div>

      <div className="space-y-4">
        {/* Line 1 */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">1.</span> Value received in specified
              tax quarter from sale of goods and services supplied by taxpayer
              from a location in Próspera ZEDE to end user(s) as determined per
              §§2-1-38-9-0-0-60(2), et seq.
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
                value={data.line1_retailValue}
                onChange={(e) =>
                  handleChange("line1_retailValue", e.target.value)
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
              <span className="font-bold">2.</span> Presumed Value Added by
              Retail Activity in tax quarter (50% of line 1)
              <span className="text-red-500 ml-1">*</span>
            </label>
            <p className="text-xs text-sky-600 mt-1">
              Auto-calculated • Editable
            </p>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line2_presumedValueAdded}
                onChange={(e) =>
                  handleChange("line2_presumedValueAdded", e.target.value)
                }
                className={`${calculatedClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 3 - Calculated */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">3.</span> Initial Retail VAT
              Calculation (5% of line 2; if exemption or different rate applies,
              calculate accordingly and specify on separate sheet with support)
              <span className="text-red-500 ml-1">*</span>
            </label>
            <p className="text-xs text-sky-600 mt-1">
              Auto-calculated • Editable
            </p>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line3_initialVATCalculation}
                onChange={(e) =>
                  handleChange("line3_initialVATCalculation", e.target.value)
                }
                className={`${calculatedClass} pl-7`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 4 */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">4.</span> Credit for Marketable Tax
              Credit Applied (attach MTC forms to support amount; CANNOT EXCEED
              AMOUNT in line 3)
              <span className="text-red-500 ml-1">*</span>
            </label>
            {parseNum(data.line4_marketableTaxCredit) >
              parseNum(data.line3_initialVATCalculation) &&
              parseNum(data.line3_initialVATCalculation) > 0 && (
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
                  Warning: Credit exceeds line 3 amount ({currencySymbol}
                  {data.line3_initialVATCalculation || "0.00"})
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
                value={data.line4_marketableTaxCredit}
                onChange={(e) =>
                  handleChange("line4_marketableTaxCredit", e.target.value)
                }
                className={`${inputClass} pl-7 ${
                  parseNum(data.line4_marketableTaxCredit) >
                    parseNum(data.line3_initialVATCalculation) &&
                  parseNum(data.line3_initialVATCalculation) > 0
                    ? "border-amber-500 bg-amber-100"
                    : ""
                }`}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Line 5 - Calculated */}
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-8">
            <label className="block text-sm font-medium text-gray-700">
              <span className="font-bold">5.</span> Your Retail VAT Tax
              Liability for Tax Quarter (subtract amount in line 4 from line 3);
              please deliver check made payable to Nick Dranias Law & Policy
              Analysis LLC, Interim Trustee of the Próspera Trust at 3145 E.
              Chandler Blvd., Ste 110, Phoenix, AZ 85048, or pay by wire to
              Arizona IOLTA Trust, Bank of America, NA (USA), 222 Broadway, New
              York NY 10038; Account Number: 457041473252; Routing Number:
              122101706 (paper & electronic) 026009593 (wires); SWFT: BOFAUS3N.
              <span className="text-red-500 ml-1">*</span>
            </label>
            <p className="text-xs text-sky-600 mt-1">
              Auto-calculated • Editable
            </p>
          </div>
          <div className="col-span-4">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">
                {currencySymbol}
              </span>
              <input
                type="text"
                value={data.line5_vatLiability}
                onChange={(e) =>
                  handleChange("line5_vatLiability", e.target.value)
                }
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
