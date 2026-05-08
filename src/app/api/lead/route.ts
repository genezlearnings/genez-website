import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { name, phone, email, userType, level, language, program, message } = body;

    // Validate required fields
    if (!name || !phone || !email) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Log the lead data (in production, you'd save to database)
    console.log('New lead submission:', {
      timestamp: new Date().toISOString(),
      name,
      phone,
      email,
      userType,
      level,
      language,
      program,
      message,
      userAgent: request.headers.get('user-agent'),
      ip: request.headers.get('x-forwarded-for') || 'unknown'
    });

    // TODO: Save to database or send to CRM
    // Example: await db.leads.create({ data: { name, phone, email, userType, level, language, program, message } });
    // Example: await sendToCRM({ name, phone, email, userType, level, language, program, message });

    return NextResponse.json({ success: true });
    
  } catch (error) {
    console.error('Lead submission error:', error);
    
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
