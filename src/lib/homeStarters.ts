import workflow from '../../shared/workflows.json';

// The three suggestions on an empty chat. Starters for plugins the person has connected come first, so an
// "Email → …" suggestion only appears once Gmail is connected; general starters fill the rest. The seed changes
// with every new chat, so the set rotates instead of always showing the same three.
export type HomeStarter = { label: string; prompt: string; plugin?: string; icon?: string };
type Connected = { name: string; catalogId?: string; enabled: boolean };

const pluginStarters: Record<string, { label: string; prompt: string }[]> = {
  gmail: workflow.starters,
  'google-drive': [{ label: 'Drive → cari & ringkas file', prompt: 'Search Google Drive for files about a topic I will name, then summarize the contents with links. Ask me for the topic first.' }],
  'google-calendar': [{ label: 'Kalender → agenda minggu ini', prompt: 'Check my Google Calendar for this week and summarize my schedule, conflicts, and free time.' }],
  'google-docs': [{ label: 'Docs → susun dokumen baru', prompt: 'Help me draft a new document in Google Docs. Ask me for the title and key points first, then create a draft.' }],
  'google-sheets': [{ label: 'Sheets → analisis data tabel', prompt: 'Read a Google Sheets spreadsheet I will name and summarize its key findings. Ask me for the file first.' }],
  github: [{ label: 'GitHub → ringkas PR & issue', prompt: 'Summarize open pull requests and issues in a GitHub repository I will name. Ask me for the repository first.' }],
  notion: [{ label: 'Notion → cari catatan', prompt: 'Search Notion for notes about a topic I will name and summarize them. Ask me for the topic first.' }],
};

export const generalStarters: HomeStarter[] = [
  { label: 'Ringkas teks panjang', prompt: 'Summarize the following text into key points, decisions, and next steps:\n\n', icon: 'page' },
  { label: 'Tulis email yang rapi', prompt: 'Help me write a polite, clear email. Ask me for the recipient, purpose, and key points first.', icon: 'edit' },
  { label: 'Susun rencana minggu ini', prompt: 'Help me plan this week\'s work with clear priorities. Ask me for my task list first.', icon: 'clock' },
  { label: 'Jelaskan topik dengan sederhana', prompt: 'Explain the following topic in simple language with everyday examples: ', icon: 'bulb' },
  { label: 'Tinjau dan perbaiki kode', prompt: 'Review the following code, explain possible bugs, and suggest fixes:\n\n', icon: 'terminal' },
  { label: 'Ide konten media sosial', prompt: 'Give me 5 social media content ideas for the following topic, with short captions: ', icon: 'comment' },
];

function shuffled<T>(items: T[], seed: number): T[] {
  const out = [...items];
  let s = (seed >>> 0) || 1;
  for (let i = out.length - 1; i > 0; i--) { s = (s * 1664525 + 1013904223) >>> 0; const j = s % (i + 1); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

export function pickStarters(connected: Connected[], seed: number, count = 3): HomeStarter[] {
  const fromPlugins = connected.filter(p => p.enabled && p.catalogId && pluginStarters[p.catalogId])
    .flatMap(p => pluginStarters[p.catalogId!].map(s => ({ label: s.label, prompt: '@' + p.name + ' ' + s.prompt, plugin: p.catalogId })));
  const plugins = shuffled(fromPlugins, seed).slice(0, Math.min(2, count));
  return [...plugins, ...shuffled(generalStarters, seed + 1).slice(0, count - plugins.length)];
}
