import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { WelcomeEmail } from '@/emails/WelcomeEmail';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  console.log('=== EMAIL TEST API CALLED ===');
  
  try {
    const body = await request.json();
    const { to, from, subject, message, useTemplate } = body;
    
    console.log('Request body:', {
      to,
      from,
      subject,
      message: message?.substring(0, 100) + '...',
      useTemplate
    });
    
    // Check environment variables
    console.log('Environment check:');
    console.log('RESEND_API_KEY exists:', !!process.env.RESEND_API_KEY);
    console.log('RESEND_API_KEY length:', process.env.RESEND_API_KEY?.length || 0);
    console.log('NEXT_PUBLIC_APP_URL:', process.env.NEXT_PUBLIC_APP_URL);
    
    if (!process.env.RESEND_API_KEY) {
      console.error('❌ RESEND_API_KEY is missing!');
      return NextResponse.json(
        { error: 'RESEND_API_KEY environment variable is not set' },
        { status: 500 }
      );
    }
    
    if (!to || !from || !subject) {
      console.error('❌ Missing required fields:', { to: !!to, from: !!from, subject: !!subject });
      return NextResponse.json(
        { error: 'Missing required fields: to, from, or subject' },
        { status: 400 }
      );
    }
    
    console.log('📧 Attempting to send email...');
    
    let emailData;
    
    if (useTemplate) {
      console.log('Using WelcomeEmail template');
      emailData = {
        from: 'noreply@omnicomfinance.ltd', // Remove 'www' if that's how it's verified
        to,
        subject: subject,
        react: WelcomeEmail({ 
          userFirstName: 'Test User',
          userEmail: to 
        }),
      };
    } else {
      console.log('Using plain text/HTML message');
      emailData = {
        from,
        to,
        subject,
        html: `<div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Test Email</h2>
          <p>${message}</p>
          <hr>
          <small>Sent from OMNICOM FINANCE LTD Email Test</small>
        </div>`,
        text: message
      };
    }
    
    console.log('Email data prepared:', {
      ...emailData,
      react: emailData.react ? '[React Component]' : undefined,
      html: emailData.html ? '[HTML Content]' : undefined
    });
    
    const result = await resend.emails.send(emailData);
    
    console.log('✅ Email sent successfully!');
    console.log('Resend response:', result);
    
    return NextResponse.json({
      success: true,
      data: result,
      message: 'Email sent successfully'
    });
    
  } catch (error: any) {
    console.error('❌ Email sending failed:');
    console.error('Error type:', typeof error);
    console.error('Error message:', error?.message);
    console.error('Error stack:', error?.stack);
    console.error('Full error object:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to send email',
        details: error?.message || 'Unknown error',
        type: error?.constructor?.name || 'Unknown'
      },
      { status: 500 }
    );
  }
}