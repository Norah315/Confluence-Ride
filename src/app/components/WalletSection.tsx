import { Plus, ArrowUpRight, ArrowDownLeft, CreditCard, Smartphone, Banknote, Gift, TrendingUp } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const transactions = [
  { id: "1", type: "debit", desc: "Ride to Nataco Junction", amount: 350, date: "Apr 28, 2:30 PM" },
  { id: "2", type: "credit", desc: "Wallet Top-up", amount: 5000, date: "Apr 27, 9:15 AM" },
  { id: "3", type: "debit", desc: "Ride to Lokongoma", amount: 500, date: "Apr 27, 5:45 PM" },
  { id: "4", type: "credit", desc: "Referral Bonus", amount: 200, date: "Apr 26, 3:20 PM" },
  { id: "5", type: "debit", desc: "Ride to Crusher Junction", amount: 250, date: "Apr 26, 9:15 AM" },
];

export function WalletSection() {
  return (
    <div className="size-full bg-gray-50 flex flex-col overflow-auto">
      {/* Balance Card */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-green-700 p-6 text-white">
        <p className="text-sm text-blue-100 mb-2">Total Balance</p>
        <h2 className="text-5xl font-bold mb-6">₦8,450</h2>

        <div className="grid grid-cols-2 gap-3">
          <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold">
            <Plus className="w-5 h-5 mr-2" />
            Add Money
          </Button>
          <Button variant="outline" className="border-white text-white hover:bg-white/10">
            <ArrowUpRight className="w-5 h-5 mr-2" />
            Send Money
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4 bg-white border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Payment Methods</h3>
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-3 text-center cursor-pointer hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Banknote className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold">Cash</p>
          </Card>
          <Card className="p-3 text-center cursor-pointer hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-2">
              <CreditCard className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold">Card</p>
          </Card>
          <Card className="p-3 text-center cursor-pointer hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Smartphone className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold">USSD</p>
          </Card>
        </div>
      </div>

      {/* Promo Card */}
      <div className="p-4">
        <Card className="bg-gradient-to-r from-orange-500 to-pink-500 text-white p-4 border-0">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Gift className="w-5 h-5" />
                <Badge className="bg-white/20 text-white border-0 text-xs">Promo</Badge>
              </div>
              <h4 className="font-bold mb-1">Refer & Earn ₦500</h4>
              <p className="text-xs text-orange-50">Share your code with friends</p>
            </div>
            <Button size="sm" variant="secondary" className="bg-white text-orange-600 hover:bg-orange-50">
              Share
            </Button>
          </div>
        </Card>
      </div>

      {/* Savings Card */}
      <div className="px-4 pb-4">
        <Card className="bg-gradient-to-br from-green-50 to-blue-50 p-4 border-green-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <p className="font-semibold text-gray-900">Monthly Savings</p>
              </div>
              <p className="text-2xl font-bold text-green-600 mb-1">₦3,250</p>
              <p className="text-xs text-gray-600">You saved this month on rides</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Transactions */}
      <div className="flex-1 bg-white">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700">Recent Transactions</h3>
        </div>
        <div className="p-4 space-y-3">
          {transactions.map((txn) => (
            <div key={txn.id} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  txn.type === "credit" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                }`}>
                  {txn.type === "credit" ? (
                    <ArrowDownLeft className="w-5 h-5" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-900">{txn.desc}</p>
                  <p className="text-xs text-gray-500">{txn.date}</p>
                </div>
              </div>
              <p className={`font-bold ${
                txn.type === "credit" ? "text-green-600" : "text-red-600"
              }`}>
                {txn.type === "credit" ? "+" : "-"}₦{txn.amount}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
