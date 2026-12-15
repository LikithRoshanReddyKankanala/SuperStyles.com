
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { capturePayment } from "@/store/shop/order-slice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

function PaypalReturnPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const [status, setStatus] = useState("processing");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);

    const paymentId = params.get("paymentId");
    const payerId = params.get("PayerID");
    const orderId = sessionStorage.getItem("currentOrderId");
    

    const captureOrder = async () => {
      if (!paymentId || !payerId || !orderId) {
        setStatus("failed");
        setErrorMessage("Missing payment information. Please contact support.");
        return;
      }

      try {
        const response = await dispatch(
          capturePayment({
            paymentId,
            payerId,
            orderId: JSON.parse(orderId),
          })
        ).unwrap();

        if (response?.success) {
          sessionStorage.removeItem("currentOrderId");
          navigate("/shop/payment-success", { replace: true });
        } else {
          throw new Error(response?.message || "Payment capture failed");
        }
      } catch (error) {
        console.error("Payment capture error:", error);
        setStatus("failed");
        setErrorMessage(
          error?.message || "Unable to complete your payment."
        );
      }
    };

    captureOrder();
  }, [dispatch, location.search, navigate]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-5">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>
            {status === "processing"
              ? "Processing Your Payment..."
              : "Payment Could Not Be Completed"}
          </CardTitle>
        </CardHeader>

        <CardContent>
          {status === "processing" ? (
            <p>Please wait while PayPal confirms your payment. Do not close this page.</p>
          ) : (
            <>
              <p className="text-red-500">{errorMessage}</p>
              <button
                className="mt-5 rounded-md bg-black px-5 py-2 text-white"
                onClick={() => navigate("/shop/checkout")}
              >
                Return to Checkout
              </button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default PaypalReturnPage;
