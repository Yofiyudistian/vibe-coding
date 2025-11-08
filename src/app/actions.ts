
'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the errors and try again.',
      success: false,
    };
  }
  
  // Here you would typically send an email, save to a database, etc.
  // For this example, we'll just log it and return success.
  console.log('Contact form submitted:');
  console.log(validatedFields.data);

  // This is a simulation. In a real app, clear the form on success.
  // Since we are using progressive enhancement, we can't easily clear the form from server.
  // The UI will show a success toast.
  return {
    message: 'Thank you for your message! I will get back to you soon.',
    success: true,
  };
}
