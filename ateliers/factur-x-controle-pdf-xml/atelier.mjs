// Einvoi • Atelier pédagogique reproductible, Node 22+, sans dépendances.
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
const url="https://static.data.gouv.fr/resources/jeu-de-tests-factur-x-1-09-2-tva-montants-doublons-et-coherence-pdf-xml/20260822-132030/einvoi-factur-x-coherence-cases-2026-v1.json";
const bytes=process.argv[2]?await readFile(process.argv[2]):await (async()=>{
 const r=await fetch(url,{redirect:"error",signal:AbortSignal.timeout(15000)});
 assert.equal(r.status,200);return Buffer.from(await r.arrayBuffer())
})();
assert.equal(createHash("sha256").update(bytes).digest("hex"),"3c353e4b3ea6dc472e190a4b76b3ce606a7864485618dd19740f558185a8650a","Fichier v1 différent : vérifier sa provenance.");
const tests=JSON.parse(bytes.toString("utf8"));
assert.equal(new Set(tests.map(t=>t.case_id)).size,tests.length);
const divergence=tests.filter(t=>t.expected_status==="PDF_XML_MISMATCH");
console.log({cas:tests.length,ecartsAttendus:divergence.length,ecartsRetrouves:divergence.filter(t=>t.observed_status===t.expected_status).length});
for(const t of divergence) console.log(t.case_id,t.scenario,t.observed_status,t.test_outcome);
console.log("Lecture de résultats synthétiques publiés. Ni réexécution du moteur ni taux d’erreur du marché.");
