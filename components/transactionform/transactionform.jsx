import "./transactionform.scss";
import { useState } from "react";
import { useEffect } from "react";
import { api } from "../../api/api.jsx";

export default function TransactionForm() {
  const [activeButton, setActiveButton] = useState("revenue");
  const [tags, setTags] = useState([]);
  const [activeTag, setActiveTag] = useState(null);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await api.get("/tags");

        setTags(response.data);

        console.log(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchTags();
  }, []);

  const handleActiveButton = (id) => {
    if (id === activeButton) return;
    setActiveButton(id);
  };

  const renderOptions = () => {
    if (activeButton === "revenue") {
      return (
        <div className="select_buttons">
          <button
            type="button"
            id="Paygrade"
            onClick={() => handleTag("Paygrade")}
            className={activeTag === "Paygrade" ? "active" : ""}
          >
            Salário
          </button>
          <button
            type="button"
            id="Investments"
            onClick={() => handleTag("Investments")}
            className={activeTag === "Investments" ? "active" : ""}
          >
            Investimentos
          </button>
          <button
            type="button"
            id="Freelance"
            onClick={() => handleTag("Freelance")}
            className={activeTag === "Freelance" ? "active" : ""}
          >
            Freelance
          </button>
          <button
            type="button"
            id="Sales"
            onClick={() => handleTag("Sales")}
            className={activeTag === "Sales" ? "active" : ""}
          >
            Vendas
          </button>
          <button
            type="button"
            id="Others"
            onClick={() => handleTag("Others")}
            className={activeTag === "Others" ? "active" : ""}
          >
            Outros
          </button>
        </div>
      );
    }

    if (activeButton === "expense") {
      return (
        <div className="select_buttons">
          <button
            type="button"
            id="Food"
            onClick={() => handleTag("Food")}
            className={activeTag === "Food" ? "active" : ""}
          >
            Alimentação
          </button>
          <button
            type="button"
            id="Transport"
            onClick={() => handleTag("Transport")}
            className={activeTag === "Transport" ? "active" : ""}
          >
            Transporte
          </button>
          <button
            type="button"
            id="Leisure"
            onClick={() => handleTag("Leisure")}
            className={activeTag === "Leisure" ? "active" : ""}
          >
            Lazer
          </button>
          <button
            type="button"
            id="Health"
            onClick={() => handleTag("Health")}
            className={activeTag === "Health" ? "active" : ""}
          >
            Saúde
          </button>
          <button
            type="button"
            id="Home"
            onClick={() => handleTag("Home")}
            className={activeTag === "Home" ? "active" : ""}
          >
            Casa
          </button>
          <button
            type="button"
            id="Others"
            onClick={() => handleTag("Others")}
            className={activeTag === "Others" ? "active" : ""}
          >
            Outros
          </button>
        </div>
      );
    }

    return null;
  };

  const handleTag = (id) => {
    setActiveTag(id);
  };

  const getTagId = (activeTag) => {
    const tag = tags.find((t) => t.name === activeTag);

    if (!tag) {
      console.error("Tag não encontrada:", activeTag);
      return null;
    }

    return tag.id;
  };

  async function handleSubmit(e) {
    e.preventDefault();

    const tagId = getTagId(activeTag);

    if (!tagId) return;

    const payload = {
      name: document.getElementById("description").value,
      type: activeButton,
      value: Number(document.getElementById("value").value),
      description: document.getElementById("description").value,
      date: document.getElementById("date").value,
      tagId: getTagId(activeTag),
    };
    if (!activeTag) return;
    try {
      await api.post("/transactions", payload);
      window.location.reload();
    } catch (err) {
      console.error(
        "erro detalhado:",
        JSON.stringify(err.response?.data?.error),
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="transaction_form">
      <div className="label_area">
        <strong>Tipo de Transação</strong>
        <div className="select_buttons">
          <button
            type="button"
            id="revenue"
            className={activeButton === "revenue" ? "active" : ""}
            onClick={() => handleActiveButton("revenue")}
          >
            <i className="bi bi-arrow-up-right-circle"></i>
            <span>Receita</span>
          </button>
          <button
            type="button"
            id="expense"
            className={activeButton === "expense" ? "active" : ""}
            onClick={() => handleActiveButton("expense")}
          >
            <i className="bi bi-arrow-down-right-circle"></i>
            <span>Despesa</span>
          </button>
        </div>
      </div>
      <div className="label_area">
        <strong>Valor</strong>
        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="0,00"
          id="value"
        />
      </div>
      <div className="label_area">
        <strong>Descrição</strong>
        <input
          type="text"
          placeholder="Ex: Compras no mercado"
          id="description"
        />
      </div>
      <div className="buttons_area">
        <strong>Categoria</strong>

        {renderOptions()}
      </div>
      <div className="label_area">
        <strong>Data</strong>
        <input type="date" placeholder="00/00/2026" id="date" />
      </div>
      <button className="submit_button" type="submit">
        Adicionar Transação
      </button>
    </form>
  );
}
