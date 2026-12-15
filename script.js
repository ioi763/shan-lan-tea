/*
 * 山个聲 — 客語詞彙、創作靈感與 AI 音樂 Prompt。
 * 拼音採常見客語拼音字形作為創作參考；不同地區與說話者可能有異讀。
 */
const WORDS = [
  {id:'W01',hakka:'你好',sixian:'ngiˇ hoˋ',hailu:'ngiˇ hoˊ',mandarin:'你好',english:'Hello',japanese:'こんにちは · konnichiwa',korean:'안녕하세요 · annyeonghaseyo',category:'日常問候',example:{hakka:'你好，食飽吂？',pinyin:'ngiˇ hoˋ，shid bauˋ mangˇ？'}},
  {id:'W02',hakka:'食飽吂',sixian:'shid bauˋ mangˇ',hailu:'shid bauˊ mangˇ',mandarin:'吃飽了嗎',english:'Have you eaten?',japanese:'ごはん食べた？ · gohan tabeta?',korean:'밥 먹었어요? · bap meogeosseoyo?',category:'日常問候',example:{hakka:'阿婆問𠊎食飽吂。',pinyin:'aˊ poˇ munˇ ngaiˇ shid bauˋ mangˇ。'}},
  {id:'W03',hakka:'多謝',sixian:'doˊ qia',hailu:'doˋ qia',mandarin:'謝謝',english:'Thank you',japanese:'ありがとう · arigatō',korean:'고마워요 · gomawoyo',category:'日常問候',example:{hakka:'承蒙你，多謝你。',pinyin:'shinˇ mungˇ ngiˇ，doˊ qia ngiˇ。'}},
  {id:'W04',hakka:'早安',sixian:'zoˋ onˊ',hailu:'zoˊ onˋ',mandarin:'早安',english:'Good morning',japanese:'おはよう · ohayō',korean:'좋은 아침 · joeun achim',category:'日常問候',example:{hakka:'天光咧，早安！',pinyin:'tienˊ gongˊ le，zoˋ onˊ！'}},
  {id:'W05',hakka:'𠊎知',sixian:'ngaiˇ diˊ',hailu:'ngaiˇ diˋ',mandarin:'我知道',english:'I know',japanese:'わかってる · wakatteru',korean:'알아요 · arayo',category:'日常問候',example:{hakka:'𠊎知，你會轉來。',pinyin:'ngaiˇ diˊ，ngiˇ voiˊ zhonˋ loiˇ。'}},
  {id:'W06',hakka:'轉屋下',sixian:'zhonˋ vug haˊ',hailu:'zhonˊ vugˋ haˋ',mandarin:'回家',english:'Go home',japanese:'家に帰る · ie ni kaeru',korean:'집에 가다 · jibe gada',category:'日常問候',example:{hakka:'日頭落山，𠊎轉屋下。',pinyin:'ngidˋ teu logˋ sanˊ，ngaiˇ zhonˋ vug haˊ。'}},
  {id:'W07',hakka:'山个風',sixian:'sanˊ ge fungˊ',hailu:'sanˋ gai fungˋ',mandarin:'山裡的風',english:'Mountain breeze',japanese:'山の風 · yama no kaze',korean:'산바람 · sanbaram',category:'山城風景',example:{hakka:'山个風吹過老窗門。',pinyin:'sanˊ ge fungˊ choiˊ go loˋ chongˊ munˇ。'}},
  {id:'W08',hakka:'桐花',sixian:'tungˇ faˊ',hailu:'tungˋ faˋ',mandarin:'桐花',english:'Tung blossom',japanese:'油桐の花 · aburagiri no hana',korean:'유동나무꽃 · yudongnamu kkot',category:'山城風景',example:{hakka:'四月桐花白雪雪。',pinyin:'si ngiadˋ tungˇ faˊ pagˋ siedˋ siedˋ。'}},
  {id:'W09',hakka:'雲海',sixian:'iunˇ hoiˋ',hailu:'rhunˋ hoiˊ',mandarin:'雲海',english:'Sea of clouds',japanese:'雲海 · un kai',korean:'운해 · unhae',category:'山城風景',example:{hakka:'朝晨山頂看雲海。',pinyin:'zeuˊ shinˇ sanˊ dangˋ konˋ iunˇ hoiˋ。'}},
  {id:'W10',hakka:'月光',sixian:'ngied gongˊ',hailu:'ngiedˋ gongˋ',mandarin:'月光',english:'Moonlight',japanese:'月明かり · tsukiakari',korean:'달빛 · dalbit',category:'山城風景',example:{hakka:'月光照入窗仔肚。',pinyin:'ngied gongˊ zeuˋ ngibˋ congˊ eˋ duˋ。'}},
  {id:'W11',hakka:'老街',sixian:'loˋ gieˊ',hailu:'loˊ giaiˋ',mandarin:'老街',english:'Old street',japanese:'古い町並み · furui machinami',korean:'옛 거리 · yet geori',category:'山城風景',example:{hakka:'老街个燈火還恁靚。',pinyin:'loˋ gieˊ ge denˊ foˋ hanˇ anˋ jiangˋ。'}},
  {id:'W12',hakka:'禾埕',sixian:'voˇ changˇ',hailu:'voˋ changˋ',mandarin:'曬穀場',english:'Rice drying yard',japanese:'稲干し場 · inaboshi-ba',korean:'마당 · madang',category:'山城風景',example:{hakka:'禾埕頂个月光恁光。',pinyin:'voˇ changˇ dangˋ ge ngied gongˊ anˋ gongˊ。'}},
  {id:'W13',hakka:'想你',sixian:'xiongˋ ngiˇ',hailu:'siongˊ ngiˇ',mandarin:'想念你',english:'Miss you',japanese:'会いたい · aitai',korean:'보고 싶어 · bogo sipeo',category:'情感故事',example:{hakka:'月光恁光，𠊎想你。',pinyin:'ngied gongˊ anˋ gongˊ，ngaiˇ xiongˋ ngiˇ。'}},
  {id:'W14',hakka:'心肝',sixian:'simˊ gonˊ',hailu:'simˋ gonˋ',mandarin:'心、心肝',english:'Heart',japanese:'心 · kokoro',korean:'마음 · maeum',category:'情感故事',example:{hakka:'你講个話放在𠊎心肝。',pinyin:'ngiˇ gongˋ ge faˋ biongˋ coi ngaiˇ simˊ gonˊ。'}},
  {id:'W15',hakka:'等你',sixian:'denˋ ngiˇ',hailu:'denˊ ngiˇ',mandarin:'等你',english:'Wait for you',japanese:'待ってる · matteru',korean:'기다릴게 · gidarilge',category:'情感故事',example:{hakka:'風吹過，𠊎還在等你。',pinyin:'fungˊ choiˊ go，ngaiˇ hanˇ coi denˋ ngiˇ。'}},
  {id:'W16',hakka:'毋好愁',sixian:'mˇ hoˋ seuˇ',hailu:'mˇ hoˊ seuˋ',mandarin:'別難過',english:'Do not be sad',japanese:'悲しまないで · kanashimanaide',korean:'슬퍼하지 마 · seulpeohaji ma',category:'情感故事',example:{hakka:'毋好愁，天光就會好。',pinyin:'mˇ hoˋ seuˇ，tienˊ gongˊ qiuˋ voiˊ hoˋ。'}},
  {id:'W17',hakka:'桂花香',sixian:'guiˋ faˊ hiongˊ',hailu:'guiˊ faˋ hiongˋ',mandarin:'桂花香',english:'Osmanthus scent',japanese:'金木犀の香り · kinmokusei no kaori',korean:'계수나무 향기 · gyesunamu hyanggi',category:'茶香飲食',example:{hakka:'桂花香，香到心肚。',pinyin:'guiˋ faˊ hiongˊ，hiongˊ do simˊ duˋ。'}},
  {id:'W18',hakka:'擂茶',sixian:'luiˇ caˇ',hailu:'luiˋ caˋ',mandarin:'擂茶',english:'Pounded tea',japanese:'擂茶 · leicha',korean:'뇌차 · noicha',category:'茶香飲食',example:{hakka:'阿婆擂茶香又甜。',pinyin:'aˊ poˇ luiˇ caˇ hiongˊ iuˊ tiamˇ。'}},
  {id:'W19',hakka:'茶香',sixian:'caˇ hiongˊ',hailu:'caˋ hiongˋ',mandarin:'茶香',english:'Aroma of tea',japanese:'お茶の香り · ocha no kaori',korean:'차 향기 · cha hyanggi',category:'茶香飲食',example:{hakka:'細雨天，茶香遶山崎。',pinyin:'seˋ iˋ tienˊ，caˇ hiongˊ teuˇ sanˊ giˊ。'}},
  {id:'W20',hakka:'粄條',sixian:'banˋ tiauˇ',hailu:'banˊ tiauˋ',mandarin:'粄條',english:'Hakka rice noodles',japanese:'客家米麺 · hakka biimen',korean:'객가 쌀국수 · gaekga ssalguksu',category:'茶香飲食',example:{hakka:'一碗粄條加香菜。',pinyin:'rhidˋ vonˋ banˋ tiauˇ gaˊ hiongˊ coiˇ。'}},
  {id:'W21',hakka:'柿餅',sixian:'khiˋ biangˋ',hailu:'kiˊ biangˊ',mandarin:'柿餅',english:'Dried persimmon',japanese:'干し柿 · hoshigaki',korean:'곶감 · gotgam',category:'茶香飲食',example:{hakka:'秋風吹，柿餅晒到金黃色。',pinyin:'qiuˊ fungˊ choiˊ，khiˋ biangˋ saiˋ do gimˊ vangˇ setˋ。'}},
  {id:'W22',hakka:'燒酒',sixian:'shauˊ jiuˋ',hailu:'shauˋ jiuˊ',mandarin:'米酒',english:'Rice wine',japanese:'米酒 · kome-zake',korean:'미주 · miju',category:'茶香飲食',example:{hakka:'圍桌食飯，斟一杯燒酒。',pinyin:'vuiˇ zogˋ shid fanˊ，zimˊ rhidˋ buiˊ shauˊ jiuˋ。'}},
];

const CATEGORIES = ['全部', '日常問候', '山城風景', '情感故事', '茶香飲食'];
const THEMES = [
  {name:'離鄉青年與月台',title:'月台頂个月光',subtitle:'月台上的月光',scene:'末班列車離開後的月台，還留著你沒說完的話。',mood:'nostalgic and quietly hopeful',noun:'遠方',hakkaTitle:'月台頂个月光',sixian:['月台頂个風，吹過離別个頭那。','火車行遠吔，𠊎个心還在這。','阿姆講屋下个燈，會為𠊎留等。','月光照路，𠊎行向遠方。','毋使驚，轉屋下个路還記得。','你个聲音，陪𠊎過一站又一站。'],hailu:['月台頂个風，吹過離別个頭那。','火車行遠吔，𠊎个心還在這。','阿姆講屋下个燈，會為𠊎留等。','月光照路，𠊎行向遠方。','毋使驚，轉屋下个路還記得。','你个聲音，陪𠊎過一站又一站。']},
  {name:'山城桂花與茶香',title:'桂花香个時節',subtitle:'桂花香的季節',scene:'桂花開的時節，阿婆泡了一壺茶，等風把香味帶進來。',mood:'warm, intimate and sunlit',noun:'茶香',hakkaTitle:'桂花香个時節',sixian:['桂花香，香到屋脣个花棚下。','茶壺滾水聲，像細人仔个歌。','阿婆講个故事，做得煮一世。','山風吹過，帶走一身个愁。','一碗熱茶，暖入𠊎心肝。','若有閒，𠊎陪你行到山頂。'],hailu:['桂花香，香到屋脣个花棚下。','茶壺滾水聲，像細人仔个歌。','阿婆講个故事，做得煮一世。','山風吹過，帶走一身个愁。','一碗熱茶，暖入𠊎心肝。','若有閒，𠊎陪你行到山頂。']},
  {name:'夏夜老街漫步',title:'老街个暗晡',subtitle:'老街的夜晚',scene:'夏夜的老街，店家收了燈，還有幾盞光陪我們慢慢走。',mood:'dreamy and wistful',noun:'老街',hakkaTitle:'老街个暗晡',sixian:['老街个燈火，照著舊招牌。','你行在𠊎前，影仔恁細長。','巷仔脣个貓，靜靜仔看世界。','夏夜个風，吹來一息花香。','若時間做得停，𠊎想停在這。','同你行過，恁多無聲个地方。'],hailu:['老街个燈火，照著舊招牌。','你行在𠊎前，影仔恁細長。','巷仔脣个貓，靜靜仔看世界。','夏夜个風，吹來一息花香。','若時間做得停，𠊎想停在這。','同你行過，恁多無聲个地方。']},
  {name:'青春未完的夢',title:'還吂唱完个歌',subtitle:'還沒唱完的歌',scene:'曾經寫下一半的歌，等一個願意重新唱起來的晚上。',mood:'hopeful, earnest and youthful',noun:'夢想',hakkaTitle:'還吂唱完个歌',sixian:['書包肚个夢，還吂晒過日頭。','球場脣个歌，唱到暗晡頭。','彼時講个話，𠊎還記得清楚。','一路行來，少年仔無變老。','把吂唱完个歌，再唱一擺。','有你做伴，世界就還有希望。'],hailu:['書包肚个夢，還吂晒過日頭。','球場脣个歌，唱到暗晡頭。','彼時講个話，𠊎還記得清楚。','一路行來，少年仔無變老。','把吂唱完个歌，再唱一擺。','有你做伴，世界就還有希望。']},
];
const GENRES = [
 {name:'City Pop',bpm:96,instruments:'warm Rhodes, chorus guitar, rounded synth bass',sound:'retro city pop, shimmering electric piano and chorus guitar, warm synth bass, sunset-night atmosphere'},
 {name:'Lo-Fi Hip-Hop',bpm:78,instruments:'dusty drum loop, warm Rhodes, vinyl crackle',sound:'chill lo-fi hip-hop, dusty vinyl beat, mellow Rhodes piano, gentle bass, intimate bedroom production'},
 {name:'Acoustic 民謠',bpm:84,instruments:'fingerpicked acoustic guitar, harmonica, soft strings',sound:'intimate acoustic folk, fingerpicked guitar, subtle harmonica and soft strings, organic live-room warmth'},
 {name:'R&B Soul',bpm:88,instruments:'warm Rhodes, laid-back beat, round bass',sound:'Hakka indie R&B soul, warm Rhodes electric piano, laid-back beat, round bass, lush restrained harmonies'},
 {name:'Indie Rock',bpm:112,instruments:'jangly electric guitar, live drums, melodic bass',sound:'warm indie rock, jangly electric guitars, live drums, melodic bass, anthemic but tender arrangement'},
];
const PINYIN = {
  sixian:['ngiedˋ toiˇ dangˋ ge fungˊ，choiˊ go liˇ bietˋ ge teuˇ naˇ。','foˊ cheuˊ hangˇ rhenˋ eˋ，ngaiˇ ge simˊ hanˇ coiˊ liaˇ。','aˊ mˊ gongˊ vugˋ haˊ ge dangˊ，voiˊ viˇ ngaiˇ liuˇ denˋ。','ngied gongˊ zeuˋ luˋ，ngaiˇ hangˇ hiungˋ rhunˇ fonˊ。','mˇ suˊ giangˊ，zhonˋ vugˋ haˊ ge luˋ hanˇ kiˇ dedˋ。','ngiˇ ge sangˊ imˊ，chunˇ ngaiˇ goˊ rhidˋ zamˊ iuˊ rhidˋ zamˊ。'],
  hailu:['ngiedˋ toiˇ dangˊ gai fungˋ，choiˋ go liˇ bietˋ gai teuˋ naˇ。','foˋ cheuˋ hangˋ rhenˊ eˋ，ngaiˇ gai simˋ hanˋ coiˋ liaˋ。','aˋ mˋ gongˋ vugˋ haˋ gai dangˋ，voiˋ viˇ ngaiˇ liuˋ denˊ。','ngiedˋ gongˋ zeuˊ luˋ，ngaiˇ hangˋ hiungˊ rhunˋ fonˋ。','mˇ suˊ giangˋ，zhonˊ vugˋ haˋ gai luˋ hanˋ kiˊ dedˋ。','ngiˇ gai sangˋ imˋ，chunˊ ngaiˇ goˊ rhidˋ zamˋ iuˊ rhidˋ zamˋ。']
};
const LYRIC_MEANINGS = ['月台上的風，吹過離別的額頭。','火車已經走遠，我的心還留在這裡。','媽媽說家裡的燈，會為我一直留著。','月光照著路，我朝遠方前行。','別害怕，回家的路我還記得。','你的聲音，陪我走過一站又一站。'];

const $ = (selector) => document.querySelector(selector);
const wordGrid = $('#wordGrid');
const searchInput = $('#searchInput');
const filterContainer = $('#categoryFilters');
const toast = $('#toast');
let activeCategory = '全部';
let toastTimer;
let currentSong = null;

/** Escape data before placing it in a generated HTML fragment. */
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function renderFilters() {
  filterContainer.innerHTML = CATEGORIES.map((category) => `<button type="button" class="filter-button${category === activeCategory ? ' active' : ''}" data-category="${escapeHTML(category)}" aria-pressed="${category === activeCategory}">${escapeHTML(category)}</button>`).join('');
}

function renderWords() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const matches = WORDS.filter((word) => {
    const inCategory = activeCategory === '全部' || word.category === activeCategory;
    const haystack = [word.hakka, word.sixian, word.hailu, word.mandarin].join(' ').toLocaleLowerCase();
    return inCategory && (!query || haystack.includes(query));
  });
  $('#resultsCount').textContent = `共 ${matches.length} 個詞語`;
  $('#emptyState').hidden = matches.length > 0;
  wordGrid.innerHTML = matches.map((word) => `
    <article class="word-card">
      <div class="card-topline"><span class="category-tag">${escapeHTML(word.category)}</span><span class="card-id">${escapeHTML(word.id)}</span></div>
      <h3>${escapeHTML(word.hakka)}</h3>
      <div class="word-pronunciation"><span><b>四縣</b> ${escapeHTML(word.sixian)}</span><span><b>海陸</b> ${escapeHTML(word.hailu)}</span></div>
      <p class="word-meaning">${escapeHTML(word.mandarin)} <span class="word-translations"><span>${escapeHTML(word.english)}</span><span>${escapeHTML(word.japanese)}</span><span>${escapeHTML(word.korean)}</span></span></p>
      <div class="word-example"><span class="example-text">${escapeHTML(word.example.hakka)}<small>${escapeHTML(word.example.pinyin)}</small></span>
        <button class="copy-word" type="button" data-copy-word="${escapeHTML(word.id)}" aria-label="複製${escapeHTML(word.hakka)}與拼音">複製 ↗</button></div>
    </article>`).join('');
}

function showToast(message, success = true) {
  toast.textContent = message;
  toast.dataset.state = success ? 'success' : 'error';
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

async function copyText(text, successMessage) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temporary = document.createElement('textarea');
      temporary.value = text;
      temporary.setAttribute('readonly', '');
      temporary.style.position = 'fixed';
      temporary.style.opacity = '0';
      document.body.append(temporary);
      temporary.select();
      const copied = document.execCommand('copy');
      temporary.remove();
      if (!copied) throw new Error('Clipboard unavailable');
    }
    showToast(successMessage);
  } catch (error) {
    showToast('複製未成功，請確認瀏覽器剪貼簿權限。', false);
  }
}

function fillSelects() {
  $('#themeSelect').innerHTML = THEMES.map((theme, index) => `<option value="${index}">${escapeHTML(theme.name)}</option>`).join('');
  $('#genreSelect').innerHTML = GENRES.map((genre, index) => `<option value="${index}">${escapeHTML(genre.name)}</option>`).join('');
}

function makeLyrics(theme, dialect) {
  const pinyinSet = PINYIN[dialect];
  return theme.sixian.map((line, index) => ({hakka:line, pinyin:pinyinSet[index], meaning:LYRIC_MEANINGS[index]}));
}

function buildPrompts(theme, genre, dialect, lyrics) {
  const style = `Hakka ${genre.sound}, ${theme.mood}, ${genre.instruments}, heartfelt natural vocals in ${dialect === 'sixian' ? 'Sixian' : 'Hailu'} Hakka, clear diction, ${genre.bpm} BPM`;
  const lyricsPrompt = `[Verse]\n${lyrics.slice(0, 4).map((line) => line.hakka).join('\n')}\n\n[Chorus]\n${lyrics.slice(4).map((line) => line.hakka).join('\n')}`;
  return {style, lyricsPrompt};
}

function renderLyrics(lyrics, section, start, end) {
  return `<section class="lyrics-block"><h4 class="lyrics-heading">${section}</h4>${lyrics.slice(start, end).map((line) => `<div class="lyric-line"><div class="lyric-hakka">${escapeHTML(line.hakka)}</div><div class="lyric-pinyin">${escapeHTML(line.pinyin)}</div><div class="lyric-translation">${escapeHTML(line.meaning)}</div></div>`).join('')}</section>`;
}

function renderSong(song) {
  const {theme, genre, dialect, lyrics, prompts} = song;
  $('#songOutput').innerHTML = `
    <article class="song-result">
      <div class="song-result-header"><div><div class="result-kicker">YOUR SONG SEED · ${escapeHTML(theme.name.toUpperCase())}</div><h3>${escapeHTML(theme.hakkaTitle)} <span>／ ${escapeHTML(theme.subtitle)}</span></h3><div class="song-subline">${escapeHTML(theme.scene)}</div></div><span class="dialect-chip">${dialect === 'sixian' ? '四縣腔 · Sixian' : '海陸腔 · Hailu'}</span></div>
      <div class="song-meta"><span><b>曲風</b>${escapeHTML(genre.name)}</span><span><b>節奏</b>${genre.bpm} BPM</span><span><b>樂器</b>${escapeHTML(genre.instruments)}</span></div>
      ${renderLyrics(lyrics, 'VERSE / 主歌', 0, 4)}
      ${renderLyrics(lyrics, 'CHORUS / 副歌', 4, 6)}
      <div class="prompt-grid">
        <section class="prompt-panel"><div class="prompt-head"><strong>STYLE OF MUSIC PROMPT</strong><button class="copy-prompt" type="button" data-copy="style">複製曲風 Prompt ↗</button></div><p class="prompt-text">${escapeHTML(prompts.style)}</p></section>
        <section class="prompt-panel"><div class="prompt-head"><strong>LYRICS STRUCTURE PROMPT</strong><button class="copy-prompt" type="button" data-copy="lyrics">複製完整歌詞結構 ↗</button></div><p class="prompt-text">${escapeHTML(prompts.lyricsPrompt).replace(/\n/g, '<br>')}</p></section>
      </div>
    </article>`;
}

function generateSong() {
  const theme = THEMES[Number($('#themeSelect').value)];
  const genre = GENRES[Number($('#genreSelect').value)];
  const dialect = $('#dialectSelect').value;
  const lyrics = makeLyrics(theme, dialect);
  const prompts = buildPrompts(theme, genre, dialect, lyrics);
  currentSong = {theme, genre, dialect, lyrics, prompts};
  renderSong(currentSong);
}

// Event delegation keeps dynamically rendered filters, cards and copy actions interactive.
filterContainer.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderWords();
});
searchInput.addEventListener('input', renderWords);
wordGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-copy-word]');
  if (!button) return;
  const word = WORDS.find((item) => item.id === button.dataset.copyWord);
  if (word) copyText(`${word.hakka}\n四縣腔：${word.sixian}\n海陸腔：${word.hailu}`, `已複製「${word.hakka}」與拼音`);
});
$('#generateButton').addEventListener('click', generateSong);
$('#songOutput').addEventListener('click', (event) => {
  const button = event.target.closest('[data-copy]');
  if (!button || !currentSong) return;
  const text = button.dataset.copy === 'style' ? currentSong.prompts.style : currentSong.prompts.lyricsPrompt;
  const message = button.dataset.copy === 'style' ? '曲風 Prompt 已複製' : '完整歌詞結構已複製';
  copyText(text, message);
});
// Cmd/Ctrl+K is a convenient shortcut to the vocabulary search.
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
  }
});

renderFilters();
renderWords();
fillSelects();
