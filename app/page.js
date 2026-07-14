// फ़ाइल का नाम: app/page.js
"use client";
import { useState } from "react";

export default function EligibilityForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    need: "",
    employment: "Salaried",
    income: "",
    name: "",
    phone: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);

  // Google AI Search (SEO) के लिए Schema
  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    "name": "Instant Credit Card & Loan Eligibility Checker",
    "description": "Check your eligibility for top Indian banks' credit cards and loans in 1 minute.",
    "provider": {
      "@type": "BankOrCreditUnion",
      "name": "Financial Affiliate Portal"
    }
  };

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log("Saving Data to Firebase...", formData);

      // डिफ़ॉल्ट एफिलिएट लिंक (अप्रूवल के बाद इसे असली लिंक से बदलेंगे)
      let affiliateUrl = "https://your-affiliate-link-here.com"; 
      
      if (formData.need === "Credit Card" && parseInt(formData.income) > 30000) {
        affiliateUrl = "https://your-premium-card-link.com"; 
      } else if (formData.need === "Loan") {
        affiliateUrl = "https://your-personal-loan-link.com"; 
      }

      window.location.href = affiliateUrl;
    } catch (error) {
      console.error("Error", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 16px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />

      <div style={{ maxWidth: '400px', width: '100%', backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', padding: '32px', border: '1px solid #f3f4f6' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', textAlign: 'center', margin: '0 0 8px 0' }}>
          Check Bank Eligibility
        </h2>
        <p style={{ fontSize: '14px', color: '#6b7280', textAlign: 'center', margin: '0 0 32px 0' }}>
          100% Secure & Approved by RBI Partner Banks
        </p>

        <form onSubmit={handleSubmit}>
          {/* STEP 1: Selection */}
          {step === 1 && (
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '16px' }}>What do you need?</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {["Credit Card", "Loan"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setFormData({ ...formData, need: option });
                      handleNext();
                    }}
                    style={{
                      padding: '16px',
                      border: formData.need === option ? '2px solid #2563eb' : '2px solid #e5e7eb',
                      backgroundColor: formData.need === option ? '#eff6ff' : '#fff',
                      color: formData.need === option ? '#2563eb' : '#4b5563',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      fontWeight: '500'
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Income */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px' }}>Employment Type</label>
                <select
                  value={formData.employment}
                  onChange={(e) => setFormData({ ...formData, employment: e.target.value })}
                  style={{ width: '100%', padding: '12px', border: '1px solid #d1d5db', borderRadius: '12px' }}
                >
                  <option value="Salaried">Salaried (नौकरीपेशा)</option>
                  <option value="Self-Employed">Self-Employed (बिजनेस)</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px' }}>Monthly Income (INR)</label>
                <input
                  type="number"
                  placeholder="e.g., 25000"
                  required
                  value={formData.income}
                  onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                  style={{ width: '100%', padding: '12px', border: '1px solid #d1d5db', borderRadius: '12px', boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'between', marginTop: '16px' }}>
                <button type="button" onClick={handleBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}>Back</button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!formData.income}
                  style={{ marginLeft: 'auto', backgroundColor: '#2563eb', color: '#fff', padding: '10px 24px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Details */}
          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '4px' }}>Full Name (As on PAN)</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', padding: '12px', border: '1px solid #d1d5db', borderRadius: '12px', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '4px' }}>Mobile Number</label>
                <input
                  type="tel"
                  maxLength="10"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  style={{ width: '100%', padding: '12px', border: '1px solid #d1d5db', borderRadius: '12px', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '4px' }}>Pincode</label>
                <input
                  type="text"
                  maxLength="6"
                  required
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  style={{ width: '100%', padding: '12px', border: '1px solid #d1d5db', borderRadius: '12px', boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'between', marginTop: '16px' }}>
                <button type="button" onClick={handleBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}>Back</button>
                <button
                  type="submit"
                  disabled={loading}
                  style={{ marginLeft: 'auto', backgroundColor: '#16a34a', color: '#fff', padding: '10px 24px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
                >
                  {loading ? "Checking..." : "Check Offers & Apply"}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
