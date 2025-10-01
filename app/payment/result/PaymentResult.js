"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import PaymentReceipt from "@/component/PaymentReceipt";

export default function PaymentResult() {



  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");
  const [status, setStatus] = useState("Checking payment...");
  const [statusBg, setstatusBg] = useState("bg-purple-200")
  const [isSuccess, setisSuccess] = useState(null)
  const [bg, setbg] = useState("/purplebg.png")
  const [date, setdate] = useState("Fetching...")
  const [time, settime] = useState("Fetching...")
  const [OrderData, setOrderData] = useState({})

  const [dateObj, setdateObj] = useState(new Date("2025-10-01T22:34:50+05:30"))

  const created_at = "2025-10-01T22:00:50+05:30";
  // const dateObj = new Date(created_at);



  useEffect(() => {
    if (!orderId) return;

    async function checkStatus() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/verify-order?order_id=${orderId}`);
        const data = await res.json();

        if (!res.ok) {
          setStatus("Error: " + JSON.stringify(data));
          return;
        }

        // console.log(data);
        const orderDate = new Date(data.created_at);
        setOrderData(data)

        const formattedDate = orderDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        });

        const formattedTime = orderDate.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });

        setdate(formattedDate);
        settime(formattedTime);

        if (data.order_status === "PAID") {
          setStatus("✅ Payment successful!");
          setstatusBg("bg-green-200")
          setbg("/success.png")
          setisSuccess(true)


        } else {
          setStatus("❌ Payment failed! ");
          setstatusBg("bg-red-200")
          setbg("/failed.png")
          setisSuccess(false)
        }
      } catch (err) {
        setStatus("Server error: " + String(err));
      }
    }

    checkStatus();
  }, [orderId]);

  return (<div className={` w-full min-h-[100vh]  overflow-x-hidden border flex flex-col  justify-start items-center bg-cover bg-center bg-no-repeat`}
    style={{ backgroundImage: `url(${bg})` }}>
    <div className="bg-purple-500 w-full h-20 flex items-center lg:py-5">


      <div className="absolute left-3 top-3">

        <img className="h-15 drop-shadow-[2px 2px 4px white]  " src="/GMAC.png" alt="GMAC" />

      </div>
      <p className="text-white font-bold  text-center w-full  text-2xl lg:text-4xl">Payment Varification</p>

    </div>
    <div className="w-full flex flex-col  items-center justify-around gap-10 lg:gap-0">



      
      <PaymentReceipt  orderId={orderId} isSuccess={isSuccess} date={date} time={time} />
    </div>

  </div>
  );
}
