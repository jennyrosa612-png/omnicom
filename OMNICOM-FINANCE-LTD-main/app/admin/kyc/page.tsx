// // "use client";

import KYCAdminPage from "./KYCTable";

// // import { useState } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// // import { toast } from "sonner";
// // import { format, isValid } from 'date-fns';

// // interface KYCRecord {
// //   id: string;
// //   userId: string;
// //   firstName: string;
// //   lastName: string;
// //   dateOfBirth: string;
// //   email: string;
// //   phoneNumber: string;
// //   streetAddress: string;
// //   city: string;
// //   state: string;
// //   postalCode: string;
// //   country: string;
// //   idType: 'passport' | 'national_id' | 'drivers_license';
// //   idNumber: string;
// //   idDocumentUrl: string;
// //   proofOfAddressUrl: string;
// //   selfieUrl: string;
// //   status: 'pending' | 'approved' | 'rejected';
// //   notes?: string;
// //   createdAt: Date;
// //   user: {
// //     email: string;
// //     profileImageUrl?: string;
// //   } | null;
// // }

// // interface KYCDetailsModalProps {
// //   kyc: KYCRecord;
// //   onClose: () => void;
// // }

// // const DetailItem = ({ label, value }: { label: string; value: string }) => (
// //   <div>
// //     <span className="text-yellow-500">{label}:</span>
// //     <p className="mt-1">{value}</p>
// //   </div>
// // );

// // const KYCDetailsModal = ({ kyc, onClose }: KYCDetailsModalProps) => {
// //   const formattedDate = kyc.dateOfBirth && isValid(new Date(kyc.dateOfBirth))
// //     ? format(new Date(kyc.dateOfBirth), 'MM/dd/yyyy')
// //     : 'N/A';

// //   return (
// //     <AnimatePresence>
// //       <motion.div
// //         initial={{ opacity: 0 }}
// //         animate={{ opacity: 1 }}
// //         exit={{ opacity: 0 }}
// //         className="fixed inset-0 bg-black/50 flex items-center justify-center"
// //       >
// //         <motion.div
// //           initial={{ scale: 0.9 }}
// //           animate={{ scale: 1 }}
// //           exit={{ scale: 0.9 }}
// //           className="bg-black p-6 rounded-lg border border-yellow-500 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
// //         >
// //           <h2 className="text-xl font-bold text-yellow-500 mb-4">KYC Details</h2>
// //           <div className="grid grid-cols-2 gap-6">
// //             <div className="space-y-4">
// //               <h3 className="font-semibold text-yellow-500">Personal Information</h3>
// //               <div className="grid grid-cols-2 gap-4 text-white">
// //                 <DetailItem label="Full Name" value={`${kyc.firstName || ''} ${kyc.lastName || ''}`} />
// //                 <DetailItem label="Date of Birth" value={formattedDate} />
// //                 <DetailItem label="Email" value={kyc.email || 'N/A'} />
// //                 <DetailItem label="Phone" value={kyc.phoneNumber || 'N/A'} />
// //               </div>
// //             </div>

// //             <div className="space-y-4">
// //               <h3 className="font-semibold text-yellow-500">Address Information</h3>
// //               <div className="grid grid-cols-2 gap-4 text-white">
// //                 <DetailItem label="Street" value={kyc.streetAddress || 'N/A'} />
// //                 <DetailItem label="City" value={kyc.city || 'N/A'} />
// //                 <DetailItem label="State" value={kyc.state || 'N/A'} />
// //                 <DetailItem label="Postal Code" value={kyc.postalCode || 'N/A'} />
// //                 <DetailItem label="Country" value={kyc.country || 'N/A'} />
// //               </div>
// //             </div>

// //             <div className="space-y-4">
// //               <h3 className="font-semibold text-yellow-500">Identity Information</h3>
// //               <div className="grid grid-cols-2 gap-4 text-white">
// //                 <DetailItem label="ID Type" value={kyc.idType || 'N/A'} />
// //                 <DetailItem label="ID Number" value={kyc.idNumber || 'N/A'} />
// //               </div>
// //             </div>

// //             <div className="space-y-4">
// //               <h3 className="font-semibold text-yellow-500">Documents</h3>
// //               <div className="grid grid-cols-1 gap-4">
// //                 {kyc.idDocumentUrl && (
// //                   <div>
// //                     <p className="text-yellow-500 mb-2">ID Document</p>
// //                     <img src={kyc.idDocumentUrl} alt="ID" className="max-w-full h-auto rounded" />
// //                   </div>
// //                 )}
// //                 {kyc.proofOfAddressUrl && (
// //                   <div>
// //                     <p className="text-yellow-500 mb-2">Proof of Address</p>
// //                     <img src={kyc.proofOfAddressUrl} alt="Address Proof" className="max-w-full h-auto rounded" />
// //                   </div>
// //                 )}
// //                 {kyc.selfieUrl && (
// //                   <div>
// //                     <p className="text-yellow-500 mb-2">Selfie</p>
// //                     <img src={kyc.selfieUrl} alt="Selfie" className="max-w-full h-auto rounded" />
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           </div>
// //           <div className="flex justify-end mt-6">
// //             <button
// //               onClick={onClose}
// //               className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600"
// //             >
// //               Close
// //             </button>
// //           </div>
// //         </motion.div>
// //       </motion.div>
// //     </AnimatePresence>
// //   );
// // };

// // export default function KYCAdminPage() {
// //   const [selectedKYC, setSelectedKYC] = useState<KYCRecord | null>(null);
// //   const [processingId, setProcessingId] = useState<string | null>(null);
// //   const queryClient = useQueryClient();

// //   const { data: kycRecords, isLoading, isError } = useQuery<KYCRecord[]>({
// //     queryKey: ['kyc-admin'],
// //     queryFn: async () => {
// //       const res = await fetch('/api/admin/kyc');
// //       if (!res.ok) throw new Error('Failed to fetch KYC records');
// //       const data = await res.json();
// //       return data || [];
// //     },
// //   });

// //   const confirmKYC = useMutation({
// //     mutationFn: async (kycId: string) => {
// //       setProcessingId(kycId);
// //       const res = await fetch(`/api/admin/kyc/${kycId}/confirm`, {
// //         method: 'POST',
// //       });
// //       if (!res.ok) throw new Error('Failed to confirm KYC');
// //       return res.json();
// //     },
// //     onSuccess: () => {
// //       setProcessingId(null);
// //       queryClient.invalidateQueries({ queryKey: ['kyc-admin'] });
// //       toast.success('KYC approved successfully');
// //     },
// //     onError: () => {
// //       setProcessingId(null);
// //       toast.error('Failed to approve KYC');
// //     },
// //   });

// //   const rejectKYC = useMutation({
// //     mutationFn: async ({ kycId, reason }: { kycId: string; reason: string }) => {
// //       setProcessingId(kycId);
// //       const res = await fetch(`/api/admin/kyc/${kycId}/reject`, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify({ reason }),
// //       });
// //       if (!res.ok) throw new Error('Failed to reject KYC');
// //       return res.json();
// //     },
// //     onSuccess: () => {
// //       setProcessingId(null);
// //       queryClient.invalidateQueries({ queryKey: ['kyc-admin'] });
// //       toast.success('KYC rejected successfully');
// //     },
// //     onError: () => {
// //       setProcessingId(null);
// //       toast.error('Failed to reject KYC');
// //     },
// //   });

// //   if (isLoading) {
// //     return (
// //       <div className="p-8 bg-black min-h-screen">
// //         <div className="flex items-center justify-center">
// //           <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-yellow-500"></div>
// //           <p className="ml-2 text-white">Loading KYC records...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (isError) {
// //     return (
// //       <div className="p-8 bg-black min-h-screen">
// //         <p className="text-center text-red-500">Error fetching KYC records.</p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <motion.div className="p-8 bg-black min-h-screen">
// //       <div className="overflow-x-auto rounded-lg border border-yellow-500">
// //         <table className="w-full">
// //           <thead className="bg-yellow-500">
// //             <tr>
// //               <th className="px-4 py-3 text-left">User</th>
// //               <th className="px-4 py-3 text-left">Status</th>
// //               <th className="px-4 py-3 text-left">Submission Date</th>
// //               <th className="px-4 py-3 text-left">Actions</th>
// //             </tr>
// //           </thead>
// //           {kycRecords && kycRecords.length > 0 ? (
// //     kycRecords.map((record, index) => (
// //           <tbody>
// //               <tr key={record.id || index} className="border-b border-yellow-500/20">
// //                 <td className="px-4 py-3">
// //                   <div className="flex items-center gap-2">
// //                     {record.user?.profileImageUrl && (
// //                       <img
// //                         src={record.user.profileImageUrl}
// //                         alt="Profile"
// //                         className="w-8 h-8 rounded-full object-cover"
// //                       />
// //                     )}
// //                     <span className="text-white">
// //                       {record.firstName && record.lastName ? `${record.firstName} ${record.lastName}` : 'Unknown User'}
// //                     </span>
// //                   </div>
// //                 </td>
// //                 <td className="px-4 py-3">
// //                   <span
// //                     className={`text-${
// //                       record.status === 'pending'
// //                         ? 'yellow'
// //                         : record.status === 'approved'
// //                         ? 'green'
// //                         : 'red'
// //                     }-500 uppercase`}
// //                   >
// //                     {record.status}
// //                   </span>
// //                 </td>
// //                 <td className="px-4 py-3 text-white">
// //                   {record.createdAt && isValid(new Date(record.createdAt))
// //                     ? format(new Date(record.createdAt), 'MM/dd/yyyy')
// //                     : 'N/A'}
// //                 </td>
// //                 <td className="px-4 py-3">
// //                   <div className="flex gap-2">
// //                     {record.status === 'pending' && (
// //                       <>
// //                         <button
// //                           onClick={() => confirmKYC.mutate(record.id)}
// //                           disabled={processingId === record.id}
// //                           className="px-4 py-2 bg-green-500 text-black rounded hover:bg-green-600 disabled:opacity-50"
// //                         >
// //                           {processingId === record.id ? 'Processing...' : 'Approve'}
// //                         </button>
// //                         <button
// //                           onClick={() => {
// //                             const reason = window.prompt('Enter rejection reason:');
// //                             if (reason) {
// //                               rejectKYC.mutate({ kycId: record.id, reason });
// //                             }
// //                           }}
// //                           disabled={processingId === record.id}
// //                           className="px-4 py-2 bg-red-500 text-black rounded hover:bg-red-600 disabled:opacity-50"
// //                         >
// //                           {processingId === record.id ? 'Processing...' : 'Reject'}
// //                         </button>
// //                       </>
// //                     )}
// //                     <button
// //                       onClick={() => setSelectedKYC(record)}
// //                       className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600"
// //                     >
// //                       Details
// //                     </button>
// //                   </div>
// //                 </td>
// //               </tr>
// //           </tbody>
// //                ))
// //           ) : (
// //             <tbody>
// //               <tr>
// //                 <td colSpan={4} className="px-4 py-3 text-center text-white">
// //                   No KYC records found
// //                 </td>
// //               </tr>
// //             </tbody>
// //           )}
// //         </table>
// //       </div>
// //       {selectedKYC && (
// //         <KYCDetailsModal kyc={selectedKYC} onClose={() => setSelectedKYC(null)} />
// //       )}
// //     </motion.div>
// //   );
// // }

// 'use client';

// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { toast } from 'sonner';
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { format, isValid } from 'date-fns';

// interface KYCRecord {
//   id: string;
//   userId: string;
//   firstName: string;
//   lastName: string;
//   dateOfBirth: string;
//   email: string;
//   phoneNumber: string;
//   streetAddress: string;
//   city: string;
//   state: string;
//   postalCode: string;
//   country: string;
//   idType: 'passport' | 'national_id' | 'drivers_license';
//   idNumber: string;
//   idDocumentUrl: string;
//   proofOfAddressUrl: string;
//   selfieUrl: string;
//   status: 'pending' | 'approved' | 'rejected';
//   notes?: string;
//   createdAt: Date;
//   user: {
//     email: string;
//     profileImageUrl?: string;
//   } | null;
// }

// interface KYCDetailsModalProps {
//   kyc: KYCRecord;
//   onClose: () => void;
// }

// const DetailItem = ({ label, value }: { label: string; value: string }) => (
//   <div>
//     <span className="text-yellow-500">{label}:</span>
//     <p className="mt-1">{value}</p>
//   </div>
// );

// const KYCDetailsModal = ({ kyc, onClose }: KYCDetailsModalProps) => {
//   const formattedDate = kyc.dateOfBirth && isValid(new Date(kyc.dateOfBirth))
//     ? format(new Date(kyc.dateOfBirth), 'MM/dd/yyyy')
//     : 'N/A';

//   return (
//     <AnimatePresence>
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="fixed inset-0 bg-black/50 flex items-center justify-center"
//       >
//         <motion.div
//           initial={{ scale: 0.9 }}
//           animate={{ scale: 1 }}
//           exit={{ scale: 0.9 }}
//           className="bg-black p-6 rounded-lg border border-yellow-500 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
//         >
//           <h2 className="text-xl font-bold text-yellow-500 mb-4">KYC Details</h2>
//           <div className="grid grid-cols-2 gap-6">
//             <div className="space-y-4">
//               <h3 className="font-semibold text-yellow-500">Personal Information</h3>
//               <div className="grid grid-cols-2 gap-4 text-white">
//                 <DetailItem label="Full Name" value={`${kyc.firstName || ''} ${kyc.lastName || ''}`} />
//                 <DetailItem label="Date of Birth" value={formattedDate} />
//                 <DetailItem label="Email" value={kyc.email || 'N/A'} />
//                 <DetailItem label="Phone" value={kyc.phoneNumber || 'N/A'} />
//               </div>
//             </div>

//             <div className="space-y-4">
//               <h3 className="font-semibold text-yellow-500">Address Information</h3>
//               <div className="grid grid-cols-2 gap-4 text-white">
//                 <DetailItem label="Street" value={kyc.streetAddress || 'N/A'} />
//                 <DetailItem label="City" value={kyc.city || 'N/A'} />
//                 <DetailItem label="State" value={kyc.state || 'N/A'} />
//                 <DetailItem label="Postal Code" value={kyc.postalCode || 'N/A'} />
//                 <DetailItem label="Country" value={kyc.country || 'N/A'} />
//               </div>
//             </div>

//             <div className="space-y-4">
//               <h3 className="font-semibold text-yellow-500">Identity Information</h3>
//               <div className="grid grid-cols-2 gap-4 text-white">
//                 <DetailItem label="ID Type" value={kyc.idType || 'N/A'} />
//                 <DetailItem label="ID Number" value={kyc.idNumber || 'N/A'} />
//               </div>
//             </div>

//             <div className="space-y-4">
//               <h3 className="font-semibold text-yellow-500">Documents</h3>
//               <div className="grid grid-cols-1 gap-4">
//                 {kyc.idDocumentUrl && (
//                   <div>
//                     <p className="text-yellow-500 mb-2">ID Document</p>
//                     <img src={kyc.idDocumentUrl} alt="ID" className="max-w-full h-auto rounded" />
//                   </div>
//                 )}
//                 {kyc.proofOfAddressUrl && (
//                   <div>
//                     <p className="text-yellow-500 mb-2">Proof of Address</p>
//                     <img src={kyc.proofOfAddressUrl} alt="Address Proof" className="max-w-full h-auto rounded" />
//                   </div>
//                 )}
//                 {kyc.selfieUrl && (
//                   <div>
//                     <p className="text-yellow-500 mb-2">Selfie</p>
//                     <img src={kyc.selfieUrl} alt="Selfie" className="max-w-full h-auto rounded" />
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//           <div className="flex justify-end mt-6">
//             <button
//               onClick={onClose}
//               className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600"
//             >
//               Close
//             </button>
//           </div>
//         </motion.div>
//       </motion.div>
//     </AnimatePresence>
//   );
// };

// export default function KYCAdminPage() {
//   const [selectedKYC, setSelectedKYC] = useState<KYCRecord | null>(null);
//   const queryClient = useQueryClient();
//   const [processingId, setProcessingId] = useState<string | null>(null);

//   const { data: kycRecords, isLoading, isError } = useQuery<KYCRecord[]>({
//     queryKey: ['kycRecords'],
//     queryFn: async () => {
//       const res = await fetch('/api/admin/kyc');
//       if (!res.ok) throw new Error('Failed to fetch KYC records');
//       return res.json();
//     },
//   });

//   const confirmKYCMutation = useMutation({
//     mutationFn: async (kycId: string) => {
//       setProcessingId(kycId);
//       const res = await fetch(`/api/admin/kyc/${kycId}/confirm`, {
//         method: 'POST',
//       });
//       if (!res.ok) throw new Error('Failed to confirm KYC');
//       return res.json();
//     },
//     onSuccess: () => {
//       setProcessingId(null);
//       queryClient.invalidateQueries({ queryKey: ['kycRecords'] });
//       toast.success('KYC approved successfully');
//     },
//     onError: () => {
//       setProcessingId(null);
//       toast.error('Failed to approve KYC');
//     },
//   });

//   const rejectKYCMutation = useMutation({
//     mutationFn: async ({ kycId, reason }: { kycId: string; reason: string }) => {
//       setProcessingId(kycId);
//       const res = await fetch(`/api/admin/kyc/${kycId}/reject`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ reason }),
//       });
//       if (!res.ok) throw new Error('Failed to reject KYC');
//       return res.json();
//     },
//     onSuccess: () => {
//       setProcessingId(null);
//       queryClient.invalidateQueries({ queryKey: ['kycRecords'] });
//       toast.success('KYC rejected successfully');
//     },
//     onError: () => {
//       setProcessingId(null);
//       toast.error('Failed to reject KYC');
//     },
//   });

//   if (isLoading) {
//     return (
//       <div className="p-8 bg-black min-h-screen">
//         <div className="flex items-center justify-center">
//           <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-yellow-500"></div>
//           <p className="ml-2 text-white">Loading KYC records...</p>
//         </div>
//       </div>
//     );
//   }

//   if (isError) {
//     return (
//       <div className="p-8 bg-black min-h-screen">
//         <p className="text-center text-red-500">Failed to fetch KYC records.</p>
//       </div>
//     );
//   }

//   return (
//     <motion.div className="p-8 bg-black min-h-screen">
//       <div className="overflow-x-auto rounded-lg border border-yellow-500">
//         <table className="w-full">
//           <thead className="bg-yellow-500">
//             <tr>
//               <th className="px-4 py-3 text-left">User</th>
//               <th className="px-4 py-3 text-left">Status</th>
//               <th className="px-4 py-3 text-left">Submission Date</th>
//               <th className="px-4 py-3 text-left">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {kycRecords.map((kyc) => (
//               <motion.tr
//                 key={kyc.id}
//                 className="border-b border-yellow-500/20"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.1 }}
//               >
//                 <td className="px-4 py-3">
//                   <div className="flex items-center gap-2">
//                     {kyc.user?.profileImageUrl && (
//                       <img
//                         src={kyc.user.profileImageUrl}
//                         alt="Profile"
//                         className="w-8 h-8 rounded-full object-cover"
//                       />
//                     )}
//                     <span className="text-white">
//                       {kyc.firstName && kyc.lastName
//                         ? `${kyc.firstName} ${kyc.lastName}`
//                         : 'Unknown User'}
//                     </span>
//                   </div>
//                 </td>
//                 <td className="px-4 py-3">
//                   <span className={`text-${kyc.status === 'pending' ? 'yellow' : kyc.status === 'approved' ? 'green' : 'red'}-500 uppercase`}>
//                     {kyc.status}
//                   </span>
//                 </td>
//                 <td className="px-4 py-3 text-white">
//                   {kyc.createdAt && isValid(new Date(kyc.createdAt))
//                     ? format(new Date(kyc.createdAt), 'MM/dd/yyyy')
//                     : 'N/A'}
//                 </td>
//                 <td className="px-4 py-3">
//                   <div className="flex gap-2">
//                     {kyc.status === 'pending' && (
//                       <>
//                         <button
//                           onClick={() => confirmKYCMutation.mutate(kyc.id)}
//                           disabled={processingId === kyc.id}
//                           className="px-4 py-2 bg-green-500 text-black rounded hover:bg-green-600 disabled:opacity-50"
//                         >
//                           {processingId === kyc.id ? 'Processing...' : 'Approve'}
//                         </button>
//                         <button
//                           onClick={() => {
//                             const reason = window.prompt('Enter rejection reason:');
//                             if (reason) {
//                               rejectKYCMutation.mutate({ kycId: kyc.id, reason });
//                             }
//                           }}
//                           disabled={processingId === kyc.id}
//                           className="px-4 py-2 bg-red-500 text-black rounded hover:bg-red-600 disabled:opacity-50"
//                         >
//                           {processingId === kyc.id ? 'Processing...' : 'Reject'}
//                         </button>
//                       </>
//                     )}
//                     <button
//                       onClick={() => setSelectedKYC(kyc)}
//                       className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600"
//                     >
//                       Details
//                     </button>
//                   </div>
//                 </td>
//               </motion.tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       <AnimatePresence>
//         {selectedKYC && (
//           <KYCDetailsModal kyc={selectedKYC} onClose={() => setSelectedKYC(null)} />
//         )}
//       </AnimatePresence>
//     </motion.div>
//   );
// }

export default function KYCPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">KYC Management</h1>
      <KYCAdminPage />
    </div>
  );
}
