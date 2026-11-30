import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ContactForm from './ContactForm.jsx'

// Mount the form into the empty <div id="contact-form-root"> in the
// contact sheet. If the div is missing, do nothing.
const root = document.getElementById('contact-form-root')
if (root) {
  createRoot(root).render(
    <StrictMode>
      <ContactForm />
    </StrictMode>,
  )
}
