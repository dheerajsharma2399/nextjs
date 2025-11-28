'use server'

export async function submitContactForm(formData: FormData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  }

  await new Promise((resolve) => setTimeout(resolve, 1000))

  console.log('user sent:', data)

  return { success: true }
}