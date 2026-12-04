import "./Main.css"; // ou o nome do arquivo CSS que você estiver usando
import minhaFoto from "../assets/imgs/eueueue.jpg";

function Main() {
  return (
    <main className="main-content">
      <div className="card">
        <img className="img-myself" src={minhaFoto} alt="Perfil" />
        <div className="info">
        <p className="nome">Marina Navas</p>
        <p className="outros"> Desenvolvedora front-end, 15 anos, aluna do (goat) luan no senai</p>
        </div>
      </div>
    </main>
  );
}

export default Main;