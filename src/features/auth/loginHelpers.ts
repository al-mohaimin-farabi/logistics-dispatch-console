import { FirebaseError } from 'firebase/app'

// checks the login form, empty text means no error
export function getFieldErrors(email: string, password: string) {
  // text@text.text without spaces
  const isValidEmail = /^\S+@\S+\.\S+$/.test(email)

  return {
    email: isValidEmail ? '' : 'Enter a valid email',
    password: password ? '' : 'Enter your password',
  }
}

// turns a firebase error into a simple message
export function getLoginErrorMessage(error: unknown) {
  if (error instanceof FirebaseError && error.code === 'auth/invalid-credential') {
    return 'Wrong email or password'
  }
  return 'Could not log in, please try again'
}
