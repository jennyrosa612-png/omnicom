'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { format, isValid } from 'date-fns';

// Types
interface KYCRecord {
    kyc: {
      id: string;
      userId: string;
      firstName: string;
      lastName: string;
      dateOfBirth: string;
      email: string;
      phoneNumber: string;
      streetAddress: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
      idType: 'passport' | 'national_id' | 'drivers_license';
      idNumber: string;
      idDocumentUrl: string;
      proofOfAddressUrl: string;
      selfieUrl: string;
      status: 'pending' | 'approved' | 'rejected';
      notes?: string;
      createdAt: string;
    };
    users: {
      id: string;
      email: string;
      profileImageUrl: string | null;
      firstName: string;
      lastName: string;
      username: string;
      role: string;
    };
  }


interface KYCDetailsModalProps {
  kyc: KYCRecord;
  onClose: () => void;
}

// Detail Item Component
const DetailItem = ({ label, value }: { label: string; value: string }) => (
  <div>
    <span className="text-yellow-500">{label}:</span>
    <p className="mt-1">{value}</p>
  </div>
);

// Modal Component
const KYCDetailsModal = ({ kyc, onClose }: KYCDetailsModalProps) => {
    const formattedDate = kyc.kyc.dateOfBirth && isValid(new Date(kyc.kyc.dateOfBirth)) 
      ? format(new Date(kyc.kyc.dateOfBirth), 'MM/dd/yyyy') 
      : 'N/A';
  
    return (
      <AnimatePresence>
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
            className="bg-black p-6 rounded-lg border border-yellow-500 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-xl font-bold text-yellow-500 mb-4">KYC Details</h2>
            <div className="grid grid-cols-2 gap-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-yellow-500">Personal Information</h3>
                <div className="grid grid-cols-2 gap-4 text-white">
                  <DetailItem 
                    label="Full Name" 
                    value={`${kyc.kyc.firstName || ''} ${kyc.kyc.lastName || ''}`} 
                  />
                  <DetailItem label="Date of Birth" value={formattedDate} />
                  <DetailItem label="Email" value={kyc.kyc.email || 'N/A'} />
                  <DetailItem label="Phone" value={kyc.kyc.phoneNumber || 'N/A'} />
                </div>
              </div>
  
              {/* Address Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-yellow-500">Address Information</h3>
                <div className="grid grid-cols-2 gap-4 text-white">
                  <DetailItem label="Street" value={kyc.kyc.streetAddress || 'N/A'} />
                  <DetailItem label="City" value={kyc.kyc.city || 'N/A'} />
                  <DetailItem label="State" value={kyc.kyc.state || 'N/A'} />
                  <DetailItem label="Postal Code" value={kyc.kyc.postalCode || 'N/A'} />
                  <DetailItem label="Country" value={kyc.kyc.country || 'N/A'} />
                </div>
              </div>
  
              {/* Identity Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-yellow-500">Identity Information</h3>
                <div className="grid grid-cols-2 gap-4 text-white">
                  <DetailItem label="ID Type" value={kyc.kyc.idType || 'N/A'} />
                  <DetailItem label="ID Number" value={kyc.kyc.idNumber || 'N/A'} />
                </div>
              </div>
  
              {/* Documents */}
              <div className="space-y-4">
                <h3 className="font-semibold text-yellow-500">Documents</h3>
                <div className="grid grid-cols-1 gap-4">
                  {kyc.kyc.idDocumentUrl && (
                    <div>
                      <p className="text-yellow-500 mb-2">ID Document</p>
                      <img src={kyc.kyc.idDocumentUrl} alt="ID" className="max-w-full h-auto rounded" />
                    </div>
                  )}
                  {kyc.kyc.proofOfAddressUrl && (
                    <div>
                      <p className="text-yellow-500 mb-2">Proof of Address</p>
                      <img src={kyc.kyc.proofOfAddressUrl} alt="Address Proof" className="max-w-full h-auto rounded" />
                    </div>
                  )}
                  {kyc.kyc.selfieUrl && (
                    <div>
                      <p className="text-yellow-500 mb-2">Selfie</p>
                      <img src={kyc.kyc.selfieUrl} alt="Selfie" className="max-w-full h-auto rounded" />
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  };  

// Main Component
export default function KYCAdminPage() {
  const [selectedKYC, setSelectedKYC] = useState<KYCRecord | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const { data: kycRecords, isError, isLoading } = useQuery<KYCRecord[]>({
    queryKey: ['kycRecords'],
    queryFn: async () => {
      const res = await fetch('/api/admin/kyc');
      if (!res.ok) {
        throw new Error('Failed to fetch KYC records');
      }
      const data = await res.json();
      console.log('KYC Records:', data);
      return Array.isArray(data) ? data : [];  // Ensure we return an array
    },
  });

  // Provide a default empty array if kycRecords is undefined
  const records = kycRecords || [];
  

  const confirmKYCMutation = useMutation({
    mutationFn: async (kycId: string) => {
      console.log('Starting KYC confirmation for ID:', kycId);
      setProcessingId(kycId);
      try {
        console.log('Sending POST request to:', `/api/admin/kyc/${kycId}/confirm`);
        const res = await fetch(`/api/admin/kyc/${kycId}/confirm`, {
          method: 'POST',
        });
        console.log('Response status:', res.status);
        if (!res.ok) {
          const errorText = await res.text();
          console.error('Error response:', errorText);
          throw new Error(`Failed to confirm KYC: ${res.status} ${errorText}`);
        }
        const data = await res.json();
        console.log('Confirmation successful, response data:', data);
        return data;
      } catch (error) {
        console.error('Error in confirmKYCMutation:', error);
        throw error;
      }
    },
    onSuccess: (data) => {
      console.log('KYC confirmation success, data:', data);
      setProcessingId(null);
      queryClient.invalidateQueries({ queryKey: ['kycRecords'] });
      toast.success('KYC approved successfully');
    },
    onError: (error) => {
      console.error('KYC confirmation error:', error);
      setProcessingId(null);
      toast.error(`Failed to approve KYC: ${error.message}`);
    },
  });
  
  const rejectKYCMutation = useMutation({
    mutationFn: async ({ kycId, reason }: { kycId: string; reason: string }) => {
      setProcessingId(kycId);
      const res = await fetch(`/api/admin/kyc/${kycId}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason }),
      });
      if (!res.ok) throw new Error('Failed to reject KYC');
      return res.json();
    },
    onSuccess: () => {
      setProcessingId(null);
      queryClient.invalidateQueries({ queryKey: ['kycRecords'] });
      toast.success('KYC rejected successfully');
    },
    onError: () => {
      setProcessingId(null);
      toast.error('Failed to reject KYC');
    },
  });

  useEffect(() => {
    if (selectedKYC && Object.keys(selectedKYC).length > 0) {
      const details = {
        personalInfo: {
          fullName: `${selectedKYC.kyc.firstName ?? 'N/A'} ${selectedKYC.kyc.lastName ?? 'N/A'}`,
          dateOfBirth: selectedKYC.kyc.dateOfBirth ?? 'N/A',
          email: selectedKYC.kyc.email ?? 'N/A',
          phone: selectedKYC.kyc.phoneNumber ?? 'N/A'
        },
        address: {
          street: selectedKYC.kyc.streetAddress ?? 'N/A',
          city: selectedKYC.kyc.city ?? 'N/A',
          state: selectedKYC.kyc.state ?? 'N/A',
          postalCode: selectedKYC.kyc.postalCode ?? 'N/A',
          country: selectedKYC.kyc.country ?? 'N/A'
        },
        identity: {
          idType: selectedKYC.kyc.idType ?? 'N/A',
          idNumber: selectedKYC.kyc.idNumber ?? 'N/A'
        },
        documents: {
          idDocument: selectedKYC.kyc.idDocumentUrl ?? null,
          proofOfAddress: selectedKYC.kyc.proofOfAddressUrl ?? null,
          selfie: selectedKYC.kyc.selfieUrl ?? null
        },
        status: selectedKYC.kyc.status ?? 'pending',
        createdAt: selectedKYC.kyc.createdAt ?? new Date(),
        user: {
          email: selectedKYC.users.email ?? 'N/A',
          profileImageUrl: selectedKYC.users.profileImageUrl ?? null
        }
      };
      console.log('Processed KYC Details:', details);
    }
  }, [selectedKYC]);
  


  if (isLoading) {
    return (
      <div className="p-8 bg-black min-h-screen">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-yellow-500"></div>
          <p className="ml-2 text-white">Loading KYC records...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-8 bg-black min-h-screen">
        <p className="text-center text-red-500">Failed to fetch KYC records.</p>
      </div>
    );
  }

  return (
    <motion.div className="p-8 bg-black min-h-screen">
      <div className="overflow-x-auto rounded-lg border border-yellow-500">
        <table className="w-full">
          <thead className="bg-yellow-500">
            <tr>
              <th className="px-4 py-3 text-left">User</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Submission Date</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {kycRecords?.map((record) => (
              <motion.tr 
                key={record.kyc.id} 
                className="border-b border-yellow-500/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {record.users.profileImageUrl && (
                      <img 
                        src={record.users.profileImageUrl} 
                        alt="Profile" 
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    )}
                    <span className="text-white">
                      {record.kyc.firstName && record.kyc.lastName 
                        ? `${record.kyc.firstName} ${record.kyc.lastName}`
                        : record.users.username || 'Unknown User'}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-${
                    record.kyc.status === 'pending' ? 'yellow' :
                    record.kyc.status === 'approved' ? 'green' : 'red'
                  }-500 uppercase`}>
                    {record.kyc.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-white">
                  {record.kyc.createdAt && isValid(new Date(record.kyc.createdAt))
                    ? format(new Date(record.kyc.createdAt), 'MM/dd/yyyy')
                    : 'N/A'}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    {record.kyc.status === 'pending' && (
                      <>
                        <button
                          onClick={() => confirmKYCMutation.mutate(record.kyc.id)}
                          disabled={processingId === record.kyc.id}
                          className="px-4 py-2 bg-green-500 text-black rounded hover:bg-green-600 disabled:opacity-50"
                        >
                          {processingId === record.kyc.id ? 'Processing...' : 'Approve'}
                        </button>
                        <button
                          onClick={() => {
                            const reason = window.prompt('Enter rejection reason:');
                            if (reason) {
                              rejectKYCMutation.mutate({ 
                                kycId: record.kyc.id, 
                                reason 
                              });
                            }
                          }}
                          disabled={processingId === record.kyc.id}
                          className="px-4 py-2 bg-red-500 text-black rounded hover:bg-red-600 disabled:opacity-50"
                        >
                          {processingId === record.kyc.id ? 'Processing...' : 'Reject'}
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => setSelectedKYC(record)}
                      className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600"
                    >
                      Details
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <AnimatePresence>
      {selectedKYC && (
  <KYCDetailsModal 
    kyc={selectedKYC}
    onClose={() => setSelectedKYC(null)}
  />
)}
      </AnimatePresence>
    </motion.div>
  );
}