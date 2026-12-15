
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

function PaymentSuccessPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-5">
      <Card className="w-full max-w-lg p-8 text-center">
        <CardHeader className="items-center">
          <CheckCircle className="h-20 w-20 text-green-500" />

          <CardTitle className="mt-4 text-3xl">
            Payment Successful!
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-gray-600">
            Thank you for shopping with SuperStyles.
            Your payment has been completed successfully.
          </p>

          <Button
            className="mt-6 w-full"
            onClick={() => navigate("/shop/account")}
          >
            View My Orders
          </Button>

          <Button
            variant="outline"
            className="mt-3 w-full"
            onClick={() => navigate("/shop/home")}
          >
            Continue Shopping
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default PaymentSuccessPage;
