"use client";

import { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import Link from "next/link";

export default function PaymentReceipt({ orderId,OrderData,date, time }) {
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("Checking payment...");
  const [isSuccess, setIsSuccess] = useState(null);
  const [customer, setcustomer] = useState({})
  const [amount, setamount] = useState("")
  const receiptRef = useRef();

  useEffect(() => {
    if (!orderId) return;
    let mounted = true;

    async function fetchOrder() {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/verify-order?order_id=${orderId}`
        );
        const data = await res.json();

        console.log("Fetched order data:", data);

        if (!res.ok) {
          if (!mounted) return;
          setStatus("Error: " + JSON.stringify(data));
          setLoading(false);
          return;
        }

        if (!mounted) return;
        setOrder(data);
        setcustomer(data.customer_details)
        setamount(data.order_amount)
        setStatus(
          data.order_status === "PAID"
            ? "✅ Payment successful!"
            : "❌ Payment failed!"
        );
        setIsSuccess(data.order_status === "PAID");
        setLoading(false);
      } catch (err) {
        if (!mounted) return;
        setStatus("Server error: " + String(err));
        setLoading(false);
      }
    }

    fetchOrder();
    return () => {
      mounted = false;
    };
  }, [orderId]);

  

  // Download PDF using html2canvas + jsPDF (dynamic import)
  const handleDownloadPdf = async () => {
    if (!receiptRef.current) return;
    try {
      // Dynamic import to avoid SSR bundling issues
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);

      // capture the receipt node
      const canvas = await html2canvas(receiptRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });

      // create PDF
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });

      // calculate image size to fit A4 (pt)
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      // scale image to page width
      const imgProps = pdf.getImageProperties(imgData);
      const imgWidth = pageWidth - 40; // margin 20pt each side
      const imgHeight = (imgProps.height * imgWidth) / imgProps.width;

      pdf.addImage(imgData, "PNG", 20, 20, imgWidth, imgHeight);
      pdf.save(`receipt_${orderId || Date.now()}.pdf`);
    } catch (err) {
      console.error("PDF generation error:", err);
      alert("Could not generate PDF. Try printing instead.");
    }
  };

//   const handlePrint = useReactToPrint({
//     content: () => receiptRef.current,
//     documentTitle: "payment-receipt",
//   });

  return (
    <div className="max-h-[100vh] flex flex-col items-center rounded-lg bg-gray-50 p-6 my-10">
      <div className="w-full max-w-3xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Payment Result</h2>
          <div>
            <Link href="/home" className="text-sm text-purple-600">
              ← Back to home
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="p-6 rounded-lg bg-white shadow-sm">Checking payment...</div>
        ) : (
          <>
            <div className={`p-6 rounded-lg mb-4 bg-white shadow-sm`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-500">Order ID</div>
                  <div className="font-mono font-semibold">{orderId}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">Status</div>
                  <div className={isSuccess ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                    {status}
                  </div>
                </div>
              </div>
            </div>

            {/* Receipt card (this is what we render / export) */}
            <div
              ref={receiptRef}
              className="receipt bg-white p-6 rounded-lg shadow-md"
              style={{ color: "#111" }}
            >
              <div className="header">
                <div className="flex items-center gap-3 mb-4">
                  <img  src="/GMAC.png" alt="GMAC" className="logo h-10" />
                  <div style={{ marginTop: 8, fontSize: 14 }}>GMAC SPACE</div>
                </div>
                <div className="meta">
                  <div>Receipt</div>
                  <div style={{ marginTop: 6 }}>
                    <div>Order: <strong>{orderId}</strong></div>
                    <div>Date: <strong>{date}</strong></div>
                    <div>Time: <strong>{time}</strong></div>
                  </div>
                </div>
              </div>

              <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "12px 0" }} />

              <div>
                <div style={{ fontSize: 13, color: "#555", marginBottom: 6 }}>Billed To</div>
                <div style={{ fontWeight: 700 }}>
                  {customer.customer_name || customer.customer_email.split("@")[0] || "Valued Supporter"}
                </div>
                {customer.customer_email && <div style={{ fontSize: 13, color: "#666" }}>{customer.customer_email}</div>}
              </div>

              <table className="items" style={{ width: "100%", marginTop: 16 }}>
                <thead>
                  <tr>
                    <th style={{ width: "70%", textAlign: "left"  }}>Description</th>
                    <th style={{ width: "30%", textAlign: "right" }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{order?.description || "Donation / Payment"}</td>
                    <td style={{ textAlign: "right" }}>
                      ₹{amount}
                    </td>
                  </tr>

                  {/* add other line items if API returns them */}
                  {order?.line_items?.map((li, idx) => (
                    <tr key={idx}>
                      <td>{li.name}</td>
                      <td style={{ textAlign: "right" }}>₹{amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="total">
                Total: ₹{amount}
              </div>

              {/* <div style={{ marginTop: 16, fontSize: 12, color: "#666" }}>
                Payment Method: {order?.payment_method || order?.gateway || "Unknown"}
                <br />
                Transaction ID: {order?.transaction_id || order?.payment_id || "-"}
              </div> */}

              <div style={{ marginTop: 18, fontSize: 12, color: "#444" }}>
                Thank you for supporting GMAC. This receipt confirms your payment.
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleDownloadPdf}
                className="px-4 py-2 bg-purple-600 text-white rounded hover:opacity-95"
              >
                Download PDF
              </button>

              {/* <button
                onClick={handlePrint}
                className="px-4 py-2 border border-gray-300 rounded bg-white"
              >
                Print
              </button> */}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
