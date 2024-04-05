import React, { useEffect, useState } from "react";
import "./Equipe.css";
import "../../App.css";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import pe_las from "../../images/las.jpg";
import fs_las from "../../images/fs_las.jpg";
import fs_aero from "../../images/fs_aero.jpg";
import fs_fab from "../../images/fs_fab.jpg";
import fab from "../../images/fab.jpg";
import se from "../../images/se.jpg";
import part from "../../images/reunion-partenaires.jpg";
import stig from "../../images/membres/stig.png";
import error_404 from "../../images/404.jpg";
import Loading from "../../components/loading/Loading";
import { useNavigate } from "react-router-dom";

function Equipe({ base, json }) {
  const { link } = useParams();
  const navigate = useNavigate();

  const [equipes, setEquipes] = useState([]);
  const [equipeInfos, setEquipeInfos] = useState({
    titre: "",
    image: "",
    presentation: "",
    objectifs: "",
    membres: [
      {
        nom: "",
        role: "",
        lien: "",
        image: "",
      },
    ],
  });

  var all_members = [];

  var loaded = false;

  useEffect(() => {
    if (loaded === false) {
      // eslint-disable-next-line
      loaded = true;

      base("Equipes")
        .select({
          maxRecords: 20,
          view: "Grid view",
        })
        .eachPage(function page(records, fetchNextPage) {
          records.forEach(function (record) {
            console.log(record.get("url"), link);
            if (record.get("url") === link) {
              denomination_equipe = record.get("denomination");
              document.title = record.get("page_title") + " - Vinci Eco Drive";
              setEquipeInfos({
                titre: record.get("page_title"),
                url: record.get("url"),
                image: record.get("image") ? record.get("image")[0].url : part,
                contenu: record.get("contenu"),
                presentation: record.get("presentation"),
                objectifs: record.get("objectif"),
                membres: [],
              });
            }
          });
        });

      console.log(equipeInfos);
      // base("Equipes")
      //   .select({
      //     view: "Grid view",
      //   })
      //   .eachPage(
      //     function page(records, fetchNextPage) {
      //       records.forEach(function (record) {
      //         if (
      //           equipes.find((element) => element.titre === record.get("titre"))
      //         ) {
      //           console.log("Element already in array");
      //         } else {
      //           var element = {
      //             titre:
      //               json.langue === "fr"
      //                 ? record.get("titre")
      //                 : record.get("titre_en"),
      //             classe: record.get("classe"),
      //             url: record.get("url"),
      //             contenu:
      //               json.langue === "fr"
      //                 ? record.get("contenu")
      //                 : record.get("contenu_en"),
      //             denomination: record.get("denomination"),
      //           };
      //           setEquipes((equipes) => [...equipes, element]);
      //         }
      //       });
      //       fetchNextPage();
      //     },
      //     function done(err) {
      //       if (err) {
      //         console.error(err);
      //         return;
      //       }
      //     }
      //   );
      // console.log(equipes);

      var denomination_equipe = equipeInfos.denomination_equipe;
      console.log(equipeInfos.url, link);

      base("Membres_NE_PAS_MODIFIER")
        .select({
          maxRecords: 200,
          sort: [
            { field: "Statut", direction: "desc" },
            { field: "Annee", direction: "desc" },
            { field: "Nom", direction: "asc" },
          ],
          view: "Grid view",
        })
        .eachPage(function page(records, fetchNextPage) {
          records.forEach(function (record) {
            setEquipeInfos((equipeInfos) => ({
              ...equipeInfos,
              membres: [
                ...equipeInfos.membres,
                {
                  nom: record.get("Prenom") + " " + record.get("Nom"),
                  role:
                    record.get("Statut") === "lesCdP"
                      ? "Chef de projet"
                      : record.get("Statut") === "DT"
                      ? "Directeur technique"
                      : record.get("Statut"),
                  lien:
                    record.get("Prenom").toLowerCase() +
                    "-" +
                    record.get("Nom").toLowerCase(),
                  image:
                    record.get("image") !== undefined
                      ? record.get("image")[0].url
                      : stig,
                  grade:
                    record.get("Annee") !== undefined
                      ? record.get("Annee")
                      : "A0",
                },
              ],
            }));
          });
          fetchNextPage();
        });

      /
      base("Membres_NE_PAS_MODIFIER")
        .select({
          maxRecords: 250,
          sort: [
            { field: "Statut", direction: "desc" },
            { field: "Annee", direction: "desc" },
            { field: "Nom", direction: "asc" },
          ],
          view: "Grid view",
        })
        .eachPage(function page(records, fetchNextPage) {
          records.forEach(function (record) {
            console.log(record.get("Nom"), record.get("Status"));
            if (denomination_equipe == "Bureau") {
              if (record.get("Statut") == denomination_equipe) {
                setEquipeInfos((equipeInfos) => ({
                  ...equipeInfos,
                  membres: [
                    ...equipeInfos.membres,
                    {
                      nom: record.get("Prenom") + " " + record.get("Nom"),
                      role: "Chef de projet",
                      lien:
                        record.get("Prenom").toLowerCase() +
                        "-" +
                        record.get("Nom").toLowerCase(),
                      image:
                        record.get("image") !== undefined
                          ? record.get("image")[0].url
                          : stig,
                      grade:
                        record.get("Annee") !== undefined
                          ? record.get("Annee")
                          : "A0",
                    },
                  ],
                }));
              }
            } else {
              if (record.get("Technical_Team") === denomination_equipe) {
                setEquipeInfos((equipeInfos) => ({
                  ...equipeInfos,
                  membres: [
                    ...equipeInfos.membres,
                    {
                      nom: record.get("Prenom") + " " + record.get("Nom"),
                      role:
                        record.get("Statut") === "lesCdP"
                          ? "Chef de projet"
                          : record.get("Statut") === "DT"
                          ? "Directeur technique"
                          : record.get("Statut"),
                      lien:
                        record.get("Prenom").toLowerCase() +
                        "-" +
                        record.get("Nom").toLowerCase(),
                      image:
                        record.get("image") !== undefined
                          ? record.get("image")[0].url
                          : stig,
                      grade:
                        record.get("Annee") !== undefined
                          ? record.get("Annee")
                          : "A0",
                    },
                  ],
                }));
              }
              // console.log(
              //   record.get("Administrative_Team").includes(denomination_equipe),
              //   denomination_equipe
              // );
              else if (
                record.get("Administrative_Team").includes(denomination_equipe)
              ) {
                setEquipeInfos((equipeInfos) => ({
                  ...equipeInfos,
                  membres: [
                    ...equipeInfos.membres,
                    {
                      nom: record.get("Prenom") + " " + record.get("Nom"),
                      role:
                        record.get("Statut") === "lesCdP"
                          ? "Chef de projet"
                          : record.get("Statut") === "DT"
                          ? "Directeur technique"
                          : record.get("Statut"),
                      lien:
                        record.get("Prenom").toLowerCase() +
                        "-" +
                        record.get("Nom").toLowerCase(),
                      image:
                        record.get("image") !== undefined
                          ? record.get("image")[0].url
                          : stig,
                      grade:
                        record.get("Annee") !== undefined
                          ? record.get("Annee")
                          : "A0",
                    },
                  ],
                }));
              }
            }
          });
          fetchNextPage();
        });
    }
*/
    }

    if (equipeInfos.url == link) {
      console.log("Equipe trouvée same");
      //navigate("/");
      setEquipeInfos({
        titre: "Équipe non trouvée",
        image: error_404,
        presentation: "L'équipe n'a pas été trouvée",
        objectifs: "",
        membres: [],
      });
    }
  }, [link, base]);

  for (let member of equipeInfos.membres) {
    all_members.push(
      <Link to={"/contact/" + member.lien}>
        <div className="member-card">
          <img src={member.image} alt={member.nom}></img>
          <p className="member-name">{member.nom}</p>
          {/* 
          <p className="member-role">
          {member.role} {member.grade}
          </p>
        */}
        </div>
      </Link>
    );
  }

  console.log(equipeInfos);

  return (
    <div className="Equipes">
      <div className="div-info equipe-div-img">
        <img
          className="equipe-actu-img"
          alt={equipeInfos.url}
          src={equipeInfos.image}
        ></img>
      </div>
      <div className="div-info shadow">
        <span>Presentation</span>
        <br></br>
        <h1>{equipeInfos.titre}</h1>
        <p>
          <ReactMarkdown>{equipeInfos.presentation}</ReactMarkdown>
        </p>
      </div>
      {equipeInfos.objectifs !== "" && (
        <div className="div-info">
          <span>Objectifs</span>
          <br></br>
          <h1>Objectifs</h1>
          <p>
            <ReactMarkdown>{equipeInfos.objectifs}</ReactMarkdown>
          </p>
        </div>
      )}
      {equipeInfos.membres.length === 0 && <Loading />}
      {equipeInfos.membres.length > 0 && (
        <div className="div-info">
          <span>Membres</span>
          <br></br>
          <h1>Membres</h1>
          <div className="member-cards">{all_members}</div>
        </div>
      )}
    </div>
  );
}

export default Equipe;
