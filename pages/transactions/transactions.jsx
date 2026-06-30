import "./transactions.scss";
import Title from "../../components/title/title.jsx";
import DetailedCard from "../../components/detailedcard/detailedcard.jsx";
import { api } from "../../api/api.jsx";
import { useState, useEffect } from "react";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await api.get("/transactions");

        setTransactions(response.data);

        console.log(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchTransactions();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      setTransactions(transactions.filter((transaction) => transaction.id !== id));
    } catch (error) {
      console.log(error);
    }
  }
  
  
  
  return (
    <main className="transactions_page">
      <div className="title_area">
        <Title
          title="Transações"
          subtitle="Fluxo completo de entradas e saídas"
        />
        <div className="search_tools">
          <button className="filter_button">
            <i className="bi bi-filter"></i> Filtros
          </button>
          <input type="text" placeholder="Buscar transação" />
        </div>
      </div>
      <div className="list">
        <ul className="transactions_list">
          {transactions.map((e) => {
            return (
              <li key={e.id}>
                <DetailedCard
                  name={e.name}
                  tag={e.tag}
                  date={e.date}
                  type={e.type}
                  value={e.value}
                  onDelete={() => handleDelete(e.id)}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
