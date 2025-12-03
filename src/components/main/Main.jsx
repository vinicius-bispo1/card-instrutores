import { useState } from "react";
import s from "./main.module.scss";

const Main = () => {
  const [nome, setNome] = useState("");
  const [imagem, setImagem] = useState("");
  const [linkedIn, setLinkedIn] = useState("");
  const [instrutores, setInstrutores] = useState([]);

  //dados dos instrutores estãocomentados ao final
  const submeterForm = (e) => {
    e.preventDefault();

    const instrutoresObj = {
      nome: nome,
      imagem: imagem,
      linkedIn: linkedIn,
    };

    setInstrutores([...instrutores, instrutoresObj]);
    setNome("");
    setImagem("");
    setLinkedIn("");
  };

  return (
    <main className={s.main}>
      <form onSubmit={submeterForm}>
        <h2>Cadastre um instrutor</h2>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          type="text"
          placeholder="Imagem"
          value={imagem}
          onChange={(e) => setImagem(e.target.value)}
        />
        <input
          type="text"
          placeholder="LinkedIn"
          value={linkedIn}
          onChange={(e) => setLinkedIn(e.target.value)}
        />
        <button type="submit">Cadastrar</button>
      </form>

      <section className={s.section}>
        {instrutores.map((instrutor) => (
          <div>
            <img src={instrutor.imagem} alt={`Imagem de ${instrutor.nome}`} />
            <h2>Nome: {instrutor.nome}</h2>
            <p>Linkedin: {instrutor.linkedIn}</p>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Main;

// Nome: Jeferson Santos
// Imagem: https://avatars.githubusercontent.com/u/133176621?v=4
// LinkedIn: https://www.linkedin.com/in/jeferson-santos-devfe/

// Nome: Vinicius Bispo
// Imagem: https://media.licdn.com/dms/image/v2/D4D03AQG3oBJQaH7CVQ/profile-displayphoto-scale_200_200/B4DZkWr0P2H0AY-/0/1757022209620?e=1766016000&v=beta&t=00NzFoltGgCicR3RghkKAGsAZ1e4SXryYqY3-x0gPjA
// LinkedIn: https://www.linkedin.com/in/vinicius-bispo-dev/

// Nome: Fernanda Corrêa
// Imagem: https://media.licdn.com/dms/image/v2/D4E03AQGynP3KNRbEFA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1683681331971?e=1766016000&v=beta&t=o5Qxw5rwylJSsFnNZLKe3GOmrq1DeWyDpfeD0Nu92Ys
// LinkedIn: https://www.linkedin.com/in/fernandacorr%C3%AAa/

// Nome: Karynne Moreira
// Imagem: https://media.licdn.com/dms/image/v2/D4D03AQE_-6e-okrwZQ/profile-displayphoto-scale_200_200/B4DZk6fAEcJAAY-/0/1757622830087?e=1766016000&v=beta&t=vf2BShYRnbKZ1kqdU6xTDat0rJdzDza2p_TWfmkf3I8
// LinkedIn: https://www.linkedin.com/in/karynne-moreira-4865905a/

// Nome: Carol Oliveira
// Imagem: https://media.licdn.com/dms/image/v2/D5603AQEwlAokYhFvGA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1701448559144?e=1766016000&v=beta&t=eKLwlxhcrOWpu5ESxiL9v-RIODqJLZXbKPWMKxj32rI
// LinkedIn: https://www.linkedin.com/in/maria-carolina-oliveira-tech/

// Nome: Stéfany Farias
// Imagem: https://media.licdn.com/dms/image/v2/D4D03AQEdFXqd9JSu_g/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1719495201803?e=1766016000&v=beta&t=xFjgCtHV8Z7RibkEEwokIcZbCjQxyMvGtuhS--mSAqs
// LinkedIn: https://www.linkedin.com/in/stefanyfarias/

// Nome: Kleber Matos
// Imagem: https://media.licdn.com/dms/image/v2/D4D03AQEyGPX7YZ3Rww/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1724975823868?e=1766016000&v=beta&t=bVChJoMLcO4IyG6595g8-KgpwU7mj2uQQgHCx55818I
// LinkedIn: https://www.linkedin.com/in/kleber-matos/
