"use client"

import { Form1Data, Currency } from "@/types/form"
import { useEffect, useRef } from "react"

interface Form1BodyProps {
  data: Form1Data
  currency: Currency
  onChange: (data: Form1Data) => void
}

export default function Form1Body({
  data,
  currency,
  onChange,
}: Form1BodyProps) {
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

  const handleChange = (field: keyof Form1Data, value: string) => {
    onChange({ ...data, [field]: value })
  }

  // Calculate all derived fields
  const calculateFields = () => {
    const line1 = parseNum(data.line1_employmentRevenue)
    const line3 = parseNum(data.line3_businessRevenue)
    const line5_input = parseNum(data.line5_deduction)
    const line8 = parseNum(data.line8_marketableTaxCredit)
    const line10 = parseNum(data.line10_taxWithheld)

    // Line 2: 50% of Line 1 less $8,000 (or lempira equivalent)
    const deductionAmount = currency === "USD" ? 8000 : 8000 * 24.75
    const line2_calc = Math.max(0, line1 * 0.5 - deductionAmount)

    // Line 4: 50% of Line 3
    const line4_calc = line3 * 0.5

    // Line 6: Line 2 + Line 4 - Line 5
    const line6_calc = line2_calc + line4_calc - line5_input

    // Line 7: 10% of Line 6
    const line7_calc = Math.max(0, line6_calc * 0.1)

    // Line 9: Line 7 - Line 8 (cannot be negative for liability)
    const line9_calc = Math.max(0, line7_calc - line8)

    // Line 11: Amount owed = Line 9 - Line 10 (if positive)
    const line11_calc = Math.max(0, line9_calc - line10)

    // Line 12: Refund = Line 10 - Line 9 (if positive)
    const line12_calc = Math.max(0, line10 - line9_calc)

    return {
      line2: formatNum(line2_calc),
      line4: formatNum(line4_calc),
      line6: formatNum(line6_calc),
      line7: formatNum(line7_calc),
      line9: formatNum(line9_calc),
      line11: formatNum(line11_calc),
      line12: formatNum(line12_calc),
    }
  }

  // Only auto-fill on input field changes (not calculated fields)
  const inputsKey = `${data.line1_employmentRevenue}|${data.line3_businessRevenue}|${data.line5_deduction}|${data.line8_marketableTaxCredit}|${data.line10_taxWithheld}|${currency}`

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
        line2_presumedIncomeEmployment: calc.line2,
        line4_presumedIncomeBusiness: calc.line4,
        line6_aggregatePresumedIncome: calc.line6,
        line7_initialIncomeTax: calc.line7,
        line9_incomeTaxLiability: calc.line9,
        line11_amountOwed: calc.line11,
        line12_refund: calc.line12,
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
          INCOME TAX CALCULATION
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
              <span className="font-bold">1.</span> Revenue arising in, sourced
              or derived from Próspera ZEDE from employment, including wages,
              salary and other compensation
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
              <span className="font-bold">2.</span> Presumed Income from
              Employment (50% of line 1 less {currencySymbol}
              {currency === "USD" ? "8,000.00" : "198,000.00"} per
              §§2-1-38-2-0-0-4, et seq.; enter $0 if negative)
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
              <span className="font-bold">3.</span> Revenue arising in, sourced
              or derived from Próspera ZEDE from trade, profession, business or
              company, including royalties, dividends or distributions (other
              than amounts included in line 1)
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
              <span className="font-bold">4.</span> Presumed Income from
              Business (50% of line 3 per §§2-1-38-3-0-0-8, et seq.)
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
              <span className="font-bold">5.</span> Deduction pursuant to
              §2-1-38-4-0-0-21(2) for 10% of amount distributed to you from each
              company that you beneficially own and which paid income taxes on
              such amount in Próspera ZEDE at the company level as a component
              of the company&apos;s presumed income.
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
              <span className="font-bold">6.</span> Aggregate Presumed Income
              (add amounts in lines 2 and 4 and subtract amount in line 5)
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
              <span className="font-bold">7.</span> Initial Income Tax
              Calculation (10% of line 6; if exemption or different rate
              applies, calculate accordingly and specify on separate sheet with
              support)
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
              <span className="font-bold">8.</span> Credit for Marketable Tax
              Credit Applied (attach MTC forms to support amount; CANNOT EXCEED
              AMOUNT in line 7)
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
                  Warning: Credit exceeds line 7 amount ({currencySymbol}
                  {data.line7_initialIncomeTax || "0.00"})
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
              <span className="font-bold">9.</span> Income Tax Liability for Tax
              Year (subtract amount in line 8 from line 7)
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
              <span className="font-bold">10.</span> Amount of Income Tax
              Withheld by Próspera ZEDE for Tax Year (only applicable to filers
              that are not party to a residency contract)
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
              <span className="font-bold">11.</span> Amount You Owe (email
              gsp@prospera.hn for payment options)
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
              <span className="font-bold">12.</span> Refund to Which You are
              Entitled (if amount calculated in line 11 would be negative, enter
              here as positive number; disregard otherwise)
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
