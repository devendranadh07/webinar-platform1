import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import Register from '../pages/Register'

test('renders register form and validates inputs', async () => {
  render(
    <BrowserRouter>
      <AuthProvider>
        <Register />
      </AuthProvider>
    </BrowserRouter>
  )

  const name = screen.getByLabelText(/name/i)
  const email = screen.getByLabelText(/email/i)
  const password = screen.getByLabelText(/password/i)
  const role = screen.getByLabelText(/role/i)
  const button = screen.getByRole('button')

  fireEvent.change(name, { target: { value: 'A' } })
  fireEvent.change(email, { target: { value: 'bad-email' } })
  fireEvent.change(password, { target: { value: '123' } })
  fireEvent.change(role, { target: { value: 'user' } })
  fireEvent.click(button)

  const alert = await screen.findByRole('alert')
  expect(alert).toBeInTheDocument()
})
