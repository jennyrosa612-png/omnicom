import { PrismaClient } from '@prisma/client';
import supabase from '@/lib/supabase';

const prisma = new PrismaClient();

export const handleFormSubmission = async (data: any) => {
  const { email, username, profileImage, country, address, countryCode, phoneNumber, currency, faceCapture1, faceCapture2, faceCapture3, couponCode } = data;

  // Upload images to Supabase storage
  const profileImageUrl = await uploadFileToSupabase(profileImage[0], 'profile-images');
  const faceCapture1Url = await uploadFileToSupabase(faceCapture1[0], 'face-captures');
  const faceCapture2Url = await uploadFileToSupabase(faceCapture2[0], 'face-captures');
  const faceCapture3Url = await uploadFileToSupabase(faceCapture3[0], 'face-captures');

  // Create user in Prisma
  await prisma.user.create({
    data: {
      email,
      username,
      profileImage: profileImageUrl,
      country,
      address,
      phoneNumber: `${countryCode}${phoneNumber}`,
      currency,
      faceCapture1: faceCapture1Url,
      faceCapture2: faceCapture2Url,
      faceCapture3: faceCapture3Url,
      couponCode,
      isRegistered: true,
    },
  });
};

const uploadFileToSupabase = async (file: File, folder: string) => {
  // Upload the file to Supabase storage
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('private_document')
    .upload(`${folder}/${file.name}`, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`Failed to upload file: ${uploadError.message}`);
  }

  // Get the public URL of the uploaded file
  const { data: publicUrlData } = supabase.storage
    .from('private_document')
    .getPublicUrl(`${folder}/${file.name}`);

  if (!publicUrlData.publicUrl) {
    throw new Error('Failed to retrieve private_document URL');
  }

  return publicUrlData.publicUrl;
};
