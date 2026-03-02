import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import Login from '../pages/Login'

test('renders login form and validates', async () => {
  render(
    <BrowserRouter>
      <AuthProvider>
        <Login />
      </AuthProvider>
    </BrowserRouter>
  )

  const email = screen.getByPlaceholderText(/Enter Email/i)
  const password = screen.getByPlaceholderText(/Enter Password/i)
  const button = screen.getByRole('button', { name: /login/i })

  expect(email).toBeInTheDocument()
  expect(password).toBeInTheDocument()

  fireEvent.change(email, { target: { value: 'wrong@example.com' } })
  fireEvent.change(password, { target: { value: 'bad' } })
  fireEvent.click(button)

  // Since Auth uses mock users, an error message should appear asynchronously
  const alert = await screen.findByRole('alert')
  expect(alert).toBeInTheDocument()
})

test('login form displays and allows input; shows error on bad creds', async () => {
  render(
    <BrowserRouter>
      <AuthProvider>
        <Login />
      </AuthProvider>
    </BrowserRouter>
  )

  const email = screen.getByLabelText(/email/i)
  const password = screen.getByLabelText(/password/i)
  const role = screen.getByLabelText(/role/i)
  const button = screen.getByRole('button', { name: /login/i })

  fireEvent.change(email, { target: { value: 'wrong@example.com' } })
  fireEvent.change(password, { target: { value: 'bad' } })
  fireEvent.change(role, { target: { value: 'user' } })
  fireEvent.click(button)

  const alert = await screen.findByRole('alert')
  expect(alert).toBeInTheDocument()
})

