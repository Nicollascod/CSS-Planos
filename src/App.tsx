import "./App.css";

export default function App() {
  return (
    <div className="tabela-precos">
      <div className="plano">
        <h2>Básico</h2>
        <p><strong>R$ 29/mês</strong></p>
        <ul>
          <li>1 usuário</li>
          <li>Suporte básico</li>
        </ul>
        <button>Assinar</button>
      </div>
      <div className="plano">
        <h2>Pro</h2>
        <p><strong>R$ 59/mês</strong></p>
        <ul>
          <li>5 usuários</li>
          <li>Suporte premium</li>
        </ul>
        <button>Assinar</button>
      </div>
    </div>
  );
}

