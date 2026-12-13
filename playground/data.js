export const rooms = {
  starred: [
    { id: 'g', name: 'general', kind: 'channel', unread: 0 },
    { id: 'p', name: 'product-design', kind: 'channel', unread: 4, active: true },
  ],
  channels: [
    { id: 'e', name: 'engineering', kind: 'channel', unread: 12, mentions: 2 },
    { id: 'h', name: 'hr-private', kind: 'private' },
    { id: 'o', name: 'offtopic', kind: 'channel', muted: true, unread: 31 },
  ],
  direct: [
    { id: 'a', name: 'Alice Aydin', kind: 'dm', status: 'online', preview: 'Toplantı notlarını paylaştım', time: '12:36', unread: 2 },
    { id: 'b', name: 'Bob Bulut', kind: 'dm', status: 'away', preview: 'Tamamdır, yarın bakarız', time: '11:02' },
    { id: 'c', name: 'Cem Kaya', kind: 'dm', status: 'busy', preview: 'Dosyayı gönderdim', time: 'Dün' },
    { id: 'd', name: 'Deniz Ak', kind: 'dm', status: 'offline', preview: 'Teşekkürler!', time: 'Pzt' },
  ],
};
export const workspaces = [
  { id: 'w1', label: 'Ecolarium', unread: 3 },
  { id: 'w2', label: 'Acme Corp', unread: 0 },
  { id: 'w3', label: 'Partner', unread: 7, mentions: 1 },
];
export const switcherResults = [
  { id: '1', name: 'product-design', hint: 'Kanal', unread: 4 },
  { id: '2', name: 'Alice Aydin', hint: 'Doğrudan', status: 'online' },
  { id: '3', name: 'engineering', hint: 'Kanal', unread: 12 },
];
export const members = [
  { name: 'Alice Aydin', status: 'online', role: 'Yönetici', subtitle: 'alice@ecolarium.io' },
  { name: 'Bob Bulut', status: 'away', subtitle: 'bob@ecolarium.io' },
  { name: 'Cem Kaya', status: 'busy', subtitle: 'cem@ecolarium.io' },
  { name: 'Deniz Ak', status: 'offline', subtitle: 'deniz@ecolarium.io' },
];
