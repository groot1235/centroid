'use server';

export type FormState = {
  success: boolean;
  message: string;
  errors?: {
    name?: string;
    email?: string;
    message?: string;
  };
};

export async function submitContact(prevState: FormState, formData: FormData): Promise<FormState> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 800));

  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const company = formData.get('company') as string;
  const message = formData.get('message') as string;
  
  // Extract multiple values for services
  const services = formData.getAll('services') as string[];

  const errors: NonNullable<FormState['errors']> = {};

  if (!name || name.trim().length < 2) {
    errors.name = 'Please enter your name (minimum 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!message || message.trim().length < 10) {
    errors.message = 'Please provide a brief message (minimum 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: 'Please resolve the validation errors in the form.',
      errors,
    };
  }

  // Success simulation - Log submission on the server
  console.log('--- NEW LEAD RECEIVED ---');
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Company: ${company || 'N/A'}`);
  console.log(`Services requested: ${services.join(', ') || 'None selected'}`);
  console.log(`Message: ${message}`);
  console.log('-------------------------');

  return {
    success: true,
    message: 'Strategy request received! Our growth team will contact you in under 4 hours.',
  };
}
