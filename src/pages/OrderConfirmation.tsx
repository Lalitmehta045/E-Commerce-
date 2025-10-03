import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";

const OrderConfirmation = () => {
  const orderNumber = Math.random().toString(36).substring(2, 10).toUpperCase();

  return (
    <div className="container py-16">
      <Card className="max-w-2xl mx-auto p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-lg text-muted-foreground mb-6">
          Thank you for your purchase. Your order has been successfully placed.
        </p>
        
        <div className="bg-muted/30 rounded-lg p-6 mb-8">
          <p className="text-sm text-muted-foreground mb-2">Order Number</p>
          <p className="text-2xl font-bold">{orderNumber}</p>
        </div>
        
        <p className="text-muted-foreground mb-8">
          You will receive an email confirmation shortly with your order details and tracking information.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link to="/products">
            <Button variant="outline" size="lg">
              Continue Shopping
            </Button>
          </Link>
          <Link to="/">
            <Button variant="shop" size="lg">
              Back to Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default OrderConfirmation;
