import React from "react";
import { Link } from "react-router-dom";
import "../../App.css";
import { useEffect, useState } from "react";
import Loading from "../../components/loading/Loading";

export default function TeamCards({ base, json, equipe }) {
  return (
    <Link to={"/equipe/" + equipe.url}>
      <div className="equipe">
        <div className={"equipe-img " + equipe.classe}></div>
        <div className="equipe-ctn">
          <div className="equipe-title border-left-red">
            {json.team} {equipe.titre}
          </div>
          {equipe.contenu}
        </div>
      </div>
    </Link>
  );
}
