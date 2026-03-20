// Mock payment service (could integrate Razorpay test mode later)

exports.processPayment = async (worker, amount) => {
  // In real world we'd call Razorpay SDK here with key/secret from env
  console.log(`Simulated payment of ₹${amount} to worker ${worker}`);
  return { success: true, transactionId: `MOCK-${Date.now()}` };
};
