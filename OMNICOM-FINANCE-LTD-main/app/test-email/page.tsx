'use client';

import { useState } from 'react';
import { toast } from 'sonner';

export default function TestEmailPage() {
  const [formData, setFormData] = useState({
    to: '',
    from: 'Omnicom Finance <noreply@omnicomfinance.ltd>',
    subject: 'Test Email from OMNICOM FINANCE LTD',
    message: 'This is a test email to verify email functionality.',
    useTemplate: false
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    
    console.log('🚀 Starting email test...');
    console.log('Form data:', formData);
    
    try {
      const response = await fetch('/api/test-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      console.log('API Response status:', response.status);
      console.log('API Response ok:', response.ok);
      
      const data = await response.json();
      console.log('API Response data:', data);
      
      setResult({
        status: response.status,
        success: response.ok,
        data
      });
      
      if (response.ok) {
        toast.success('Email sent successfully! Check console for details.');
        console.log('✅ Email test completed successfully');
      } else {
        toast.error(`Failed to send email: ${data.error || 'Unknown error'}`);
        console.error('❌ Email test failed:', data);
      }
      
    } catch (error: any) {
      console.error('❌ Network/Request error:', error);
      setResult({
        status: 0,
        success: false,
        data: { error: error.message }
      });
      toast.error('Network error occurred. Check console for details.');
    } finally {
      setLoading(false);
    }
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Email Testing Tool</h1>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="to" className="block text-sm font-medium text-gray-700 mb-1">
                To Email *
              </label>
              <input
                type="email"
                id="to"
                name="to"
                value={formData.to}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="recipient@example.com"
              />
            </div>
            
            <div>
              <label htmlFor="from" className="block text-sm font-medium text-gray-700 mb-1">
                From Email *
              </label>
              <input
                type="text"
                id="from"
                name="from"
                value={formData.from}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Your Name <email@domain.com>"
              />
            </div>
            
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Email subject"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Email message content"
              />
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="useTemplate"
                name="useTemplate"
                checked={formData.useTemplate}
                onChange={handleInputChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="useTemplate" className="ml-2 block text-sm text-gray-700">
                Use WelcomeEmail template (ignores message field)
              </label>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Test Email'}
            </button>
          </form>
          
          {result && (
            <div className="mt-6 p-4 rounded-md border">
              <h3 className="text-lg font-medium mb-2">
                Result: 
                <span className={result.success ? 'text-green-600' : 'text-red-600'}>
                  {result.success ? 'Success' : 'Failed'}
                </span>
              </h3>
              <div className="bg-gray-100 p-3 rounded text-sm">
                <p><strong>Status:</strong> {result.status}</p>
                <p><strong>Response:</strong></p>
                <pre className="mt-2 whitespace-pre-wrap text-xs">
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              </div>
            </div>
          )}
          
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
            <h4 className="text-sm font-medium text-yellow-800 mb-2">Debug Information:</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Check browser console for detailed logs</li>
              <li>• Check server console for API logs</li>
              <li>• Verify RESEND_API_KEY environment variable</li>
              <li>• Ensure from email is verified in Resend dashboard</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}