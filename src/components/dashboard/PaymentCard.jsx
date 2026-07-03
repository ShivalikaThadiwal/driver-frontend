import {
  MdPayments,
  MdAccountBalanceWallet,
  MdTrendingUp,
} from "react-icons/md";

const PaymentCard = () => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">

      <h2 className="text-xl font-bold mb-6">
        Payment Summary
      </h2>

      <div className="space-y-5">

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">

            <MdPayments
              className="text-green-600"
              size={26}
            />

            <span>Today's Earnings</span>

          </div>

          <span className="font-bold text-green-600">
            ₹3,850
          </span>

        </div>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">

            <MdAccountBalanceWallet
              className="text-blue-600"
              size={26}
            />

            <span>Completed Payments</span>

          </div>

          <span className="font-bold">
            12
          </span>

        </div>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">

            <MdTrendingUp
              className="text-orange-500"
              size={26}
            />

            <span>Pending Payment</span>

          </div>

          <span className="font-bold text-orange-500">
            ₹450
          </span>

        </div>

      </div>

    </div>
  );
};

export default PaymentCard;