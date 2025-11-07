'use client'

import Image from 'next/image';
import React from 'react';

export default function CreditAppraisalForm() {
  const data = {
    business: { name: 'Royal Pharmacy Ltd.', nature: 'Retail & Wholesale Pharmaceutical', coi: 'C.123456/2020', type: 'Private Limited' },
    address: {
      postal: 'P.O BOX 4567', code: '00100', email: 'info@royalpharmacy.co.ke', phone: '+254 712 345 678',
      county: 'Nairobi', town: 'Westlands', plot: 'LR.209/1234', pin: 'A012345678B',
      ppb: 'PPB/PREM/2021/5678', superName: 'Dr. Jane Kamau', superReg: 'B-98765'
    },
    director: { name: 'Mr. John Mwangi', id: 'ID 23456789', pin: 'A012345678B', phone: '+254 722 111 222' },
    purchasers: ['Mary Otieno', 'Peter Njoroge'],
    signatories: ['John Mwangi', 'Jane Kamau'],
    sigRequired: '2',
    turnover: 'KES 999,888',
    creditReq: 'KES 999,888',
    creditPeriod: '30 Days',
    suppliers: [
      { name: 'Nescopharm Africa Ltd.', contact: 'Sales', phone: '+254 750 358 680', limit: 'KES 2M' },
      { name: 'Medicare Distributors', contact: 'Ann Wambui', phone: '+254 733 999 888', limit: 'KES 1.5M' },
    ],
    bank: { name: 'KCB Bank Kenya', branch: 'Westlands', acc: '1102345678' },
    inDefault: 'No',
  };

  return (
    <>
      {/* ────────────────────── PRINT STYLES ────────────────────── */}
      <style jsx>{`
        @media print {
          @page { size: A4; margin: 0.5cm; }
          body * { visibility: hidden; }
          #printable, #printable * { visibility: visible; }
          #printable { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
          .page-break { page-break-before: always; }
          h1, h2, h3 { margin: 4pt 0; }
          p, td, th { font-size: 10pt; line-height: 1.5; }
          .stamp-box {
            height: 130px;
            width: 260px;
            border: 1px solid #000;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 12pt;
            margin-right: 2rem;
            padding: 8px;
          }

          /* FORCE BACKGROUND COLORS IN PRINT */
          .bg-\\[\\#3b63a0\\], .bg-\\[\\#616190\\] {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
          .bg-\\[\\#3b63a0\\] { background-color: #3b63a0 !important; }
          .bg-\\[\\#616190\\] { background-color: #616190 !important; }

          table th { background-color: #f0f0f0 !important; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }

        /* SCREEN STYLES */
        .container { 
          font-family: 'Times New Roman', serif; 
          padding: 12px; 
          max-width: 21cm; 
          margin: auto; 
        }
        table { 
          width: 100%; 
          border-collapse: collapse; 
          margin: 8px 0; 
        }
        th, td { 
          border: 1px solid #000; 
          padding: 6px 8px; 
          text-align: left; 
          vertical-align: top; 
        }
        th { 
          background: #f0f0f0; 
          font-weight: bold; 
        }
        .text-center { text-align: center; }
        .font-bold { font-weight: bold; }
        .flex { display: flex; }
        .gap-20 { gap: 5rem; }
        .gap-30 { gap: 7rem; }
        .gap-6 { gap: 1.5rem; }
        .border-b { border-bottom: 1px solid #000; }
        .w-40 { width: 10rem; }
        .w-48 { width: 12rem; }
        .mb-1 { margin-bottom: 0.25rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-3 { margin-bottom: 0.75rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-5 { margin-bottom: 1.25rem; }
        .nowrap { white-space: nowrap; }
        .pre-line { white-space: pre-line; }
        .leading-relaxed { line-height: 1.6; }
      `}</style>

      <div id="printable" className="container">

        {/* ────────────────────── PAGE 1 ────────────────────── */}
        <div>
          {/* EXACT HEADER - 100% PRESERVED */}
          <div className='flex h-50 w-full'>
            <div className='bg-[#3b63a0] h-full w-[30%] p-4 flex justify-center items-center'>
              <Image src={'/logo.PNG'} alt='logo' width={200} height={200} />
            </div>
            <div className='bg-[#616190] h-full w-[70%] flex flex-col text-white pl-16 pt-2'>
              <h2 className='text-[32px] uppercase border-b-2 border-blue-500 w-fit'>nescopharm africa ltd.</h2>
              <h3>P.O BOX:6577-00100, Nairobi-Kenya</h3>
              <h3>Kampala Road, Off Enterprise Road</h3>
              <h3>Mob:+254750 358 680</h3>
              <h3>Email:info@nescopharm.com/admin@nescopharm.com</h3>
              <h3>accounts@nescopharm.com/sales@nescopharm.com</h3>
            </div>
          </div>

          <h1 className="text-center uppercase underline font-bold text-[32px] my-3">Credit Appraisal Information Form</h1>

          {/* Business Information */}
          <table className="mb-3">
            <tbody>
              <tr><td className="w-40 font-bold">Registered Business Name:</td><td>{data.business.name}</td></tr>
              <tr><td className="font-bold">Nature of Business:</td><td>{data.business.nature}</td></tr>
              <tr><td className="font-bold">Certificate of Incorporation Number (COI):</td><td>{data.business.coi}</td></tr>
              <tr><td className="font-bold">Type of company:</td><td>{data.business.type}</td></tr>
            </tbody>
          </table>

          {/* Address & Contact */}
          <table className="mb-4">
            <tbody>
              <tr>
                <td className="w-40 font-bold">Postal Address</td>
                <td>P.O BOX: {data.address.postal} &nbsp;&nbsp; Code: {data.address.code}</td>
              </tr>
              <tr><td className="font-bold">Email Address:</td><td>{data.address.email}</td></tr>
              <tr><td className="font-bold">Phone No:</td><td>{data.address.phone}</td></tr>
              <tr>
                <td className="w-40 font-bold">Physical Location of Premises</td>
                <td>County: {data.address.county} &nbsp;&nbsp; Town: {data.address.town} &nbsp;&nbsp; Plot/LR No: {data.address.plot}</td>
              </tr>
              <tr><td className="font-bold">PIN NO:</td><td>{data.address.pin}</td></tr>
              <tr><td className="font-bold">PPB Premise License:</td><td>{data.address.ppb}</td></tr>
              <tr>
                <td className="font-bold">Superintendent Pharmacist</td>
                <td>Name: {data.address.superName} &nbsp;&nbsp; Reg B: {data.address.superReg}</td>
              </tr>
            </tbody>
          </table>

          {/* Director / Owner */}
          <table className="mb-3">
            <thead><tr><th>S/No</th><th>Director/Owner Name</th><th>ID/passport No.</th><th>PIN</th><th>phone No.</th></tr></thead>
            <tbody>
              <tr>
                <td className="text-center">1.</td>
                <td>{data.director.name}</td>
                <td>{data.director.id}</td>
                <td>{data.director.pin}</td>
                <td>{data.director.phone}</td>
              </tr>
            </tbody>
          </table>

          {/* Authorized Purchasers */}
          <table className="mb-3">
            <thead><tr><th>S/No</th><th>Name</th><th>Signature</th></tr></thead>
            <tbody>
              {data.purchasers.map((n, i) => (
                <tr key={i}>
                  <td className="text-center">{i + 1}.</td>
                  <td>{n}</td>
                  <td>____________________</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Cheque Signatories */}
          <table className="mb-1">
            <thead><tr><th>S/No</th><th>Name</th><th>Signature</th></tr></thead>
            <tbody>
              {data.signatories.map((n, i) => (
                <tr key={i}>
                  <td className="text-center">{i + 1}.</td>
                  <td>{n}</td>
                  <td>____________________</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mb-3"><strong>No. of signatures required on cheques:</strong> {data.sigRequired}</p>

          {/* Financial Information */}
          <p className="mb-3 nowrap">
            <strong>Annual Turnover(KES):</strong> {data.turnover} &nbsp;&nbsp;&nbsp;
            <strong>Credit Required(KES):</strong> {data.creditReq} &nbsp;&nbsp;&nbsp;
            <strong>Credit period Required:</strong> {data.creditPeriod}
          </p>
        </div>

        {/* ────────────────────── PAGE BREAK ────────────────────── */}
        <div className="page-break"></div>

        {/* ────────────────────── PAGE 2 ────────────────────── */}
        <div>
          <h2 className="mb-2">Supplied by:</h2>
          <table className="mb-4">
            <thead><tr><th>S/No</th><th>Supplier Name</th><th>Contact Person</th><th>Phone No.</th><th>Credit Limit</th></tr></thead>
            <tbody>
              {data.suppliers.map((s, i) => (
                <tr key={i}>
                  <td className="text-center">{i + 1}.</td>
                  <td>{s.name}</td>
                  <td>{s.contact}</td>
                  <td>{s.phone}</td>
                  <td>{s.limit}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mb-3 nowrap">
            <strong>Bank name:</strong> {data.bank.name} &nbsp;&nbsp;
            <strong>Branch:</strong> {data.bank.branch} &nbsp;&nbsp;
            <strong>Account no:</strong> {data.bank.acc}
          </p>

          <p className="mb-1"><strong>Are you in default of any trade credit or bank advances or loan?:</strong> {data.inDefault}</p>

          <p className="text-xs mb-4 pre-line leading-relaxed">
            Payment should be ensured as per agreed payment terms only. If the delay is beyond acceptable days, interest of 1.5% per month might be added as per discretion of the management. Credit appraisal will take 3–5 days for account evaluation.
          </p>

          <div className="flex mb-5 gap-6">
            <div className="stamp-box border-2 border-gray-700 p-2">Sample stamp for company recognition</div>
            <div className="flex-1">
              <p className="font-bold mb-2">Kindly attach the following:</p>
              <ul className="list-none pl-5 space-y-1 text-sm">
                <li>* KRA PIN Certificate</li>
                <li>* Certificate of Incorporation</li>
                <li>* PPB Premises Registration License for Superintendent Pharmacy/Pharmacist Technologist</li>
                <li>* PPB Wholesale Dealers License (if applicable)</li>
              </ul>
            </div>
          </div>

          <div className="mb-5 text-sm space-y-2">
            <p>I agree that the information on this application is true and that authority is granted to enquire on any necessary information in relation to this application.</p>
            <p>I confirm that I have authorized <strong>Nescopharm Africa Limited</strong> to have access to and share my credit information with licensed credit references.</p>
          </div>

          <div className="mb-5">
            <div className="flex gap-20">
              <span>Name <span className="border-b w-48 inline-block ml-2">{data.director.name}</span></span>
              <span>Signature <span className="border-b w-48 inline-block ml-2"></span></span>
              <span>Date <span className="border-b w-48 inline-block ml-2"></span></span>
            </div>
            <div className="flex gap-20 mt-4">
              <span>Name <span className="border-b w-48 inline-block ml-2"></span></span>
              <span>Signature <span className="border-b w-48 inline-block ml-2"></span></span>
              <span>Date <span className="border-b w-48 inline-block ml-2"></span></span>
            </div>
            <p className="border-b border-gray-700 w-96 mt-5 uppercase font-bold text-sm">
              RECOMMENDED BY MARKETING MANAGER/REPRESENTATIVE
            </p>
          </div>

          <div>
            <div className="flex gap-30">
              <span>Credit limit approved <span className="border-b w-48 inline-block ml-2"></span></span>
              <span>Credit period approved <span className="border-b w-48 inline-block ml-2"></span></span>
              <span>Date <span className="border-b w-48 inline-block ml-2"></span></span>
            </div>
            <div className="flex gap-30 mt-4">
              <span>Approved by <span className="border-b w-48 inline-block ml-2"></span></span>
              <span>Signature <span className="border-b w-48 inline-block ml-2"></span></span>
              <span>Date <span className="border-b w-48 inline-block ml-2"></span></span>
            </div>
          </div>
        </div>
      </div>

      {/* Print Button */}
      <div className="no-print text-center my-10">
        <button
          onClick={() => window.print()}
          className="bg-blue-600 text-white px-10 py-3 rounded font-bold hover:bg-blue-700 text-lg transition"
        >
          Print 
        </button>
      </div>
    </>
  );
}