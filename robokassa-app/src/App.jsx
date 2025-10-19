import { useState } from "react";

function App() {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [invoiceId, setInvoiceId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Здесь формируется ссылка Robokassa
    const login = "demo";          // тестовый логин
    const password1 = "password";  // тестовый пароль
    const invId = invoiceId || Math.floor(Math.random() * 100000);
    const desc = encodeURIComponent(description || "Оплата услуги");
    const outSum = amount;

    // обычная ссылка Robokassa (в реальном случае подставляются MD5-хэши)
    const url = `https://auth.robokassa.ru/Merchant/Index.aspx?MerchantLogin=${login}&OutSum=${outSum}&InvId=${invId}&Description=${desc}`;

    window.open(url, "_blank");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Форма оплаты через Robokassa</h1>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <input
          type="number"
          placeholder="Сумма оплаты"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          style={{ margin: "5px" }}
        />
        <input
          type="text"
          placeholder="Описание услуги"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ margin: "5px" }}
        />
        <input
          type="text"
          placeholder="Номер счёта (опционально)"
          value={invoiceId}
          onChange={(e) => setInvoiceId(e.target.value)}
          style={{ margin: "5px" }}
        />
        <br />
        <button type="submit">Перейти к оплате</button>
      </form>
    </div>
  );
}

export default App;
