# Parabank Login Test Plan

## Application Overview

Test plan for the Parabank login page, focusing on invalid login behavior and related edge cases.

## Test Scenarios

### 1. Parabank login tests

**Seed:** `seed.spec.ts`

#### 1.1. Verify invalid credentials show an error message

**File:** `specs/parabank-login-invalid-credentials.spec.ts`

**Steps:**
  1. Open the Parabank login page at https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC
    - expect: The login form is displayed with username, password, and login button visible.
  2. Enter an incorrect username and password, then click the LOG IN button.
    - expect: An error message is displayed.
    - expect: The user remains on the login page or is redirected only according to application behavior.
  3. Read the error text and confirm it indicates that the credentials are invalid.
    - expect: The error message is clearly visible and matches the expected invalid-credential notification.

#### 1.2. Verify blank username and password are handled safely

**File:** `specs/parabank-login-empty-fields.spec.ts`

**Steps:**
  1. Open the login page and leave both fields empty.
    - expect: The login button is available.
  2. Click LOG IN.
    - expect: The application shows a validation or error message.
    - expect: No successful login occurs.

#### 1.3. Verify missing username with password entered

**File:** `specs/parabank-login-missing-username.spec.ts`

**Steps:**
  1. Enter a password but leave the username empty.
    - expect: The form does not submit successfully.
  2. Click LOG IN.
    - expect: A relevant validation or error message is shown.

#### 1.4. Verify missing password with username entered

**File:** `specs/parabank-login-missing-password.spec.ts`

**Steps:**
  1. Enter a username but leave the password empty.
    - expect: The form does not submit successfully.
  2. Click LOG IN.
    - expect: A relevant validation or error message is shown.

#### 1.5. Verify whitespace-only input is handled

**File:** `specs/parabank-login-whitespace.spec.ts`

**Steps:**
  1. Enter whitespace-only values in username and password fields.
    - expect: The application rejects the input safely.
  2. Click LOG IN.
    - expect: An error message or validation message is shown.

#### 1.6. Verify boundary value test for very long input

**File:** `specs/parabank-login-boundary.spec.ts`

**Steps:**
  1. Enter extremely long usernames and passwords, such as 256 or 1000 characters.
    - expect: The application handles the input gracefully without crashing.
  2. Click LOG IN.
    - expect: The system either rejects the input with validation or returns a normal login failure message.

#### 1.7. Verify special characters and case sensitivity behavior

**File:** `specs/parabank-login-special-characters.spec.ts`

**Steps:**
  1. Enter usernames and passwords with special characters, mixed case, and unusual formatting.
    - expect: The application processes them consistently.
  2. Click LOG IN.
    - expect: The result is either a correct validation failure or a controlled error state.

#### 1.8. Verify repeated login attempts do not break the form

**File:** `specs/parabank-login-retry.spec.ts`

**Steps:**
  1. Submit several invalid login attempts in sequence.
    - expect: The form remains usable after each attempt.
  2. Confirm that the error state is refreshed correctly and no UI corruption occurs.
    - expect: The page remains responsive and shows errors consistently.
