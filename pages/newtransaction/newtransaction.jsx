import "./newtransaction.scss";
import Title from "../../components/title/title.jsx";
import TransactionForm from "../../components/transactionform/transactionform.jsx";

export default function NewTransaction() {
  return (
    <main className="new_transaction">
      <div className="title_area">
        <Title
          title="Nova Transação"
          subtitle="Adicione uma entrada ou saída de forma fluida"
        />
      </div>
      <div className="form_area">
        <TransactionForm />
      </div>
    </main>
  );
}
