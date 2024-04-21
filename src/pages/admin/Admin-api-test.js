import "../../App.css";
import "./Admin.css";
import sha256 from "crypto-js/sha256";
import React from "react";
import { Link } from "react-router-dom";

function Admin({ base }) {
  document.title = "Admin - Vinci Eco Drive";

  const [members, setMembers] = React.useState([]);
  const all_members = [];

  React.useEffect(() => {
    base("Membres_NE_PAS_MODIFIER")
      .select({
        maxRecords: 10,
      })
      .all()
      .then((records) => {
        setMembers(records);
      });
  }, [base]);

  for (let member of members) {
    //if (member.fields.Statut === "Membre") continue;
    //if (member.fields.Calculation !== "CHOUKROUN Nathan") continue;
    //if (member.fields.Statut !== "DT") continue;
    if (member.fields.image === undefined) {
      member.fields.image = [
        {
          url: "https://cdn.discordapp.com/attachments/882520398398005032/882520429103241482/unknown.png",
        },
      ];
    }
    console.log(member.fields.image[0].url);
    all_members.push(
      <p className="member-name">
        {member.fields.Calculation}
        <img src={member.fields.image[0].url} />
      </p>
    );
  }

  console.log(members);

  setTimeout(() => {
    if (sessionStorage.getItem("bsfur") === sha256("dupeR").toString()) {
      window.location.href = "../connected";
      document.getElementById("message2").textContent = "Vous êtes connecté";
    }
  }, 10);

  async function verifyAdmin() {
    var pseudo2 = document.getElementById("pseudo2").value;
    var mdp2 = document.getElementById("mdp2").value;

    const records = await base("admins")
      .select({
        filterByFormula: `SEARCH("${pseudo2}",{pseudo} & "")`,
      })
      .all();

    if (sha256(mdp2).toString() === records[0].fields.mdp) {
      sessionStorage.setItem("bsfur", sha256("dupeR").toString());
      sessionStorage.setItem("eltx", pseudo2);
      window.location.href = "../connected";
    } else {
      document.getElementById("message2").textContent =
        "Erreur lors de la connexion. Veuillez réessayer";
      document.getElementById("pseudo2").value = "";
      document.getElementById("mdp2").value = "";
    }
  }

  return (
    <div className="App withpad grid admin">
      <div className="div-admin" id="connexion">
        <p className="title-admin" id="message2">
          Connexion
        </p>
        <div>Membres</div>
        <div className="member-cards">{all_members}</div>
        <p id="pseudo22">
          <input placeholder="monpseudo" id="pseudo2"></input>
          <label>Pseudo</label>
        </p>
        <p id="mdp22">
          <input placeholder="motdepasse" id="mdp2" type="password"></input>
          <label>Mot de passe</label>
        </p>
        <p id="btn2">
          <button className="btn-admin" onClick={() => verifyAdmin()}>
            Connecter
          </button>
        </p>
      </div>
    </div>
  );
}

export default Admin;
