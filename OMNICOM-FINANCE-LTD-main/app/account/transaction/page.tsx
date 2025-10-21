"use client"
import { Cards } from '@/components/component/cards'
import React from 'react'
import { useUser } from '@clerk/nextjs'
import { toast } from 'sonner'
import { useQuery } from '@tanstack/react-query'

interface Transaction {
  id: string
  description: string
  amount: number
  status: string
  transactionDate: string
}

const TransactionPage = () => {
  const { user } = useUser()

  const { data: transactions, isLoading, isError } = useQuery<Transaction[]>({
    queryKey: ['transactions'],
    queryFn: async () => {
      const response = await fetch('/api/gettransactions')
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to fetch transactions')
      }
      const data = await response.json()
      return data as Transaction[]
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    onSettled: (data, error) => {
      if (error) {
        toast.error(error.message)
      } else if (data) {
        toast.success('Transactions loaded successfully')
      }
    }
  })

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'text-green-600'
      case 'pending':
        return 'text-yellow-600'
      case 'failed':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  React.useEffect(() => {
    if (isLoading) {
      toast.warning('Loading transactions...')
    }
  }, [isLoading])

  return (
    <div className="flex flex-col align-middle w-[100vw] overflow-x-hidden">
      <div className="mt-8">
        <Cards />
      </div>
      <div className="h-full w-full bg-yellow-200 text-black relative overflow-y-auto rounded-t-[40px]">
        <main>
          <div className="pt-14 pb-6 px-4">
            <div className="w-full grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-4">
              <div className="bg-yellow-400 bg-opacity-10 shadow rounded-lg p-4 sm:p-6 xl:p-8">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Latest Transactions</h3>
                    <span className="text-base font-normal text-gray-500">This is a list of latest transactions</span>
                  </div>
                </div>
                <div className="flex flex-col mt-8">
                  <div className="overflow-x-auto rounded-lg">
                    <div className="align-middle inline-block min-w-full">
                      <div className="shadow overflow-hidden sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th scope="col" className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Transaction
                              </th>
                              <th scope="col" className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Date & Time
                              </th>
                              <th scope="col" className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Amount
                              </th>
                              <th scope="col" className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-yellow-100">
                            {isLoading && (
                              <tr>
                                <td colSpan={4} className="p-4 text-center">Loading transactions...</td>
                              </tr>
                            )}
                            {isError && (
                              <tr>
                                <td colSpan={4} className="p-4 text-center text-red-500">Error loading transactions</td>
                              </tr>
                            )}
                            {transactions && transactions.map((transaction) => (
                              <tr key={transaction.id}>
                                <td className="p-4 whitespace-nowrap text-sm font-normal text-gray-900">
                                  {transaction.description}
                                </td>
                                <td className="p-4 whitespace-nowrap text-sm font-normal text-gray-500">
                                  {new Date(transaction.transactionDate).toLocaleDateString()}
                                </td>
                                <td className="p-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                  ${transaction.amount}
                                </td>
                                <td className={`p-4 whitespace-nowrap text-sm font-semibold ${getStatusColor(transaction.status)}`}>
                                  {transaction.status}
                                </td>
                              </tr>
                            ))}
                            {transactions?.length === 0 && (
                              <tr>
                                <td colSpan={4} className="p-4 text-center">No transactions found</td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default TransactionPage
