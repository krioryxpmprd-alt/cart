import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Check, Loader2, AlertCircle } from 'lucide-react';
import { getUrlParameter, pollPaymentStatus } from '../utils/paymentHelpers';
import { cartManager } from '../data/mock';

const CheckoutSuccess = ({ setCartItemCount }) => {
  const [status, setStatus] = useState('checking');
  const [message, setMessage] = useState('Verifying your payment...');
  const [orderData, setOrderData] = useState(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const sessionId = searchParams.get('session_id') || getUrlParameter('session_id');
    const orderId = searchParams.get('order_id') || getUrlParameter('order_id');

    if (sessionId) {
      // Clear cart immediately since user reached success page
      cartManager.clearCart();
      setCartItemCount(0);

      // Poll payment status
      pollPaymentStatus(sessionId, (msg, type, data) => {
        setMessage(msg);
        setStatus(type);
        if (data) {
          setOrderData(data);
        }
      });
    } else {
      setStatus('error');
      setMessage('Invalid payment session. Please try again.');
    }
  }, [searchParams, setCartItemCount]);

  const getStatusIcon = () => {
    switch (status) {
      case 'success':
        return <Check className="w-12 h-12 text-green-600" />;
      case 'error':
        return <AlertCircle className="w-12 h-12 text-red-600" />;
      case 'pending':
      case 'checking':
      default:
        return <Loader2 className="w-12 h-12 text-[rgb(255,113,48)] animate-spin" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'success':
        return 'text-green-600';
      case 'error':
        return 'text-red-600';
      case 'pending':
      case 'checking':
      default:
        return 'text-[rgb(255,113,48)]';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-8 text-center">
          <div className="mb-6">
            {getStatusIcon()}
          </div>
          
          <h2 className={`text-2xl font-bold mb-4 ${getStatusColor()}`}>
            {status === 'success' ? 'Payment Successful!' : 
             status === 'error' ? 'Payment Failed' : 
             'Processing Payment...'}
          </h2>
          
          <p className="text-gray-600 mb-6">
            {message}
          </p>

          {orderData && status === 'success' && (
            <div className="bg-green-50 rounded-lg p-4 mb-6 text-left">
              <h3 className="font-semibold text-green-800 mb-2">Order Details:</h3>
              <div className="text-sm text-green-700 space-y-1">
                <p><strong>Amount:</strong> ${(orderData.amount_total / 100).toFixed(2)}</p>
                <p><strong>Currency:</strong> {orderData.currency.toUpperCase()}</p>
                {orderData.metadata?.order_id && (
                  <p><strong>Order ID:</strong> {orderData.metadata.order_id}</p>
                )}
              </div>
            </div>
          )}

          <div className="space-y-3">
            {status === 'success' && (
              <>
                <Button 
                  className="w-full bg-[rgb(255,113,48)] hover:bg-[rgb(235,93,28)] text-white"
                  onClick={() => navigate('/')}
                >
                  Continue Shopping
                </Button>
                {orderData?.metadata?.order_id && (
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => navigate(`/orders/${orderData.metadata.order_id}`)}
                  >
                    View Order Details
                  </Button>
                )}
              </>
            )}
            
            {status === 'error' && (
              <>
                <Button 
                  className="w-full bg-[rgb(255,113,48)] hover:bg-[rgb(235,93,28)] text-white"
                  onClick={() => navigate('/cart')}
                >
                  Return to Cart
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => navigate('/')}
                >
                  Continue Shopping
                </Button>
              </>
            )}
            
            {(status === 'pending' || status === 'checking') && (
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => navigate('/')}
              >
                Continue Shopping
              </Button>
            )}
          </div>

          {status === 'success' && (
            <p className="text-xs text-gray-500 mt-4">
              You will receive a confirmation email shortly with your order details.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CheckoutSuccess;