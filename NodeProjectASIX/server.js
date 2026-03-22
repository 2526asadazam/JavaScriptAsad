const express = require("express");

const app = express();
const PORT = 3000;

// permet rebre JSON
app.use(express.json());

// servir fitxers estàtics (HTML, JS, CSS)
app.use(express.static("public"));


// endpoint d'exemple
app.post("/convert", (req, res) => {
  const { data } = req.body;

  const result = data.toUpperCase(); // prova simple
  res.json({ result });
});

//=================funció a completar===========================================
app.post("/convertTOXMl", (req, res) => {
  const { data } = req.body;
  let textRebut = '{"key1":value1,"key2":value2,""key3":value3}';
 
  // A data esperem un text similar al de dalt
  textRebut = data;
 
  // Netegem l'string per treballar millor
  textRebut = textRebut.replace("{", ""); // eliminem la clau d'obertura
  textRebut = textRebut.replace("}", ""); // eliminem la clau de tancament
  textRebut = textRebut.replace(/"/g, ""); // eliminem totes les cometes
   
  let keyvalues = [];
  keyvalues = textRebut.split(","); // separem els elements per la coma
 
  let keys = [];
  let values = [];
 
  for(let i = 0; i < keyvalues.length; i++)
  {
      let temp = keyvalues[i].split(":"); // separem clau de valor pel :
      keys.push(temp[0].trim()); // guardem la key netejant espais
      values.push(temp[1].trim()); // guardem el value netejant espais
  }


  let xml = "";
  xml += "<arrel>"; // etiqueta d'inici
 
  for(let i = 0; i < keys.length; i++)
  {
      // Construïm l'estructura <clau>valor</clau> [cite: 102]
      xml += keys[i] + ">";       // ja tenies el "<" a fora, afegim nom i tanquem tag inicial
      xml += values[i];           // afegim el contingut
      xml += "</" + keys[i] + ">"; // afegim el tag de tancament
  }
 
  xml += "</arrel>"; // etiqueta final
 
  console.log(xml);
  let result = xml; // guardem el resultat final per enviar


  res.json({ result });
});


app.listen(PORT, () => {
  console.log(`Servidor a http://localhost:${PORT}`);
});
