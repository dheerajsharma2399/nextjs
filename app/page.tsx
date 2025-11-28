import ContactForm from '@/components/ContactForm'

export default function Page() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center">
      <div className="w-1/2 bg-white p-8 rounded-lg shadow-lg">
        <ContactForm />
      </div>
    </main>
  )
}