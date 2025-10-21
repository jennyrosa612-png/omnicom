"use client"
import React, { useEffect, useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { handleFormSubmission } from '@/lib/formHandler';
import { motion } from 'framer-motion';
import { useUser } from '@clerk/nextjs';

interface FormData {
  email: string;
  username: string;
  profileImage: string; // Assuming profile image is a URL coming from Clerk
  country: string;
  address: string;
  countryCode: string;
  phoneNumber: string;
  currency: string;
  faceCapture1: FileList;
  faceCapture2: FileList;
  faceCapture3: FileList;
  couponCode: string;
}

const FormComponent: React.FC = () => {
  const { register, handleSubmit, setValue, formState: { errors, isValid } } = useForm<FormData>({ mode: 'onChange' });
  const [couponPopup, setCouponPopup] = useState(false);
  const [detectedCountry, setDetectedCountry] = useState('');
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      setValue('email', user.primaryEmailAddress?.emailAddress || '');
      setValue('username', user.username || `${user.firstName} ${user.lastName}` || user.primaryEmailAddress?.emailAddress || '');
      // Assuming user.imageUrl is the correct property for profile image URL
      setValue('profileImage', user.imageUrl || '');
    }

    const detectCountry = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        setDetectedCountry(data.country_name);
        setValue('country', data.country_name);
      } catch (error) {
        console.error('Error detecting country:', error);
      }
    };

    detectCountry();
  }, [user, setValue]);

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      await handleFormSubmission(data);
      alert('User registered successfully!');
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const currencyOptions = [
    { value: 'USD', label: 'US Dollar (USD)' },
    { value: 'EUR', label: 'Euro (EUR)' },
    { value: 'JPY', label: 'Japanese Yen (JPY)' },
    { value: 'GBP', label: 'British Pound (GBP)' },
    { value: 'AUD', label: 'Australian Dollar (AUD)' },
    { value: 'NGN', label: 'Nigerian Naira (NGN)' },
  ];

  const countryCodes = [
    { code: '+1', country: 'United States' },
    { code: '+44', country: 'United Kingdom' },
    { code: '+91', country: 'India' },
    { code: '+61', country: 'Australia' },
    { code: '+49', country: 'Germany' },
    { code: '+81', country: 'Japan' },
    { code: '+33', country: 'France' },
    { code: '+55', country: 'Brazil' },
    { code: '+86', country: 'China' },
    { code: '+34', country: 'Spain' },
    { code: '+39', country: 'Italy' },
    { code: '+7', country: 'Russia' },
    { code: '+27', country: 'South Africa' },
    { code: '+82', country: 'South Korea' },
    { code: '+32', country: 'Belgium' },
    { code: '+31', country: 'Netherlands' },
    { code: '+46', country: 'Sweden' },
    { code: '+41', country: 'Switzerland' },
    { code: '+52', country: 'Mexico' },
    { code: '+65', country: 'Singapore' },
    { code: '+20', country: 'Egypt' },
    { code: '+234', country: 'Nigeria' },
    { code: '+63', country: 'Philippines' },
    { code: '+66', country: 'Thailand' },
    { code: '+90', country: 'Turkey' },
    { code: '+64', country: 'New Zealand' },
    { code: '+62', country: 'Indonesia' },
    { code: '+56', country: 'Chile' },
    { code: '+60', country: 'Malaysia' },
    { code: '+48', country: 'Poland' },
    { code: '+30', country: 'Greece' },
    { code: '+54', country: 'Argentina' },
    { code: '+47', country: 'Norway' },
    { code: '+420', country: 'Czech Republic' },
    { code: '+358', country: 'Finland' },
    { code: '+51', country: 'Peru' },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6 text-black">
      <div className="space-y-4">
        <label htmlFor="username" className="block text-sm font-medium">Username</label>
        <input id="username" {...register('username', { required: 'Username is required' })} className="block w-full px-3 py-2 border rounded-md" />
        {errors.username && <span className="text-red-500 text-sm">{errors.username.message}</span>}

        <label htmlFor="email" className="block text-sm font-medium">Email</label>
        <input id="email" {...register('email', { required: 'Email is required' })} className="block w-full px-3 py-2 border rounded-md" />
        {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}

        <label htmlFor="profileImage" className="block text-sm font-medium">Profile Image</label>
        <input id="profileImage" type="text" {...register('profileImage', { required: 'Profile image is required' })} className="block w-full px-3 py-2 border rounded-md" readOnly />
        {errors.profileImage && <span className="text-red-500 text-sm">{errors.profileImage.message}</span>}

        <label htmlFor="country" className="block text-sm font-medium">Country</label>
        <input id="country" {...register('country')} value={detectedCountry} readOnly className="block w-full px-3 py-2 border rounded-md bg-gray-100" />

        <label htmlFor="address" className="block text-sm font-medium">Address</label>
        <input id="address" {...register('address', { required: 'Address is required' })} className="block w-full px-3 py-2 border rounded-md" />
        {errors.address && <span className="text-red-500 text-sm">{errors.address.message}</span>}

        <label htmlFor="phoneNumber" className="block text-sm font-medium">Phone Number</label>
        <div className="flex">
          <select {...register('countryCode', { required: 'Country code is required' })} className="block w-1/4 px-3 py-2 border rounded-md">
          {countryCodes.map(code => (
            <option key={code.code} value={code.code}>{code.code} ({code.country})</option>
          ))}
          </select>
          <input id="phoneNumber" {...register('phoneNumber', { required: 'Phone number is required' })} className="block w-3/4 px-3 py-2 border rounded-md ml-2" />
        </div>
        {errors.phoneNumber && <span className="text-red-500 text-sm">{errors.phoneNumber.message}</span>}

        <label htmlFor="currency" className="block text-sm font-medium">Transaction Currency</label>
        <select id="currency" {...register('currency', { required: 'Currency is required' })} className="block w-full px-3 py-2 border rounded-md">
          <option value="">Select a currency</option>
          {currencyOptions.map(currency => (
            <option key={currency.value} value={currency.value}>{currency.label}</option>
          ))}
        </select>
        {errors.currency && <span className="text-red-500 text-sm">{errors.currency.message}</span>}

        <label htmlFor="faceCapture1" className="block text-sm font-medium">Face Capture 1</label>
        <input id="faceCapture1" type="file" {...register('faceCapture1', { required: 'Face capture 1 is required' })} className="block w-full px-3 py-2 border rounded-md" />
        {errors.faceCapture1 && <span className="text-red-500 text-sm">{errors.faceCapture1.message}</span>}

        <label htmlFor="faceCapture2" className="block text-sm font-medium">Face Capture 2</label>
        <input id="faceCapture2" type="file" {...register('faceCapture2', { required: 'Face capture 2 is required' })} className="block w-full px-3 py-2 border rounded-md" />
        {errors.faceCapture2 && <span className="text-red-500 text-sm">{errors.faceCapture2.message}</span>}

        <label htmlFor="faceCapture3" className="block text-sm font-medium">Face Capture 3</label>
        <input id="faceCapture3" type="file" {...register('faceCapture3', { required: 'Face capture 3 is required' })} className="block w-full px-3 py-2 border rounded-md" />
        {errors.faceCapture3 && <span className="text-red-500 text-sm">{errors.faceCapture3.message}</span>}

        <div>
          <button type="button" onClick={() => setCouponPopup(true)} className="text-blue-500">Enter Coupon Code</button>
        </div>
        {couponPopup && <CouponCodePopup onClose={() => setCouponPopup(false)} />}
      </div>

      {isValid ? (
        <motion.button
          type="submit"
          className="w-full py-2 bg-blue-600 text-white rounded-md"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Register
        </motion.button>
      ) : (
        <div className="text-center text-red-500">
          Complete all required fields to register.
          <div>{`Remaining fields: ${Object.keys(errors).length}`}</div>
        </div>
      )}
    </form>
  );
};

// Mockup component for coupon code popup
const CouponCodePopup: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
    <div className="bg-white p-4 rounded-md shadow-md">
      <h2 className="text-xl font-semibold">Coupon Code</h2>
      <input className="w-full px-3 py-2 border rounded-md my-4" placeholder="Enter your coupon code" />
      <button onClick={onClose} className="px-4 py-2 bg-blue-600 text-white rounded-md">Close</button>
    </div>
  </div>
);

export default FormComponent;
