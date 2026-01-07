class Payment {
    constructor(payerName, amount, method, date){
        this.payerName = payerName;
        this.amount = amount;
        this.method = method;
        this.date = date;
    }

    getSummary() {
        return `${this.payerName} paid ${this.amount} using ${this.method} on ${this.date}.`;
    }

    isLargePayment (){
        return this.amount > 100;
    }
}
const payment1 = new Payment("Alice", 150, "Credit Card", "2026-01-07");
const payment2 = new Payment("John", 75, "PayPal", "2026-01-06");
const payment3 = new Payment("Sarah", 200, "Debit Card", "2026-01-05");

console.log(payment1.getSummary());
console.log(payment1.isLargePayment());

console.log(payment2.getSummary());
console.log(payment2.isLargePayment());

console.log(payment3.getSummary());
console.log(payment3.isLargePayment());