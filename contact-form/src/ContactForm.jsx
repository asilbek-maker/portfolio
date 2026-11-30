import { useState } from 'react'

// Web Programming · Week 13 Monday · Study guide exercise 2:
// a contact form with validation, built into my portfolio.
//
// All three fields are controlled (value + onChange) and share one
// handler through e.target.name. On submit, e.preventDefault() stops the
// page reload and validate() builds an errors object: no keys = valid.
// Each error is linked to its field with aria-describedby.
// This site has no server, so a valid message is shown back with a
// ready-made email link, and the form resets.
const EMPTY = { name: '', email: '', message: '' }
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX = 500
const TO = 'asilbek@gachon.ac.kr'

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please tell me your name.'
  if (!form.email.trim()) errors.email = 'Email is required, so I can reply.'
  else if (!EMAIL.test(form.email.trim())) errors.email = 'That email address does not look right.'
  if (!form.message.trim()) errors.message = 'Write a short message.'
  else if (form.message.trim().length < 10) errors.message = 'A little more, please (at least 10 characters).'
  return errors
}

function ContactForm() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: name === 'message' ? value.slice(0, MAX) : value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' })) // clear while fixing
  }

  function handleBlur(e) {
    const { name } = e.target
    if (!form[name]) return // do not complain about a field nobody has typed in yet
    setErrors((prev) => ({ ...prev, [name]: validate(form)[name] || '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    if (Object.keys(found).length > 0) {
      setErrors(found)
      document.getElementById(`cf-${Object.keys(found)[0]}`)?.focus() // jump to the first problem
      return
    }
    setSent({ ...form, name: form.name.trim(), email: form.email.trim() })
    setForm(EMPTY)
    setErrors({})
  }

  if (sent) {
    const mailto = `mailto:${TO}?subject=${encodeURIComponent(`Hello from ${sent.name}`)}`
      + `&body=${encodeURIComponent(`${sent.message}\n\n— ${sent.name} (${sent.email})`)}`
    return (
      <div className="cf-thanks" role="status">
        <p className="cf-thanks-title">Thank you, {sent.name}!</p>
        <p>Your message is ready. Send it from your own email app and I will reply to {sent.email}.</p>
        <div className="cf-actions">
          <a className="cf-button" href={mailto}>Send it by email</a>
          <button type="button" className="cf-button is-quiet" onClick={() => setSent(null)}>Write another</button>
        </div>
      </div>
    )
  }

  const field = (name, label, props = {}) => {
    const Tag = name === 'message' ? 'textarea' : 'input'
    const bad = errors[name]
    return (
      <div className={name === 'message' ? 'cf-field is-wide' : 'cf-field'}>
        <label htmlFor={`cf-${name}`}>{label} <span className="cf-req" aria-hidden="true">*</span></label>
        <Tag id={`cf-${name}`} name={name} value={form[name]} onChange={handleChange} onBlur={handleBlur}
          aria-required="true" aria-invalid={!!bad}
          aria-describedby={[bad && `cf-${name}-error`, name === 'message' && 'cf-count'].filter(Boolean).join(' ') || undefined}
          {...props} />
        {name === 'message' && <span id="cf-count" className="cf-count">{form.message.length} / {MAX}</span>}
        {bad && <p id={`cf-${name}-error`} className="cf-error">{bad}</p>}
      </div>
    )
  }

  return (
    <form className="cf" onSubmit={handleSubmit} noValidate aria-labelledby="cf-title">
      <p id="cf-title" className="cf-title">Or leave a message <span className="cf-tag">React form</span></p>
      <div className="cf-grid">
        {field('name', 'Name', { type: 'text', autoComplete: 'name' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
        {field('message', 'Message', { rows: 5 })}
      </div>
      <div className="cf-actions">
        <button type="submit" className="cf-button">Send message</button>
        <span className="cf-note">* required</span>
      </div>
    </form>
  )
}

export default ContactForm
