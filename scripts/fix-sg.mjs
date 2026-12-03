import fs from 'fs';
let s = fs.readFileSync('src/StudyGuidesTab.jsx', 'utf8');
s = s.replace(" }, []); | 'recap'", " }, []);");
fs.writeFileSync('src/StudyGuidesTab.jsx', s, 'utf8');
