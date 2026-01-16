"use client"

import { TaxpayerInfo } from "@/types/form"

interface TaxpayerInfoSectionProps {
  data: TaxpayerInfo
  onChange: (data: TaxpayerInfo) => void
}

export default function TaxpayerInfoSection({
  data,
  onChange,
}: TaxpayerInfoSectionProps) {
  const handleChange = (field: keyof TaxpayerInfo, value: string) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-amber-900 border-b-2 border-amber-600 pb-2">
        Taxpayer Information
      </h2>

      {/* Row 1: Name fields */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-5">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First Name (Taxpayer) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50"
            required
          />
        </div>

        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Middle Initial <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            maxLength={1}
            value={data.middleInitial}
            onChange={(e) =>
              handleChange("middleInitial", e.target.value.toUpperCase())
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50"
            required
          />
        </div>

        <div className="col-span-5">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Name (Taxpayer) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50"
            required
          />
        </div>
      </div>

      {/* Row 2: Permit Number */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          (e)Resident Permit Number (Taxpayer){" "}
          <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.residentPermitNumber}
          onChange={(e) => handleChange("residentPermitNumber", e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50"
          required
        />
      </div>

      {/* Row 3: Home Address */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Home Address (number, apt & street){" "}
          <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.homeAddress}
          onChange={(e) => handleChange("homeAddress", e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50"
          required
        />
      </div>

      {/* Row 4: Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          (e)Residency E-Mail (Taxpayer) <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          value={data.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50"
          required
        />
      </div>

      {/* Row 5: City, Dept/State, Postal, Country */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            City/Town/Jurisdiction <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.city}
            onChange={(e) => handleChange("city", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50"
            required
          />
        </div>

        <div className="col-span-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Dept/State <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.deptState}
            onChange={(e) => handleChange("deptState", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50"
            required
          />
        </div>

        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Postal Code <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.postalCode}
            onChange={(e) => handleChange("postalCode", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50"
            required
          />
        </div>

        <div className="col-span-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Country <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.country}
            onChange={(e) => handleChange("country", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-amber-50"
            required
          />
        </div>
      </div>
    </div>
  )
}
