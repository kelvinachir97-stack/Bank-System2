function generateAccountNumber() {
  let n = "";
  for (let i = 0; i < 10; i++) n += Math.floor(Math.random() * 10);
  return n;
}

class Account {
  constructor(name, type, balance = 0) {
    if (type !== "Savings" && type !== "Current");
    this.name = name; this.accountNumber = generateAccountNumber(); this.type = type;
    this.balance = balance; this.status = "active"; this.frozen = false;
  }
  checkStatus() { return this.status === "active" ? "Active" : "Non Active"; }
  deposit(amount) {
    if (this.status !== "active") return console.log("Account is not active");
    if (this.frozen) return console.log("Account is frozen");
    if (amount <= 0) return console.log("Deposit amount must be greater than zero");
    this.balance += amount;
    console.log(`Deposit Successful. New Balance: ${this.balance}`);
  }
  withdraw(amount) {
    if (this.status !== "active") return console.log("Account is not active");
    if (this.frozen) return console.log("Account is frozen");
    if (amount > this.balance) return console.log("Insufficient Balance");
    this.balance -= amount;
   console.log("Withdrawal Successful");
  }
  transfer(amount, receiver) {
    if (this.status !== "active" || receiver.status !== "active") return console.log("Both accounts must be active");
    if (this.frozen || receiver.frozen) return console.log("Both accounts must be unfrozen");
    if (amount > this.balance) { return console.log("Failed Transfer"); }
    this.balance -= amount; receiver.balance += amount;
  }
}

class Bank {
  constructor() { this.accounts = []; this.activationRequests = []; }
  addAccount(name, type, balance = 0) {
    const account = new Account(name, type, balance);
    this.accounts.push(account); return account;
  }
  findAccount(accNum) { return this.accounts.find((a) => a.accountNumber === accNum); }
  freezeAccount(accNum) {
    const a = this.findAccount(accNum);
    if (!a) return console.log("Account not found");
    a.frozen = true; console.log(`Account ${accNum} has been frozen`);
  }
  unfreezeAccount(accNum) {
    const a = this.findAccount(accNum);
    if (!a) return console.log("Account not found");
    a.frozen = false; console.log(`Account ${accNum} has been unfrozen`);
  }
  deactivateAccount(accNum) {
    const a = this.findAccount(accNum);
    if (!a) return console.log("Account not found");
    a.status = "inactive"; console.log(`Account ${accNum} has been deactivated`);
  }
  activateAccount(accNum) {
    const i = this.activationRequests.indexOf(accNum);
    if (i === -1) return console.log("No activation request found for this account");
    this.findAccount(accNum).status = "active"; this.activationRequests.splice(i, 1);
    console.log(`Account ${accNum} has been activated`);
  }
  receiveActivationRequest(accNum) {
    if (this.activationRequests.includes(accNum)) return;
    this.activationRequests.push(accNum);
    console.log(`Activation requested for account ${accNum}`);
  }
}

class Customer {
  constructor(name, account) { this.name = name; this.account = account; }
  deposit(amount) { this.account.deposit(amount); }
  withdraw(amount) { this.account.withdraw(amount); }
  transfer(amount, receiver) { this.account.transfer(amount, receiver); }
  checkStatus() { return this.account.checkStatus(); }
  deactivateAccount() { this.account.status = "inactive"; console.log("Your account has been deactivated"); }
  requestActivation(bank) { bank.receiveActivationRequest(this.account.accountNumber); }
}

const bank = new Bank();
const acc1 = bank.addAccount("Kelvin", "Savings", 5000);
const acc2 = bank.addAccount("Ada", "Current", 2000);
const kelvin = new Customer("Kelvin", acc1);
kelvin.deposit(1000);
kelvin.withdraw(500);
kelvin.transfer(2000, acc2);
bank.freezeAccount(acc1.accountNumber);
kelvin.deposit(100);
bank.unfreezeAccount(acc1.accountNumber);
kelvin.deposit(100);
kelvin.deactivateAccount();
console.log(kelvin.checkStatus());
kelvin.requestActivation(bank);
bank.activateAccount(acc1.accountNumber);
console.log(kelvin.checkStatus());