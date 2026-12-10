"use client";

import Link from "next/link";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Package, CreditCard, ArrowRight } from "lucide-react";
import { useCart } from "../../CartContext";

// Separate component for the content that uses useSearchParams
function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const { clear } = useCart();
  const [orderDetails, setOrderDetails] = useState<{
    sessionId: string;
    amount: number;
    currency: string;
  } | null>(null);

  useEffect(() => {
    // Get session ID from URL parameters
    const sessionId = searchParams.get('session_id');

    if (sessionId) {
      // Fetch order details from Stripe session
      fetch(`/api/stripe/session/${sessionId}`)
        .then(res => res.json())
        .then(data => {
          if (data.session) {
            setOrderDetails({
              sessionId,
              amount: data.session.amount_total / 100, // Convert from cents
              currency: data.session.currency,
            });
          }
        })
        .catch(error => {
          console.error('Error fetching session details:', error);
        });

      // Clear the cart since the order was successful
      clear();
    }
  }, [searchParams, clear]);

  return (
    <main className="mx-auto w-full max-w-[1120px] px-4 pb-24 sm:px-6 pt-12">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="bg-success/10 p-4 rounded-full">
            <CheckCircle className="h-16 w-16 text-success" />
          </div>
        </div>

        {/* Success Message */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Payment Successful!</h1>
          <p className="text-lg text-muted-foreground">
            Thank you for your purchase. Your order has been processed successfully.
          </p>
        </div>

        {/* Order Details */}
        {orderDetails && (
          <Card className="p-6 border-success/30 bg-success/10">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-success">
                <CreditCard className="h-5 w-5" />
                <span className="font-medium">Order Details</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-left">
                  <div className="text-muted-foreground">Order ID</div>
                  <div className="font-mono text-xs">
                    {orderDetails.sessionId.slice(-8).toUpperCase()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-muted-foreground">Amount</div>
                  <div className="font-semibold">
                    ${orderDetails.amount.toFixed(2)} {orderDetails.currency.toUpperCase()}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Next Steps */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Package className="h-5 w-5 text-primary" />
              <span className="font-medium">What&apos;s Next?</span>
            </div>

            <div className="text-sm text-muted-foreground space-y-2 text-left">
              <p>• We&apos;ll send you a confirmation email with your order details</p>
              <p>• Your website project will begin processing within 1-2 business days</p>
              <p>• You&apos;ll receive regular updates on the progress of your project</p>
              <p>• Feel free to contact us if you have any questions</p>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="bg-primary hover:bg-primary">
            <Link href="/store">
              Continue Shopping
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button asChild variant="outline">
            <Link href="/contact">
              Contact Support
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <main className="mx-auto w-full max-w-[1120px] px-4 pb-24 sm:px-6 pt-12">
        <div className="max-w-2xl mx-auto text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-16 w-16 bg-muted rounded-full mx-auto"></div>
            <div className="h-8 w-64 bg-muted rounded mx-auto"></div>
            <div className="h-4 w-96 bg-muted rounded mx-auto"></div>
          </div>
        </div>
      </main>
    }>
      <CheckoutSuccessContent />
    </Suspense>
  );
}
