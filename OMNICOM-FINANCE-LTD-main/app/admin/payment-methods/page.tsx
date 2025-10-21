// // app/admin/payment-methods/page.tsx
// 'use client';

// import { useQuery } from '@tanstack/react-query';
// import { 
//   Table, TableHeader, TableBody, TableColumn, TableRow, TableCell,
//   Button, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter,
//   Chip, User as NextUIUser, Card, CardBody
// } from "@nextui-org/react";
// import { useState } from 'react';

// interface PaymentMethod {
//   id: string;
//   userId: string;
//   type: 'bank' | 'wallet';
//   omnicomName?: string;
//   accountHolderName?: string;
//   bankName?: string;
//   accountNumber?: string;
//   walletProvider?: string;
//   walletAddress?: string;
//   isDefault: boolean;
//   isVerified: boolean;
//   createdAt: Date;
//   user: {
//     email: string;
//     firstName?: string;
//     lastName?: string;
//     profileImageUrl?: string;
//   };
// }

// export default function PaymentMethodsPage() {
//   const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);

//   const { data: paymentMethods, isLoading } = useQuery<PaymentMethod[]>({
//     queryKey: ['payment-methods'],
//     queryFn: async () => {
//       const res = await fetch('/api/admin/payment-methods');
//       if (!res.ok) throw new Error('Failed to fetch payment methods');
//       return res.json();
//     },
//   });

//   const columns = [
//     { name: 'USER', uid: 'user' },
//     { name: 'TYPE', uid: 'type' },
//     { name: 'DETAILS', uid: 'details' },
//     { name: 'STATUS', uid: 'status' },
//     { name: 'ACTIONS', uid: 'actions' },
//   ];

//   const renderCell = (method: PaymentMethod, columnKey: string) => {
//     switch (columnKey) {
//       case 'user':
//         return (
//           <NextUIUser
//             name={`${method.user.firstName || ''} ${method.user.lastName || ''}`}
//             description={method.user.email}
//             avatarProps={{ radius: "full", src: method.user.profileImageUrl }}
//           />
//         );
//       case 'type':
//         return <Chip color={method.type === 'bank' ? 'primary' : 'secondary'}>{method.type}</Chip>;
//       case 'details':
//         return method.type === 'bank' ? (
//           <div className="flex flex-col">
//             <span>{method.bankName}</span>
//             <span className="text-sm text-gray-500">{method.accountNumber}</span>
//           </div>
//         ) : (
//           <div className="flex flex-col">
//             <span>{method.walletProvider}</span>
//             <span className="text-sm text-gray-500 truncate">{method.walletAddress}</span>
//           </div>
//         );
//       case 'status':
//         return (
//           <div className="flex gap-2">
//             {method.isDefault && <Chip size="sm" color="primary">Default</Chip>}
//             <Chip size="sm" color={method.isVerified ? "success" : "warning"}>
//               {method.isVerified ? 'Verified' : 'Unverified'}
//             </Chip>
//           </div>
//         );
//       case 'actions':
//         return (
//           <Button 
//             color="primary"
//             size="sm"
//             onPress={() => setSelectedMethod(method)}
//           >
//             View Details
//           </Button>
//         );
//     }
//   };

//   return (
//     <div className="container mx-auto py-10">
//       <Card className="mb-6">
//         <CardBody>
//           <h1 className="text-2xl font-bold">Payment Methods</h1>
//         </CardBody>
//       </Card>

//       <Table aria-label="Payment methods table">
//         <TableHeader columns={columns}>
//           {(column) => (
//             <TableColumn key={column.uid}>{column.name}</TableColumn>
//           )}
//         </TableHeader>
//         <TableBody items={paymentMethods || []}>
//           {(item) => (
//             <TableRow key={item.id}>
//               {(columnKey) => (
//                 <TableCell>
//                   {renderCell(item, columnKey)}
//                 </TableCell>
//               )}
//             </TableRow>
//           )}
//         </TableBody>
//       </Table>

//       <Modal isOpen={!!selectedMethod} onClose={() => setSelectedMethod(null)} size="2xl">
//         <ModalContent>
//           {(onClose) => (
//             <>
//               <ModalHeader>Payment Method Details</ModalHeader>
//               <ModalBody>
//                 {selectedMethod && (
//                   <div className="grid grid-cols-2 gap-4">
//                     {selectedMethod.type === 'bank' ? (
//                       <>
//                         <div>
//                           <div className="font-semibold">Bank Name</div>
//                           <div>{selectedMethod.bankName}</div>
//                         </div>
//                         <div>
//                           <div className="font-semibold">Account Number</div>
//                           <div>{selectedMethod.accountNumber}</div>
//                         </div>
//                         <div>
//                           <div className="font-semibold">Account Holder</div>
//                           <div>{selectedMethod.accountHolderName}</div>
//                         </div>
//                         <div>
//                           <div className="font-semibold">Omnicom Name</div>
//                           <div>{selectedMethod.omnicomName}</div>
//                         </div>
//                       </>
//                     ) : (
//                       <>
//                         <div className="col-span-2">
//                           <div className="font-semibold">Wallet Provider</div>
//                           <div>{selectedMethod.walletProvider}</div>
//                         </div>
//                         <div className="col-span-2">
//                           <div className="font-semibold">Wallet Address</div>
//                           <div className="break-all">{selectedMethod.walletAddress}</div>
//                         </div>
//                       </>
//                     )}
//                   </div>
//                 )}
//               </ModalBody>
//               <ModalFooter>
//                 <Button color="danger" variant="light" onPress={onClose}>
//                   Close
//                 </Button>
//               </ModalFooter>
//             </>
//           )}
//         </ModalContent>
//       </Modal>
//     </div>
//   );
// }


'use client';

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PaymentMethod {
  id: string;
  userId: string;
  type: 'bank' | 'wallet';
  omnicomName?: string;
  accountHolderName?: string;
  bankName?: string;
  accountNumber?: string;
  walletProvider?: string;
  walletAddress?: string;
  isDefault: boolean;
  isVerified: boolean;
  createdAt: Date;
  user: {
    email: string;
    firstName?: string;
    lastName?: string;
    profileImageUrl?: string;
  };
}

export default function PaymentMethodsPage() {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);

  const { data: paymentMethods, isLoading } = useQuery<PaymentMethod[]>({
    queryKey: ['payment-methods'],
    queryFn: async () => {
      const res = await fetch('/api/admin/payment-methods');
      if (!res.ok) throw new Error('Failed to fetch payment methods');
      return res.json();
    },
  });

  const columns = [
    { name: 'USER', uid: 'user' },
    { name: 'TYPE', uid: 'type' },
    { name: 'DETAILS', uid: 'details' },
    { name: 'STATUS', uid: 'status' },
    { name: 'ACTIONS', uid: 'actions' },
  ];

  const renderCell = (method: PaymentMethod, columnKey: string) => {
    switch (columnKey) {
      case 'user':
        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-yellow-500">
              <img src={method.user.profileImageUrl} alt="" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="font-medium text-white">{`${method.user.firstName || ''} ${method.user.lastName || ''}`}</p>
              <p className="text-sm text-yellow-500">{method.user.email}</p>
            </div>
          </div>
        );
      case 'type':
        return (
          <span
            className={`px-2 py-1 rounded-full text-xs ${
              method.type === 'bank' ? 'bg-blue-500 text-white' : 'bg-purple-500 text-white'
            }`}
          >
            {method.type}
          </span>
        );
      case 'details':
        return method.type === 'bank' ? (
          <div className="flex flex-col">
            <span className="text-white">{method.bankName}</span>
            <span className="text-sm text-yellow-500">{method.accountNumber}</span>
          </div>
        ) : (
          <div className="flex flex-col">
            <span className="text-white">{method.walletProvider}</span>
            <span className="text-sm text-yellow-500 truncate">{method.walletAddress}</span>
          </div>
        );
      case 'status':
        return (
          <div className="flex gap-2">
            {method.isDefault && (
              <span className="px-2 py-1 rounded-full text-xs bg-yellow-500 text-black">Default</span>
            )}
            <span
              className={`px-2 py-1 rounded-full text-xs ${
                method.isVerified ? 'bg-green-500 text-white' : 'bg-yellow-500 text-black'
              }`}
            >
              {method.isVerified ? 'Verified' : 'Unverified'}
            </span>
          </div>
        );
      case 'actions':
        return (
          <button
            onClick={() => setSelectedMethod(method)}
            className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600 transition-colors"
          >
            View Details
          </button>
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 bg-black min-h-screen"
    >
      <motion.div
        className="overflow-x-auto rounded-lg border border-yellow-500"
        initial={{ y: 20 }}
        animate={{ y: 0 }}
      >
        <table className="w-full">
          <thead className="bg-yellow-500">
            <tr>
              {columns.map((column) => (
                <th key={column.uid} className="px-4 py-3 text-left text-black font-medium">
                  {column.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paymentMethods?.map((method, index) => (
              <motion.tr
                key={method.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-yellow-500/20"
              >
                {columns.map((column) => (
                  <td key={column.uid} className="px-4 py-3">
                    {renderCell(method, column.uid)}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      <AnimatePresence>
        {selectedMethod && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-black p-6 rounded-lg border border-yellow-500 max-w-md w-full mx-4"
            >
              <h2 className="text-xl font-bold text-yellow-500 mb-4">Payment Method Details</h2>
              <div className="grid grid-cols-2 gap-4 text-white">
                {selectedMethod.type === 'bank' ? (
                  <>
                    <div>
                      <div className="font-semibold text-yellow-500">Bank Name</div>
                      <div>{selectedMethod.bankName}</div>
                    </div>
                    <div>
                      <div className="font-semibold text-yellow-500">Account Number</div>
                      <div>{selectedMethod.accountNumber}</div>
                    </div>
                    <div>
                      <div className="font-semibold text-yellow-500">Account Holder</div>
                      <div>{selectedMethod.accountHolderName}</div>
                    </div>
                    <div>
                      <div className="font-semibold text-yellow-500">Omnicom Name</div>
                      <div>{selectedMethod.omnicomName}</div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col-span-2">
                      <div className="font-semibold text-yellow-500">Wallet Provider</div>
                      <div>{selectedMethod.walletProvider}</div>
                    </div>
                    <div className="col-span-2">
                      <div className="font-semibold text-yellow-500">Wallet Address</div>
                      <div className="break-all">{selectedMethod.walletAddress}</div>
                    </div>
                  </>
                )}
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  onClick={() => setSelectedMethod(null)}
                  className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}