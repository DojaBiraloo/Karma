import React from 'react'
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

const PaypalButton = ({amount, onSuccess, onError}) => {
  const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;
  const numericAmount = Number(amount);

  if(!clientId){
    return (
      <div className="p-3 rounded border border-red-200 bg-red-50 text-red-700">
        PayPal is not configured. Set <strong>VITE_PAYPAL_CLIENT_ID</strong> in your Vite environment and restart the dev server.
      </div>
    );
  }

  if(!Number.isFinite(numericAmount) || numericAmount <= 0){
    return (
      <div className="p-3 rounded border border-yellow-200 bg-yellow-50 text-yellow-800">
        PayPal can’t start because the order total is invalid (<strong>{String(amount)}</strong>).
      </div>
    );
  }

  return (
    <PayPalScriptProvider options={{ clientId, currency: "USD", intent: "capture" }}>
        <PayPalButtons style={{layout:"vertical"}}
        createOrder={(data, actions) =>{
            return actions.order.create({
                purchase_units: [{amount: {value: numericAmount.toFixed(2)}}]
            })

        }}
        onApprove={(data, actions) =>{
            return actions.order.capture().then(onSuccess)
        }}
        onError={(err) => {
          console.error("PayPal error:", err);
          onError?.(err);
        }} />
    </PayPalScriptProvider>
  )
}

export default PaypalButton
