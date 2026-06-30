import "./dashboardhome.scss";
import Title from "../../components/title/title.jsx";
import Card from "../../components/card/card.jsx";
import {api} from "../../api/api.jsx"
import { useEffect, useState } from "react";

export default function DashboardHome() {
  const [transactions, setTransactions] = useState([]); 
  
 useEffect(() => {

  const fetchTransactions = async () => {
    try {

      const response = await api.get("/transactions");
      console.log("success to get transactions", response.data)
      setTransactions(response.data);  

    } catch (error) {

      console.error("Error to get transactions:", error);

    }
  };

  fetchTransactions();

}, []);


  
  
  
  return (
    <>
      <main className="dashboard_page">
        <div className="title_area">
          <Title
            title="Olá, Financeiro"
            subtitle="Sua visão financeira em fluxo contínuo"
          />
          <button>
            <a href="#">Relatório Mensal</a>
          </button>
        </div>

        <div className="dashboard_home">
          {transactions.slice(-4).map((e) =>(
            <Card
            key={e.id}
            name= {e.name}
            value={e.value}
            date={e.date}
            />
          ))}
        </div>
      </main>
    </>
  );
}
