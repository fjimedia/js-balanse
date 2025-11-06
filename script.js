const bankAccount = {
  balance: 0,
  deposit(amount) {
  if (amount <= 0 )
  {
    console.log("Число должно быть положительным или больше 0");
  }
else{
  this.balance+=amount
  console.log(`Счет успешно пополнен на ${amount}. Ваш баланс: ${this.balance}`);
}

  },
  withdraw(amount){
      if (amount == 0 )
      {
  console.log("Число должно быть положительным или больше 0");
      }
     else if(this.balance<amount)
      {
      console.log("На счету недостаточно средств");
      }
      else
      {
          this.balance-=amount
          console.log(`Вы вывел ${amount}, Ваш баланс: ${this.balance}`);
      }
  },
  getBalance()
  {
      console.log(`Ваш баланс ${this.balance}`);
  }

}
bankAccount.deposit(10000)
bankAccount.deposit(-100)
bankAccount.withdraw(5000)
bankAccount.withdraw(50000)
bankAccount.withdraw(0)
bankAccount.getBalance()