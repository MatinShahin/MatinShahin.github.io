{
const root=document.documentElement;
const tb=document.getElementById('theme');
if(tb)tb.addEventListener('click',()=>{const n=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=n;try{localStorage.setItem('ms-theme',n)}catch(e){}});

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// type, year, title, authors, venue, impact factor, doi
const pubs=[
 ["j",2025,"Pore-scale insights into salinity-driven foam stability and conformance control in heterogeneous porous media","Molaei, A.H., Shahin, M., & Simjoo, M.","Scientific Reports, 16, 3725","4.9","10.1038/s41598-025-33771-4"],
 ["j",2025,"Potential applications of innovative AI-based tools in hydrogen energy development: Leveraging large language model technologies","Shahin, M., & Simjoo, M.","International Journal of Hydrogen Energy, 102, 918–936","9.2","10.1016/j.ijhydene.2025.01.066"],
 ["j",2025,"Repurposing abandoned oil and gas wells for geothermal energy extraction: A review of concepts, challenges, and opportunities","Ojaghi, H., Shahin, M., Simjoo, M., & Chahardowli, M.","Applied Energy, 401, 126816","12.2","10.1016/j.apenergy.2025.126816"],
 ["j",2025,"New connectionist tools for prediction of CO₂ diffusion coefficient in brine at high pressure and temperature: Implications for CO₂ sequestration in deep saline aquifers","Kouhi, M.M., Kahzadvand, K., Shahin, M., & Shafiei, A.","Fuel, 384, 134000","7.8","10.1016/j.fuel.2024.134000"],
 ["j",2025,"Underground hydrogen storage: An essential step to achieving net-zero carbon goals","Shahin, M., & Simjoo, M.","Petroleum Research","","10.22078/pr.2024.5447.3423"],
 ["j",2025,"Review of the technical and economic aspects of extracting geothermal energy using abandoned oil and gas wells","Ojaghi, H., Shahin, M., Simjoo, M., & Chahardowli, M.","Journal of Renewable and New Energy","",""],
 ["c",2026,"An open-source Subsurface Storage RiskScore (SSR) platform: A unified framework for comparative risk and uncertainty assessment of underground hydrogen and carbon dioxide storage","Shahin, M., & Simjoo, M.","2nd Iran InterPore Chapter Conference on Porous Media, Tehran","",""],
 ["c",2026,"Physics-informed graph learning for predicting CO₂ phase configuration and relative permeability in digital rock pore networks","Tabrizipour, B., Zeighami, A., Shahin, M., & Rostami, K.","2nd Iran InterPore Chapter Conference on Porous Media, Tehran","",""],
 ["c",2026,"Data-driven and interpretable modeling of interfacial tension in hydrogen/cushion gas–brine systems for underground hydrogen storage","Majd Teymouri, H., Shahin, M., Khosravi, R., & Simjoo, M.","2nd Iran InterPore Chapter Conference on Porous Media, Tehran","",""],
 ["c",2025,"From data to decisions: Machine learning-driven screening for enhanced oil recovery","Shahin, M., & Simjoo, M.","IV International Scientific and Technical Conference “Chemical Enhanced Oil Recovery Methods”, Kazan, Russia","",""],
 ["c",2024,"Leveraging large language models and generative AI in pore-scale modeling for enhanced hydrogen and carbon storage","Shahin, M., & Simjoo, M.","1st Iran InterPore Conference, Tehran · poster","",""],
 ["c",2024,"A review study on lithium extraction from geothermal brine reservoirs","Ojaghi, H., Shahin, M., & Simjoo, M.","1st Iran InterPore Conference, Tehran · poster","",""],
 ["c",2024,"Effect of salinity on foam flow behavior for conformance control in gas-based injection processes: A micro-scale study","Molaei, A., Simjoo, M., & Shahin, M.","1st Iran InterPore Conference, Tehran · oral presentation","",""],
 ["c",2023,"Predictive data analytics application for production optimization in oil reservoirs","Shahin, M., Simjoo, M., & Chahardowli, M.","International Conference of AI, Data Science and Digital Transformation in the Oil and Gas Industry, Tehran · poster","",""],
 ["c",2023,"Geothermal energy extraction using abandoned oil and gas wells: Techno-economic review","Ojaghi, H., Simjoo, M., Shahin, M., & Chahardowli, M.","12th International Chemical Engineering Congress & Exhibition (IChEC 2023) · poster","",""],
 ["c",2020,"Prediction of minimum miscibility pressure during CO₂ injection in an oil reservoir using neural network","Shahin, M., & Zarenemati, P.","First National Conference on Data Mining in Earth Sciences · oral presentation","",""]
];
const list=document.getElementById('pubs');
if(list){
  const only=list.dataset.only;
  const bold=a=>esc(a).replace('Shahin, M.','<b>Shahin, M.</b>');
  const render=f=>{list.innerHTML=pubs.filter(p=>(only?p[0]===only:(f==='all'||p[0]===f))).sort((x,y)=>y[1]-x[1]||(x[0]===y[0]?0:x[0]==='j'?-1:1)).map(([k,y,t,a,v,i,d])=>`<li class="pub"><div class="yr">${y}</div><div><div class="t">${esc(t)}</div><div class="a">${bold(a)}</div><div class="v"><i>${esc(v)}</i>${i?`<span class="if">IF ${esc(i)}</span>`:''}${d?`<a href="https://doi.org/${esc(d)}">doi:${esc(d)}</a>`:''}</div></div></li>`).join('')};
  render('all');
  document.querySelectorAll('.ptabs button[data-f]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.ptabs button[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));render(b.dataset.f)}));
}
}
