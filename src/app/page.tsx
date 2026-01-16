"use client"

import { useState } from "react"
import TaxpayerInfoSection from "@/components/TaxpayerInfoSection"
import FormOptionsSection from "@/components/FormOptionsSection"
import Form1Body from "@/components/Form1Body"
import Form3Body from "@/components/Form3Body"
import CertificationSection from "@/components/CertificationSection"
import {
  TaxpayerInfo,
  FormOptions,
  Form1Data,
  Form3Data,
  CertificationData,
} from "@/types/form"
import jsPDF from "jspdf"
import domtoimage from "dom-to-image-more"

const initialTaxpayerInfo: TaxpayerInfo = {
  firstName: "",
  middleInitial: "",
  lastName: "",
  residentPermitNumber: "",
  homeAddress: "",
  email: "",
  city: "",
  deptState: "",
  postalCode: "",
  country: "",
}

const initialFormOptions: FormOptions = {
  formType: "form1",
  currency: "USD",
  accountingMethod: "cash",
  taxYear: new Date().getFullYear().toString(),
  taxQuarter: undefined,
  language: "en",
}

const initialForm1Data: Form1Data = {
  line1_employmentRevenue: "",
  line2_presumedIncomeEmployment: "",
  line3_businessRevenue: "",
  line4_presumedIncomeBusiness: "",
  line5_deduction: "",
  line6_aggregatePresumedIncome: "",
  line7_initialIncomeTax: "",
  line8_marketableTaxCredit: "",
  line9_incomeTaxLiability: "",
  line10_taxWithheld: "",
  line11_amountOwed: "",
  line12_refund: "",
}

const initialForm3Data: Form3Data = {
  line1_retailValue: "",
  line2_presumedValueAdded: "",
  line3_initialVATCalculation: "",
  line4_marketableTaxCredit: "",
  line5_vatLiability: "",
}

const initialCertification: CertificationData = {
  signatureChecked: false,
  signatureName: "",
  signatureDate: new Date().toISOString().split("T")[0],
  preparerSignature: "",
  preparerPermitNumber: "",
  preparerDate: "",
  preparerName: "",
  preparerEmail: "",
}

export default function Home() {
  const [taxpayerInfo, setTaxpayerInfo] =
    useState<TaxpayerInfo>(initialTaxpayerInfo)
  const [formOptions, setFormOptions] =
    useState<FormOptions>(initialFormOptions)
  const [form1Data, setForm1Data] = useState<Form1Data>(initialForm1Data)
  const [form3Data, setForm3Data] = useState<Form3Data>(initialForm3Data)
  const [certification, setCertification] =
    useState<CertificationData>(initialCertification)

  const isSpanish = formOptions.language === "es"

  const getFormTitle = () => {
    if (formOptions.formType === "form1") {
      return isSpanish
        ? `Declaración del Impuesto sobre la Renta de las Personas Físicas Próspera ZEDE – Año fiscal ${
            formOptions.taxYear || "20__"
          }`
        : `Próspera ZEDE Natural Person Income Tax Return – Tax Year ${
            formOptions.taxYear || "20__"
          }`
    }
    const quarter = formOptions.taxQuarter || "___"
    return isSpanish
      ? `Declaración Trimestral del IVA al por Menor Próspera ZEDE (Minorista de Personas Naturales) – Trimestre fiscal ${quarter}; Año fiscal ${
          formOptions.taxYear || "20__"
        }`
      : `Próspera ZEDE Retail VAT Quarterly Return (Natural Person Retailer) – Tax Quarter ${quarter}; Tax Year ${
          formOptions.taxYear || "20__"
        }`
  }

  const getFormNumber = () => {
    return formOptions.formType === "form1"
      ? isSpanish
        ? "FORMULARIO 1"
        : "FORM 1"
      : isSpanish
      ? "FORMULARIO 3"
      : "FORM 3"
  }

  const pageLabels = {
    portalTitle: isSpanish
      ? "Portal de Impuestos Próspera"
      : "Próspera Tax Portal",
    portalSubtitle: isSpanish
      ? "Sistema de Declaración de Impuestos ZEDE"
      : "ZEDE Tax Return Filing System",
    form1Type: isSpanish
      ? "Declaración del Impuesto sobre la Renta"
      : "Income Tax Return",
    form3Type: isSpanish
      ? "IVA al por Menor Trimestral"
      : "Retail VAT Quarterly",
    requiredFields: isSpanish ? "Campos obligatorios" : "Required fields",
    resetForm: isSpanish ? "Restablecer Formulario" : "Reset Form",
    generatePdf: isSpanish ? "Generar PDF" : "Generate PDF",
    generatingPdf: isSpanish ? "Generando..." : "Generating...",
    emailFooter: isSpanish
      ? "Envíe el formulario completado al Comisionado de Impuestos de Próspera:"
      : "Email completed form to Próspera Tax Commissioner:",
  }

  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false)

  const generatePDF = async () => {
    const element = document.getElementById("tax-form-content")
    if (!element) return

    setIsGeneratingPdf(true)

    try {
      // Use dom-to-image-more which handles modern CSS better
      const imgData = await domtoimage.toPng(element, {
        quality: 1,
        bgcolor: "#ffffff",
        scale: 2, // Higher quality
      })

      // Get image dimensions by loading it
      const img = new Image()
      await new Promise((resolve, reject) => {
        img.onload = resolve
        img.onerror = reject
        img.src = imgData
      })

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      })

      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = img.width
      const imgHeight = img.height
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
      const imgX = (pdfWidth - imgWidth * ratio) / 2
      const scaledHeight = imgHeight * ratio

      // If content is taller than one page, split across multiple pages
      let heightLeft = scaledHeight
      let position = 0

      // Add first page
      pdf.addImage(
        imgData,
        "PNG",
        imgX,
        position,
        imgWidth * ratio,
        scaledHeight
      )
      heightLeft -= pdfHeight

      // Add additional pages if needed
      while (heightLeft > 0) {
        position = heightLeft - scaledHeight
        pdf.addPage()
        pdf.addImage(
          imgData,
          "PNG",
          imgX,
          position,
          imgWidth * ratio,
          scaledHeight
        )
        heightLeft -= pdfHeight
      }

      // Generate filename
      const formType = formOptions.formType === "form1" ? "Form1" : "Form3"
      const taxpayerName = taxpayerInfo.lastName || "TaxReturn"
      const fileName = `Prospera_${formType}_${taxpayerName}_${formOptions.taxYear}.pdf`

      pdf.save(fileName)
    } catch (error) {
      console.error("Error generating PDF:", error)
      alert(
        isSpanish
          ? "Error al generar el PDF. Por favor, inténtelo de nuevo."
          : "Error generating PDF. Please try again."
      )
    } finally {
      setIsGeneratingPdf(false)
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 via-amber-50 to-sky-50">
      {/* Header */}
      <header className="bg-linear-to-r from-amber-700 via-amber-600 to-amber-700 text-white shadow-lg">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                {pageLabels.portalTitle}
              </h1>
              <p className="text-amber-100 mt-1">{pageLabels.portalSubtitle}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{getFormNumber()}</div>
              <div className="text-amber-200 text-sm">
                {formOptions.formType === "form1"
                  ? pageLabels.form1Type
                  : pageLabels.form3Type}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Form Title Bar */}
      <div className="bg-white border-b-4 border-amber-500 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-800 text-center">
            {getFormTitle()}
          </h2>
        </div>
      </div>

      {/* Main Form */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Form Options */}
        <section>
          <FormOptionsSection data={formOptions} onChange={setFormOptions} />
        </section>

        <div className="bg-white rounded-xl shadow-xl overflow-hidden mt-5">
          {/* Form Content */}
          <div id="tax-form-content" className="p-8 space-y-10">
            {/* Taxpayer Info */}
            <section>
              <TaxpayerInfoSection
                data={taxpayerInfo}
                onChange={setTaxpayerInfo}
                language={formOptions.language}
              />
            </section>

            {/* Divider */}
            <div className="border-t-2 border-gray-200"></div>

            {/* Form Body - Conditional */}
            <section>
              {formOptions.formType === "form1" ? (
                <Form1Body
                  data={form1Data}
                  currency={formOptions.currency}
                  onChange={setForm1Data}
                  language={formOptions.language}
                />
              ) : (
                <Form3Body
                  data={form3Data}
                  currency={formOptions.currency}
                  onChange={setForm3Data}
                  language={formOptions.language}
                />
              )}
            </section>

            {/* Divider */}
            <div className="border-t-2 border-gray-200"></div>

            {/* Certification */}
            <section>
              <CertificationSection
                data={certification}
                onChange={setCertification}
                language={formOptions.language}
              />
            </section>
          </div>

          {/* Form Actions */}
          <div className="bg-gray-50 border-t border-gray-200 px-8 py-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                <span className="text-red-500">*</span>{" "}
                {pageLabels.requiredFields}
              </p>
              <div className="flex space-x-4">
                <button
                  type="button"
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium"
                  onClick={() => {
                    setTaxpayerInfo(initialTaxpayerInfo)
                    setFormOptions(initialFormOptions)
                    setForm1Data(initialForm1Data)
                    setForm3Data(initialForm3Data)
                    setCertification(initialCertification)
                  }}
                >
                  {pageLabels.resetForm}
                </button>
                <button
                  type="button"
                  className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={generatePDF}
                  disabled={isGeneratingPdf}
                >
                  {isGeneratingPdf
                    ? pageLabels.generatingPdf
                    : pageLabels.generatePdf}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            {pageLabels.emailFooter}{" "}
            <a
              href="mailto:gsp@prospera.hn"
              className="text-amber-600 hover:text-amber-700 font-medium"
            >
              gsp@prospera.hn
            </a>
          </p>
        </div>
      </main>
    </div>
  )
}
