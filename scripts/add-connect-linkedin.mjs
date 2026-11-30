import fs from 'fs';

const filePath = 'src/ProfileTab.jsx';
let src = fs.readFileSync(filePath, 'utf8');

// 1. Add linkingLinkedIn state after savingProfile state
if (!src.includes('linkingLinkedIn')) {
  src = src.replace(
    'const [savingProfile, setSavingProfile] = useState(false);',
    `const [savingProfile, setSavingProfile] = useState(false);
  const [linkingLinkedIn, setLinkingLinkedIn] = useState(false);`
  );
}

// 2. Add handleConnectLinkedIn helper right after handleSaveProfile
if (!src.includes('handleConnectLinkedIn')) {
  src = src.replace(
    `    setSavingProfile(false);
    if (error) {
      setProfileMsg({ type: 'error', text: error.message });
    } else {
      setProfileMsg({ type: 'success', text: 'Profile details updated successfully.' });
    }
  };`,
    `    setSavingProfile(false);
    if (error) {
      setProfileMsg({ type: 'error', text: error.message });
    } else {
      setProfileMsg({ type: 'success', text: 'Profile details updated successfully.' });
    }
  };

  const handleConnectLinkedIn = async () => {
    if (!supabase) return;
    setLinkingLinkedIn(true);
    setProfileMsg({ type: '', text: '' });

    try {
      const { error } = await supabase.auth.linkIdentity({
        provider: 'linkedin_oidc',
        options: { redirectTo: window.location.origin },
      });
      if (error) {
        setProfileMsg({
          type: 'error',
          text: \`LinkedIn OAuth: \${error.message}. You can also paste your LinkedIn Profile URL below and click Save Profile.\`,
        });
      }
    } catch (err) {
      setProfileMsg({
        type: 'error',
        text: err?.message || 'Unable to start LinkedIn connection. Paste your LinkedIn URL below and click Save Profile.',
      });
    } finally {
      setLinkingLinkedIn(false);
    }
  };`
  );
}

// 3. Add "View LinkedIn" chip next to "View Credly Profile" when linkedinUrl is present
if (!src.includes('View LinkedIn')) {
  src = src.replace(
    `        {credlyProfileUrl && (
          <a
            href={credlyProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold transition"
          >
            <Award className="w-3.5 h-3.5 text-amber-700" />
            View Credly Profile
            <ExternalLink className="w-3 h-3" />
          </a>
        )}`,
    `        <div className="flex flex-wrap items-center gap-2">
          {credlyProfileUrl && (
            <a
              href={credlyProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold transition"
            >
              <Award className="w-3.5 h-3.5 text-amber-700" />
              View Credly Profile
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs font-semibold transition"
            >
              <LinkIcon className="w-3.5 h-3.5 text-sky-700" />
              View LinkedIn
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>`
  );
}

// 4. Add "Connect with LinkedIn" button above LinkedIn Profile URL input
if (!src.includes('Connect with LinkedIn')) {
  src = src.replace(
    `          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              LinkedIn Profile URL
            </label>`,
    `          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <label className="block text-xs font-medium text-stone-700">
                LinkedIn Profile URL
              </label>
              <button
                type="button"
                onClick={handleConnectLinkedIn}
                disabled={linkingLinkedIn}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-[11px] font-semibold transition disabled:opacity-50 cursor-pointer"
              >
                <LinkIcon className="w-3 h-3" />
                {linkingLinkedIn ? 'Connecting...' : 'Connect with LinkedIn'}
              </button>
            </div>`
  );
}

fs.writeFileSync(filePath, src, 'utf8');
console.log('✓ Added Connect with LinkedIn button and View LinkedIn badge to src/ProfileTab.jsx');
