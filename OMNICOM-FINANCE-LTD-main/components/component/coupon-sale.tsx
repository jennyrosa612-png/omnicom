
import { SelectValue, SelectTrigger, SelectItem, SelectContent, Select } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function CouponSale() {
  return (
    <div className="flex flex-col ">
      <header className="bg-gray-900 text-white py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Coupon Code Sale</h1>
          <div className="flex items-center gap-4">
            <Select>
              <SelectTrigger className="bg-gray-800 text-white px-4 py-2 rounded">
                <SelectValue placeholder="Select Currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="usd">USD</SelectItem>
                <SelectItem value="eur">EUR</SelectItem>
                <SelectItem value="gbp">GBP</SelectItem>
                <SelectItem value="cad">CAD</SelectItem>
                <SelectItem value="aud">AUD</SelectItem>
                <SelectItem value="aud">NGN</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>
      <main className="flex-1 bg-yellow-100 py-6 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8">Withdrawal Tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white shadow-md rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-4">2500 Withdrawal</h3>
              <p className="text-gray-600 mb-4">200 every Friday</p>
              <Button className="w-full">Withdraw</Button>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-4">3500 Withdrawal</h3>
              <p className="text-gray-600 mb-4">500 every Friday</p>
              <Button className="w-full">Withdraw</Button>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-4">5500 Withdrawal</h3>
              <p className="text-gray-600 mb-4">700 every Friday</p>
              <Button className="w-full">Withdraw</Button>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-4">6500 Withdrawal</h3>
              <p className="text-gray-600 mb-4">1000 every Friday</p>
              <Button className="w-full">Withdraw</Button>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-4">8500 Withdrawal</h3>
              <p className="text-gray-600 mb-4">1500 every Friday</p>
              <Button className="w-full">Withdraw</Button>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-4">10,000 Withdrawal</h3>
              <p className="text-gray-600 mb-4">2000 every Friday</p>
              <Button className="w-full">Withdraw</Button>
            </div>
          </div>
        </div>
      </main>
      <div className="bg-gray-900 text-white py-8 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8">Deposit Funds</h2>
          <form className="bg-white shadow-md rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="block mb-2" htmlFor="amount">
                  Amount
                </Label>
                <Input className="w-full" id="amount" placeholder="Enter amount" type="number" />
              </div>
              <div>
                <Label className="block mb-2" htmlFor="payment-method">
                  Payment Method
                </Label>
                <Select>
                  <SelectTrigger className="w-full bg-gray-200 text-gray-900 px-4 py-2 rounded">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="credit-card">Credit Card</SelectItem>
                    <SelectItem value="debit-card">Debit Card</SelectItem>
                    <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-6">
              <Label className="block mb-2" htmlFor="confirmation">
                Confirm Deposit
              </Label>
              <Input className="w-full" id="confirmation" placeholder="Enter confirmation code" type="text" />
            </div>
            <div className="mt-6">
              <Button className="w-full">Deposit Funds</Button>
            </div>
          </form>
        </div>
      </div>
      <footer className="bg-gray-900 text-white py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <p>© 2023 Coupon Code Sale. All rights reserved.</p>
          <nav>
            <ul className="flex gap-4">
              <li>
                <Link className="hover:underline" href="#">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="#">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="#">
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  )
}
