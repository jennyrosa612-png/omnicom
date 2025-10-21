// app/investments/[investmentId]/page.tsx
'use client';

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';

interface InvestmentDetailsPageProps {
  params: {
    investmentId: string;
  }
}

export default function InvestmentDetailsPage({ params }: InvestmentDetailsPageProps) {
  const { data: investment, isLoading } = useQuery({
    queryKey: ['investment', params.investmentId],
    queryFn: async () => {
      const res = await fetch(`/api/investments/${params.investmentId}`);
      if (!res.ok) throw new Error('Failed to fetch investment');
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-yellow-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-black p-8"
    >
      <div className="mx-auto max-w-2xl">
        <div className="overflow-hidden rounded-lg bg-white shadow-xl">
          {/* Receipt Header */}
          <div className="border-b border-gray-200 bg-yellow-500 p-6 text-center">
            <h1 className="text-2xl font-bold text-black">Investment Receipt</h1>
            <p className="mt-2 text-black">Reference #{investment.id.slice(0, 8)}</p>
          </div>

          {/* Receipt Body */}
          <div className="p-6">
            <div className="mb-8 grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-600">Investor</h3>
                <p className="mt-1">
                  <span className="font-medium">{investment.user.firstName} {investment.user.lastName}</span><br />
                  {investment.user.email}
                </p>
              </div>
              <div className="text-right">
                <h3 className="font-semibold text-gray-600">Investment Date</h3>
                <p className="mt-1">{new Date(investment.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            {/* Investment Details */}
            <div className="mb-8 overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Description</th>
                    <th className="px-4 py-2 text-right text-sm font-medium text-gray-500">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-200">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-gray-900">{investment.plan.name}</p>
                        <p className="text-sm text-gray-500">Duration: {investment.plan.durationInDays} days</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-medium text-gray-900">
                      ${investment.amount.toLocaleString()}
                    </td>
                  </tr>
                </tbody>
                <tfoot className="bg-gray-50">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Expected Return</td>
                    <td className="px-4 py-3 text-right font-medium text-green-600">
                      ${(parseFloat(investment.amount) * (parseFloat(investment.plan.totalProfitPercentage) / 100)).toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Status and Timeline */}
            <div className="mb-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-semibold text-gray-600">Status</span>
                <span className={`rounded-full px-3 py-1 text-sm font-medium
                  ${investment.status === 'active' ? 'bg-green-100 text-green-800' :
                    investment.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                    'bg-red-100 text-red-800'}`}>
                  {investment.status.toUpperCase()}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Start Date</span>
                  <span className="text-sm font-medium">{new Date(investment.startDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">End Date</span>
                  <span className="text-sm font-medium">{new Date(investment.endDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">ROI</span>
                  <span className="text-sm font-medium">{investment.plan.roiPercentage}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Receipt Footer */}
          <div className="border-t border-gray-200 bg-gray-50 p-6 text-center text-sm text-gray-500">
            <p>Thank you for investing with us. For any questions, please contact support.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
