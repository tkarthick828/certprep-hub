export function getOfficialDocLink(cert) {
  const id = String(cert?.id || '').toLowerCase();
  const prov = String(cert?.provider || '').toLowerCase();

  if (prov.includes('anthropic') || id.startsWith('cc')) {
    return { label: 'Anthropic Docs', url: 'https://docs.anthropic.com/en/docs/welcome' };
  }
  if (prov.includes('aws') || /^(saa|dva|sap|dop|scs|aif|aip|clf|mls)-/.test(id)) {
    return { label: 'AWS Documentation', url: 'https://docs.aws.amazon.com/' };
  }
  if (prov.includes('azure') || prov.includes('microsoft') || /^(az|ai|dp|sc)-/.test(id)) {
    return { label: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/azure/' };
  }
  if (prov.includes('google') || id.startsWith('gcp-')) {
    return { label: 'Google Cloud Docs', url: 'https://cloud.google.com/docs' };
  }
  if (prov.includes('salesforce') || id.startsWith('sf-')) {
    return { label: 'Salesforce Help & Trailhead', url: 'https://help.salesforce.com/' };
  }
  if (prov.includes('oracle') || id.startsWith('oci-')) {
    return { label: 'Oracle Cloud Docs', url: 'https://docs.oracle.com/en-us/iaas/Content/home.htm' };
  }
  if (prov.includes('pmi') || id === 'pmp' || id === 'pmi-cpmai') {
    return { label: 'PMI Standards & Resources', url: 'https://www.pmi.org/standards' };
  }
  if (prov.includes('comptia') || id === 'sy0-701') {
    return { label: 'CompTIA Security+ Objectives', url: 'https://www.comptia.org/certifications/security' };
  }
  if (prov.includes('databricks') || id === 'db-genai') {
    return { label: 'Databricks Docs', url: 'https://docs.databricks.com/' };
  }
  if (prov.includes('github') || id === 'gh-300') {
    return { label: 'GitHub Copilot Docs', url: 'https://docs.github.com/en/copilot' };
  }
  if (prov.includes('cncf') || id === 'cka') {
    return { label: 'Kubernetes Docs', url: 'https://kubernetes.io/docs/home/' };
  }
  if (prov.includes('isc2') || id === 'cissp') {
    return { label: 'ISC2 CISSP Exam Outline', url: 'https://www.isc2.org/certifications/cissp' };
  }
  if (prov.includes('cisco') || id === 'ccna') {
    return { label: 'Cisco CCNA Exam Topics', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccna.html' };
  }
  if (prov.includes('isaca') || id === 'cisa' || id === 'cism') {
    return { label: 'ISACA Certification Resources', url: 'https://www.isaca.org/credentialing' };
  }
  return { label: 'Official Vendor Docs', url: 'https://aimockcerts.com/guides/' };
}
