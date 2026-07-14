// app/layout.js
export const metadata = {
  title: "Instant Bank Loan & Credit Card Eligibility Checker",
  description: "Check your eligibility for top Indian banks' credit cards and loans in 1 minute.",
  verification: {
    other: {
      "verify-admitad": "92c2cf2a76", // आपका एडमिटैड कोड यहाँ मर्ज हो गया है
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* यह ट्रेडिशनल मेटा टैग बैकअप के लिए भी रहेगा */}
        <meta name="verify-admitad" content="92c2cf2a76" />
      </head>
      <body className="bg-gray-50 antialiased">
        {children}
      </body>
    </html>
  );
}
