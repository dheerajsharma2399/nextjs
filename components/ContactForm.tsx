'use client'

import { useState } from 'react'
import { submitContactForm } from '@/app/actions'

export default function ContactForm() {
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    
    const formData = new FormData(event.currentTarget)
    await submitContactForm(formData)
    
    setLoading(false)
    alert('Message sent!')
    event.currentTarget.reset()
  }

  const inputStyles = "w-full bg-gray-100 rounded p-3 text-gray-700 outline-none focus:ring-2 focus:ring-green-400 transition"
  const labelStyles = "block text-xs font-bold text-gray-500 uppercase mb-2 ml-1"

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div>
          <label className={labelStyles}>Full Name *</label>
          <input required name="name" type="text" placeholder="Enter your full name" className={inputStyles} />
        </div>

        <div>
          <label className={labelStyles}>Enter your email *</label>
          <input required name="email" type="email" placeholder="Enter your email" className={inputStyles} />
        </div>

        <div>
          <label className={labelStyles}>Message</label>
          <textarea required name="message" rows={5} placeholder="Your message here..." className={`${inputStyles} resize-none`} />
        </div>

        <div className="pt-2">
          <button 
            disabled={loading}
            type="submit" 
            className="bg-gradient-to-r from-blue-500 to-green-400 text-white font-bold py-3 px-10 rounded shadow hover:shadow-lg transform active:scale-95 transition disabled:opacity-50"
          >
            {loading ? 'SENDING...' : 'Send'}
          </button>
        </div>

      </form>
    </div>
  )
}