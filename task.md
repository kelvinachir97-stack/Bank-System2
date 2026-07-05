Features

## 1. Account Creation

Each account has:

- Account Name
- Account Number (Random 10 digits)
- Account Type
- Balance
- Account Status
- Frozen Status2. Account Number Generator

Every new account automatically receives a unique random **10-digit account number



------> Account Type Validation

Only two account types are allowed.

- Savings
- Current

If any other account type is entered, the application returns:

```
Invalid account type

------->Deposit

Users can deposit money into their accounts.

Conditions

- Account must be active.
- Account must not be frozen.
- Deposit amount must be greater than zero.
------> Withdrawal

Users can withdraw money.

Conditions

- Account must be active.
- Account must not be frozen.
- Balance must be sufficient.
-If balance is insufficient

```
Insufficient Balance
```

Otherwise

```
Sufficient Balance
Withdrawal Successful
------> Transfer

Users can transfer money to another account.

Conditions

- Sender account must be active.
- Receiver account must be active.
- Sender account must not be frozen.
- Receiver account must not be frozen.
- Sender must have sufficient balance.
-Successful Transfer

```
Sufficient Balance
Transfer Successful
```

Failed Transfer

```
Insufficient Balance
------>




Frozen Account

Only the **Bank** can freeze or unfreeze an account.

When an account is frozen, the customer cannot

- Deposit
- Withdraw
- Transfer




Deactivated Account

An account can be deactivated by

- The customer
----->Activation

A customer **cannot activate** a deactivated account directly.

Instead

1. Customer requests activation.
2. Bank approves activation.
----->Account Status

Check whether an account is active. it should return active if active and return non active if its not active

-----> Bank Responsibilities

The **Bank** class performs administrative operations.

Functions include

- Add Account
- Freeze Account
- Unfreeze Account
- Activate Account
- Deactivate Account
------>  Customer Responsibilities

Customers can

- Deposit
- Withdraw
- Transfer
- Deactivate their account
- Request account activation
- Check account status

Customers **cannot**

- Freeze an account
- Unfreeze an account
- Activate an account after deactivation