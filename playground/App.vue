<template>
  <div v-if="view === 'gallery'" class="pg-gallery yc-root">
    <section class="pg-card"><h3>Room items</h3><div class="yc-side" style="padding: 8px">
      <y-chat-room-item name="product-design" kind="channel" active :unread="4" />
      <y-chat-room-item name="engineering" kind="channel" :unread="12" :mentions="2" />
      <y-chat-room-item name="hr-private" kind="private" />
      <y-chat-room-item name="offtopic" kind="channel" muted :unread="31" />
      <y-chat-room-item v-for="r in rooms.direct" :key="r.id" v-bind="r" />
    </div></section>
    <section class="pg-card"><h3>Avatars / presence / badges</h3><div style="display:flex;gap:12px;padding:12px;align-items:center;flex-wrap:wrap">
      <y-chat-avatar v-for="s in ['xs','sm','md','lg','xl']" :key="s" name="Alice Aydin" :size="s" status="online" />
      <y-chat-avatar name="Bob Bulut" shape="circle" status="busy" size="lg" />
      <y-chat-badge :count="3" /><y-chat-badge :count="120" tone="mention" /><y-chat-badge :count="5" tone="muted" /><y-chat-badge dot />
    </div></section>
    <section class="pg-card"><h3>Attachments</h3><div style="padding:0 20px 12px">
      <y-chat-file-card name="Q4-rapor.pdf" meta="Dosya · 2,4 MB"><template #actions><y-chat-icon-button icon="yi yi-download" label="Download" /></template></y-chat-file-card><br />
      <y-chat-link-card href="https://yartu.io" site="yartu.io" title="Yartu Suite" description="E-posta, takvim, depolama ve sohbet tek yerde." /><br />
      <y-chat-media-tile :src="img" label="preview" caption="ekran.png" />
      <y-chat-meeting-card title="Haftalık toplantı" state="live" meta="4 katılımcı"><template #actions><button class="yc-comp__send" style="padding:0 14px;font-size:13px;font-weight:700">Katıl</button></template></y-chat-meeting-card>
    </div></section>
    <section class="pg-card"><h3>Events / dividers</h3><div role="list">
      <y-chat-divider label="Bugün" /><y-chat-divider label="Yeni mesajlar" variant="new" />
      <y-chat-event-row variant="join" time="09:12"><b>Cem Kaya</b> kanala katıldı</y-chat-event-row>
      <y-chat-event-row variant="video" time="10:01">Görüntülü arama başladı</y-chat-event-row>
      <y-chat-event-row variant="missed-call" time="10:05">Cevapsız arama</y-chat-event-row>
      <y-chat-event-row variant="call" time="10:20" meta="12 dk">Arama bitti</y-chat-event-row>
    </div></section>
    <section class="pg-card"><h3>Calls</h3><div style="display:grid;gap:12px;padding:12px;background:#334">
      <y-chat-call-card name="Alice Aydin" state="incoming"><button class="yc-call__btn yc-call__btn--decline" aria-label="Decline"><i class="yi yi-phone"></i></button><button class="yc-call__btn" aria-label="Accept"><i class="yi yi-phone"></i></button></y-chat-call-card>
      <y-chat-call-card name="Bob Bulut" state="active" meta="04:12" />
      <y-chat-call-card name="Durum calling" state="calling" />
      <y-chat-call-card name="Durum ringing" state="ringing" />
      <y-chat-call-card name="Durum connecting" state="connecting" />
      <y-chat-call-card name="Durum ended" state="ended" />
      <y-chat-call-card name="Durum missed" state="missed" />
      <y-chat-call-card name="Durum declined" state="declined" />
      <y-chat-call-card name="Durum busy" state="busy" />
      <y-chat-call-card name="Durum failed" state="failed" />
      <y-chat-call-bar duration="04:12" :participants="3" participants-label="3 participants">
        <y-chat-icon-button class="yc-btn--off" icon="yi yi-mic" label="Unmute" />
        <y-chat-icon-button icon="yi yi-video" label="Turn camera off" />
        <y-chat-icon-button icon="yi yi-monitor" label="Share screen" />
        <y-chat-icon-button class="yc-btn--decline" icon="yi yi-phone" label="Leave" />
      </y-chat-call-bar>
      <y-chat-call-mini name="Alice Aydin" duration="04:12"><template #video><div style="height:100%;background:#556"></div></template><y-chat-icon-button icon="yi yi-mic" label="Mute" /><y-chat-icon-button icon="yi yi-phone" label="Leave" /></y-chat-call-mini>
      <div dir="rtl"><y-chat-call-mini name="علي" duration="04:12"><template #video><div style="height:100%;background:#556"></div></template><y-chat-icon-button class="yc-btn--off" icon="yi yi-mic" label="Unmute" /></y-chat-call-mini></div>
      <div style="display:flex;gap:12px;align-items:center;color:#fff"><span style="font-size:18px"><y-chat-call-glyph /></span><span style="font-size:44px"><y-chat-call-glyph /></span></div>
    </div></section>
    <section class="pg-card"><h3>Empty state</h3><div><y-chat-empty-state title="Bir sohbet seçin" description="Listeden bir sohbet seçin ya da yenisini başlatın."><button class="yc-comp__send" style="padding:0 14px;font-size:13px;font-weight:700">Yeni sohbet</button></y-chat-empty-state></div></section>
    <section class="pg-card"><h3>Members</h3><div><y-chat-member-row v-for="m in members" :key="m.name" v-bind="m" /></div></section>
    <section class="pg-card"><h3>Bottom tabs</h3><div><y-chat-bottom-tabs v-model="tab" :tabs="bottomTabs" /></div></section>
  </div>

  <div v-else-if="view === 'states'" class="pg-gallery yc-root">
    <section class="pg-card"><h3>Message states</h3><div role="log">
      <y-chat-message author="Alice Aydin" time="14:02" seed="alice">Tasarım kararlarını toplantı notuna ekledim.</y-chat-message>
      <y-chat-message author="Bob Bulut" time="14:03" seed="bob" state="sending">Dosyayı şimdi yüklüyorum, birkaç saniye sürer.</y-chat-message>
      <y-chat-message author="Bob Bulut" time="14:04" seed="bob" state="failed">Bu mesaj ağ hatası yüzünden gönderilemedi.<template #state><button class="yc-msg__link">Yeniden dene</button><button class="yc-msg__link yc-msg__link--danger">Sil</button></template></y-chat-message>
      <y-chat-message author="Alice Aydin" time="14:05" seed="alice" deleted />
      <y-chat-message author="Alice Aydin" time="14:06" seed="alice" edited>Toplantı saati 15:30 olarak güncellendi.</y-chat-message>
    </div></section>
    <section class="pg-card"><h3>Banners</h3><div>
      <y-chat-banner tone="warn">Bağlantı kesildi. Yeniden bağlanılıyor…</y-chat-banner>
      <y-chat-banner tone="error">Sunucuya ulaşılamıyor.<template #actions><button class="yc-msg__link" style="color:rgb(var(--yc-accent));font-weight:700;background:none;border:0;padding:0 8px;cursor:pointer">Yeniden dene</button></template></y-chat-banner>
      <y-chat-banner tone="ok">Bağlantı yeniden kuruldu.</y-chat-banner>
      <y-chat-banner tone="info">Çevrimdışı çalışıyorsun. Mesajlar bağlantı gelince gönderilir.</y-chat-banner>
    </div></section>
    <section class="pg-card"><h3>Uploads</h3><div style="display:grid;gap:8px;padding:12px">
      <y-chat-upload-item name="Q4-rapor.pdf" caption="2,4 MB · %62" :progress="62"><template #actions><y-chat-icon-button icon="yi yi-close" label="Cancel" /></template></y-chat-upload-item>
      <y-chat-upload-item name="sunum-final-v3.pptx" error="Yüklenemedi. Bağlantını kontrol edip tekrar dene."><template #thumb><i class="yi yi-alert"></i></template><template #actions><button class="yc-msg__link" style="color:rgb(var(--yc-accent));font-weight:700;background:none;border:0;padding:0 8px;cursor:pointer">Yeniden dene</button><y-chat-icon-button icon="yi yi-close" label="Remove" /></template></y-chat-upload-item>
    </div></section>
    <section class="pg-card"><h3>Empty variants</h3><div style="display:grid;grid-template-columns:1fr 1fr">
      <y-chat-empty-state tone="search" title="Sonuç bulunamadı" description="“tasarım” için eşleşen mesaj yok. Başka bir sözcük dene." />
      <y-chat-empty-state tone="error" title="Sohbet yüklenemedi" description="Sunucuya ulaşılamadı."><button class="yc-comp__send" style="padding:0 14px;font-size:13px;font-weight:700">Yeniden dene</button></y-chat-empty-state>
      <y-chat-empty-state tone="lock" title="Erişim yok" description="Bu sohbeti görmek için yetkin yok." />
      <y-chat-empty-state tone="offline" title="Bağlantı yok" description="İnternet bağlantını kontrol et." />
    </div></section>
  </div>

  <y-chat-layout v-else class="pg-shell" :stage="view === 'room' ? 'room' : 'list'" :panel-open="panelOpen" :density="density">
    <template #rail>
      <y-chat-workspace-rail :items="workspaces" active-id="w1" />
    </template>
    <template #sidebar>
      <y-chat-sidebar>
        <template #header>
          <span style="flex:1">Ecolarium</span>
          <y-chat-icon-button icon="yi yi-add" label="New chat" />
        </template>
        <template #search>
          <button class="pg-search"><i class="yi yi-search"></i><span>Ara</span><kbd>Ctrl K</kbd></button>
        </template>
        <y-chat-sidebar-section title="Yıldızlı"><y-chat-room-item v-for="r in rooms.starred" :key="r.id" v-bind="r" /></y-chat-sidebar-section>
        <y-chat-sidebar-section title="Kanallar"><y-chat-room-item v-for="r in rooms.channels" :key="r.id" v-bind="r" /></y-chat-sidebar-section>
        <y-chat-sidebar-section title="Doğrudan mesajlar"><y-chat-room-item v-for="r in rooms.direct" :key="r.id" v-bind="r" /></y-chat-sidebar-section>
        <template #footer>
          <div style="display:flex;align-items:center;gap:10px">
            <y-chat-avatar name="Alice Aydin" status="online" size="sm" />
            <span style="font-size:13px;font-weight:700;flex:1">Alice Aydin</span>
            <y-chat-icon-button icon="yi yi-cog-setting-alt" label="Settings" />
          </div>
        </template>
      </y-chat-sidebar>
    </template>

    <y-chat-room-header title="product-design" topic="Tasarım kararları, spec'ler ve geri bildirim" back>
      <template #members>
        <div style="display:flex;margin-inline-end:8px">
          <y-chat-avatar v-for="m in members.slice(0,3)" :key="m.name" :name="m.name" size="xs" shape="circle" style="margin-inline-start:-4px" />
          <span style="font-size:12px;font-weight:700;margin-inline-start:6px;align-self:center">12</span>
        </div>
      </template>
      <template #calls>
        <y-chat-icon-button icon="yi yi-phone" label="Voice call" />
        <y-chat-icon-button icon="yi yi-video" label="Video call" />
      </template>
      <template #actions>
        <y-chat-icon-button icon="yi yi-search" label="Search" />
        <y-chat-icon-button icon="yi yi-user" label="Members" :pressed="panelOpen" @click="panelOpen = !panelOpen" />
      </template>
    </y-chat-room-header>

    <div class="yc-scroll" style="flex:1;overflow-y:auto;position:relative;padding-bottom:8px" role="log" aria-label="Messages">
      <y-chat-divider label="Dün" />
      <y-chat-message author="Alice Aydin" time="14:02" seed="a">
        Yeni onboarding akışının ilk taslağı hazır. Figma bağlantısını aşağıya bırakıyorum, görüşlerinizi bekliyorum.
        <template #attachments><y-chat-link-card href="https://example.com" site="figma.com" title="Onboarding v2 (taslak)" description="Altı ekran, iki varyant. Mobil ve masaüstü." /></template>
        <template #reactions><y-chat-reaction-bar :reactions="[{ key: '👍', count: 4, mine: true }, { key: '🎉', count: 2 }]" /></template>
        <template #actions><y-chat-message-actions :actions="actions" /></template>
      </y-chat-message>
      <y-chat-message continuation time="14:03">
        Özellikle üçüncü ekrandaki boş durum metnine bakın.
        <template #actions><y-chat-message-actions :actions="actions" /></template>
      </y-chat-message>
      <y-chat-message author="Bob Bulut" time="14:20" seed="b" mention>
        <span style="color:rgb(var(--yc-accent));font-weight:700">@Alice</span> güzel olmuş. Kart boşlukları için 4px ızgarasına bağlı kalalım mı?
        <template #thread><y-chat-thread-chip :count="3" :participants="[{ name: 'Alice Aydin' }, { name: 'Cem Kaya' }]" last="14:41" /></template>
        <template #actions><y-chat-message-actions :actions="actions" /></template>
      </y-chat-message>
      <y-chat-divider label="Bugün" />
      <y-chat-event-row variant="meeting" time="09:30">Haftalık tasarım toplantısı başladı</y-chat-event-row>
      <y-chat-message author="Cem Kaya" time="09:48" seed="c" edited pinned>
        Toplantı notları:
        <template #attachments>
          <y-chat-file-card name="toplanti-notlari.pdf" meta="Dosya · 480 KB" type="file"><template #actions><y-chat-icon-button icon="yi yi-download" label="Download" /></template></y-chat-file-card>
          <y-chat-meeting-card title="Haftalık tasarım toplantısı" state="ended" meta="42 dk" />
        </template>
        <template #actions><y-chat-message-actions :actions="actions" /></template>
      </y-chat-message>
      <y-chat-event-row variant="missed-call" time="10:05">Cevapsız sesli arama</y-chat-event-row>
      <y-chat-divider label="Yeni mesajlar" variant="new" />
      <y-chat-message author="Deniz Ak" time="10:12" seed="d">
        Prototipi cuma günü kullanıcı testine çıkarabiliriz.
        <template #actions><y-chat-message-actions :actions="actions" /></template>
      </y-chat-message>
    </div>

    <y-chat-composer :typing="['Alice']" can-send>
      <template #strip><y-chat-composer-strip mode="reply" name="Deniz Ak" preview="Prototipi cuma günü kullanıcı testine…" /></template>
      <template #toolbar><y-chat-format-bar :groups="fmt" /></template>
      <div class="pg-editor">product-design odasına mesaj yaz</div>
      <template #tools>
        <y-chat-icon-button icon="yi yi-attach" label="Attach" /><y-chat-icon-button icon="yi yi-emoji" label="Emoji" /><y-chat-icon-button icon="yi yi-mention" label="Mention" />
      </template>
    </y-chat-composer>

    <template #panel>
      <y-chat-panel title="product-design" v-model="ptab" :tabs="ptabs" @close="panelOpen = false">
        <y-chat-member-row v-for="m in members" :key="m.name" v-bind="m" />
      </y-chat-panel>
    </template>
    <template #tabs><y-chat-bottom-tabs v-model="tab" :tabs="bottomTabs" /></template>
    <template #overlay>
      <y-chat-quick-switcher :open="view === 'switcher'" :results="switcherResults" />
    </template>
  </y-chat-layout>
</template>

<script setup>
import { ref } from 'vue';
import { members, rooms, switcherResults, workspaces } from './data';

const params = new URLSearchParams(location.search);
const view = params.get('view') || 'app';
const density = params.get('density') || 'comfortable';
const panelOpen = ref(params.get('panel') === '1');
const ptab = ref('members');
const tab = ref('chats');
const img = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3663f2"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><rect width="320" height="200" fill="url(#g)"/></svg>');
const actions = [
  { id: 'react', icon: 'yi yi-add-reaction', label: 'React' },
  { id: 'reply', icon: 'yi yi-reply', label: 'Reply' },
  { id: 'thread', icon: 'yi yi-chat', label: 'Thread' },
  { id: 'more', icon: 'yi yi-more', label: 'More' },
];
const fmt = [
  [{ id: 'b', icon: 'yi yi-bold', label: 'Bold' }, { id: 'i', icon: 'yi yi-italic', label: 'Italic', active: true }, { id: 's', icon: 'yi yi-strike-through', label: 'Strike' }],
  [{ id: 'c', icon: 'yi yi-inline-code', label: 'Code' }, { id: 'l', icon: 'yi yi-unorder-list', label: 'List' }, { id: 'o', icon: 'yi yi-orderlist', label: 'Numbered' }, { id: 'k', icon: 'yi yi-link', label: 'Link' }],
];
const ptabs = [
  { id: 'members', label: 'Üyeler', count: 12 },
  { id: 'files', label: 'Dosyalar' },
  { id: 'pinned', label: 'Sabitlenmiş', count: 1 },
  { id: 'details', label: 'Ayrıntılar' },
];
const bottomTabs = [
  { id: 'chats', icon: 'yi yi-chat', label: 'Sohbetler', badge: 5 },
  { id: 'calls', icon: 'yi yi-phone', label: 'Aramalar' },
  { id: 'settings', icon: 'yi yi-cog-setting-alt', label: 'Ayarlar' },
];
</script>

<style>
.pg-search {
  display: flex;
  width: 100%;
  height: 34px;
  align-items: center;
  gap: 8px;
  border: 1px solid rgb(var(--y-border));
  border-radius: 8px;
  background: rgb(var(--yc-canvas));
  padding: 0 10px;
  color: rgb(var(--yc-muted));
  font-size: 13px;
}
.pg-search span {
  flex: 1;
  text-align: start;
}
.pg-search kbd {
  font-family: inherit;
  font-size: 11px;
}
.pg-editor {
  color: rgb(var(--yc-muted));
  min-height: 22px;
}
</style>
