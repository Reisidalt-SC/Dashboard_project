import "./calendar.scss";
import Title from "../../components/title/title.jsx";
import {api} from "../../api/api.jsx"
import { useEffect, useState } from "react";

export default function Calendar() {
  const actualDate = new Date().toLocaleDateString();
  const year = new Date().getFullYear();
  const month = new Date().getMonth();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);
  const firstDay = new Date(year, month, 1).getDay();
  const actualTime = new Date().toLocaleTimeString();
  const today = new Date().getDate();

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/transactions");
        console.log("Transações:", response.data);
        setTransactions(response.data);
      } catch (error) {
        console.error("Erro ao buscar transações:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <main className="calendar_page">
      <div className="title_area">
        <Title
          title="Calendário"
          subtitle="Visualize suas movimentações ao longo do tempo"
        />
      </div>

      <div className="calendar_area">
        <ul className="week_days">
          <li>Dom</li>
          <li>Seg</li>
          <li>Ter</li>
          <li>Qua</li>
          <li>Qui</li>
          <li>Sex</li>
          <li>Sáb</li>
        </ul>

        <div className="calendar_days">
          {Array.from({ length: firstDay }, (_, i) => (
            <div key={`empty-${i}`} className="empty-day">
            </div>
          ))}
          {days.map((day) => (
            <div key={day} className={`day ${day === today ? 'today' : ''}`}>
              {day}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
