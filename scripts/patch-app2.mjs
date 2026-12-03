import fs from 'fs';
let a = fs.readFileSync('src/App.jsx', 'utf8').replace(/\r\n/g, '\n');
if (!a.includes('GlobalLearnersGlobe')) {
  a = a.replace("import FooterPolicies from './FooterPolicies';", "import FooterPolicies from './FooterPolicies';\nimport GlobalLearnersGlobe from './GlobalLearnersGlobe';");
}
if (!a.includes('certAttempts')) {
  const hook = `const [certAttempts, setCertAttempts] = useState({});
  useEffect(() => {
    if (!supabase) return;
    supabase.from('cert_stats').select('cert_id, attempts').then(({ data }) => {
      if (Array.isArray(data)) {
        const m = {};
        data.forEach((r) => { m[r.cert_id] = Number(r.attempts) || 0; });
        setCertAttempts(m);
      }
    }).catch(() => {});
  }, []);
  const bumpCertAttempt = async (id) => {
    if (!id) return;
    setCertAttempts((p) => ({ ...p, [id]: (p[id] || 0) + 1 }));
    if (!supabase) return;
    try { await supabase.rpc('increment_cert_attempts', { p_cert_id: id }); } catch {}
  };
  const isQuizActive = mode === 'practice' || mode === 'exam';`;
  a = a.replace("const isQuizActive = mode === 'practice' || mode === 'exam';", hook);
}
a = a.replace("setMode(chosenMode);\n  };", "if (selectedCert?.id) bumpCertAttempt(selectedCert.id);\n    setMode(chosenMode);\n  };");
if (!a.includes('<GlobalLearnersGlobe />')) {
  a = a.replace("Choose Cert & Start\n                  </button>\n                </div>", "Choose Cert & Start\n                  </button>\n                </div>\n\n                <GlobalLearnersGlobe />");
}
a = a.replace("{cert.examQuestionCount} Qs • {cert.durationMinutes}m\n                            </span>", "{cert.examQuestionCount} Qs • {cert.durationMinutes}m</span>{(certAttempts[cert.id] || 0) > 0 && <span className=\"ml-1.5 text-[10px] font-semibold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-full\">{certAttempts[cert.id].toLocaleString()} attempted</span>}");
fs.writeFileSync('src/App.jsx', a, 'utf8');
console.log('✓ App.jsx patched');
