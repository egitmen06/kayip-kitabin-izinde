// Kitap Verileri (Senaryo Sahne 3)
const BOOKS = [
    {
        id: 'doga',
        title: 'Doğa İçin Geri Dönüşüm',
        topic: 'Çevre bilinci ve geri dönüşüm.',
        desc: 'Renkli geri dönüşüm kutuları, doğa ve çocukların çevreyi koruma hikayesi.',
        icon: '♻️',
        color: 'linear-gradient(135deg, #22c55e, #15803d)'
    },
    {
        id: 'tohum',
        title: 'Kaçak Tohum Tanesi',
        topic: 'Tohum, doğa ve yaşam.',
        desc: 'Buğday tarlası, tohum, filiz ve sevimli bir korkuluğun doğa yolculuğu.',
        icon: '🌾',
        color: 'linear-gradient(135deg, #eab308, #b45309)'
    },
    {
        id: 'yeldegirmeni',
        title: 'Yaşlı Yel Değirmeni',
        topic: 'Geleneksel yaşam ve kültürel miras.',
        desc: 'Yel değirmeni, kır manzarası ve çiçekler eşliğinde geçmişten bugüne bir yolculuk.',
        icon: '🌬️',
        color: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
    }
];

// Oyun Durumu
let currentScene = 1;
let selectedBook = null;
let previewBook = null;

// DOM Elemanları
const sceneTitleEl = document.getElementById('scene-title');
const videoEl = document.getElementById('scene-video');
const overlayEl = document.getElementById('interactive-overlay');
const dialogueEl = document.getElementById('duru-dialogue');
const btnPrev = document.getElementById('btn-prev');
const btnTts = document.getElementById('btn-tts');
const btnRestart = document.getElementById('btn-restart');
const feedbackModal = document.getElementById('feedback-modal');

// Sesli Okuma (Türkçe TTS)
function speakText(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
}

btnTts.addEventListener('click', () => {
    speakText(dialogueEl.textContent);
});

btnPrev.addEventListener('click', () => {
    if (currentScene > 1) {
        loadScene(currentScene - 1);
    }
});

btnRestart.addEventListener('click', () => {
    selectedBook = null;
    previewBook = null;
    loadScene(1);
});

// Sahne Videosunu Yükle (Varsa oynatır, yoksa yedek arka plan görünür)
function loadSceneVideo(sceneNumber) {
    videoEl.style.display = 'block';
    videoEl.src = `videos/sahne${sceneNumber}.mp4`;
    videoEl.load();
    videoEl.play().catch(() => {
        // Video dosyası henüz klasöre eklenmediyse gizle, arka plan görünsün
        videoEl.style.display = 'none';
    });
    videoEl.onerror = () => {
        videoEl.style.display = 'none';
    };
}

// Üst İlerleme Çubuğunu Güncelle
function updateProgressBar(sceneNumber) {
    for (let i = 1; i <= 7; i++) {
        const stepEl = document.getElementById(`step-${i}`);
        stepEl.classList.remove('active', 'done');
        if (i < sceneNumber) stepEl.classList.add('done');
        if (i === sceneNumber) stepEl.classList.add('active');
    }
    btnPrev.disabled = (sceneNumber === 1);
}

// Geri Bildirim Modalını Aç/Kapat
function showFeedback({ type, icon, heading, text, buttons }) {
    const box = document.getElementById('feedback-box');
    box.className = `feedback-card ${type}`;
    document.getElementById('feedback-icon').textContent = icon;
    document.getElementById('feedback-heading').textContent = heading;
    document.getElementById('feedback-text').textContent = text;
    
    const actionsEl = document.getElementById('feedback-actions');
    actionsEl.innerHTML = '';
    buttons.forEach(btn => {
        const button = document.createElement('button');
        button.className = btn.className || 'primary-btn';
        button.textContent = btn.label;
        button.onclick = () => {
            feedbackModal.classList.add('hidden');
            if (btn.onClick) btn.onClick();
        };
        actionsEl.appendChild(button);
    });

    feedbackModal.classList.remove('hidden');
    speakText(text);
}

// Sahne Yükleyici (7 Sahnelik Senaryo Akışı)
function loadScene(sceneNumber) {
    currentScene = sceneNumber;
    updateProgressBar(sceneNumber);
    loadSceneVideo(sceneNumber);
    overlayEl.innerHTML = '';
    feedbackModal.classList.add('hidden');

    switch (sceneNumber) {
        case 1:
            sceneTitleEl.textContent = 'KAYIP KİTABIN İZİNDE';
            setDialogue('Merhaba! Kütüphanemize hoş geldiniz. Bugün Kitap Tanıtım Günü için birlikte çalışacağız. Önce ilgimizi çeken bir kitap seçeceğiz. Ardından seçtiğimiz kitapla ilgili bir bilgiyi araştırarak doğru olup olmadığını anlamaya çalışacağız. Hazırsak araştırmamıza başlayalım!');
            overlayEl.innerHTML = `
                <div class="overlay-instruction" style="font-size: 1.4rem; padding: 18px 32px;">
                    📚 KAYIP KİTABIN İZİNDE
                </div>
                <button class="primary-btn" onclick="loadScene(2)">BAŞLAYALIM ▶</button>
            `;
            break;

        case 2:
            sceneTitleEl.textContent = 'ARAŞTIRMA GÖREVİMİZ';
            setDialogue('Araştırmamızda üç görevimiz var. Önce kitapları inceleyip ilgimizi çeken kitabı seçeceğiz. Sonra seçtiğimiz kitapla ilgili bir bilgiyi araştıracağız. Son olarak da hangi bilgi kaynağına güvenebileceğimizi belirleyip kararımızı açıklayacağız. Haydi, görevlerimizi inceleyelim!');
            overlayEl.innerHTML = `
                <div class="overlay-instruction">ARAŞTIRMA GÖREVİMİZ</div>
                <div class="cards-grid">
                    <div class="interactive-card" style="cursor:default;">
                        <div style="font-size:2.5rem;">🔍</div>
                        <h3>1. Görev</h3>
                        <p>Kitapları inceleyelim.</p>
                    </div>
                    <div class="interactive-card" style="cursor:default;">
                        <div style="font-size:2.5rem;">📖</div>
                        <h3>2. Görev</h3>
                        <p>İlgimizi çeken kitabı seçelim.</p>
                    </div>
                    <div class="interactive-card" style="cursor:default;">
                        <div style="font-size:2.5rem;">⚖️</div>
                        <h3>3. Görev</h3>
                        <p>Bilgi kaynaklarını karşılaştıralım.</p>
                    </div>
                </div>
                <button class="primary-btn" onclick="loadScene(3)">DEVAM ET ➔</button>
            `;
            break;

        case 3:
            sceneTitleEl.textContent = 'KİTABIMIZI SEÇELİM';
            setDialogue('Birbirinden güzel üç kitap hazırladık. Kitapların kapaklarını ve tanıtım yazılarını dikkatlice inceleyelim. Kitapların konularını karşılaştıralım ve ilgimizi en çok çeken kitabı seçelim. Bakalım, hangi kitabı okumak istiyoruz?');
            renderBookSelection();
            break;

        case 4:
            sceneTitleEl.textContent = 'BU BİLGİ DOĞRU MU?';
            setDialogue('Seçtiğimiz kitapla ilgili bir bilgi duydum. Bu kitabın okul kütüphanemizde en çok ödünç alınan kitap olduğunu söylüyorlar. Peki, bu bilginin doğru olup olmadığını nasıl anlayabiliriz? Duyduğumuz her bilgiye hemen inanmalı mıyız, yoksa araştırmalı mıyız? Haydi, birlikte inceleyelim!');
            const book = selectedBook || BOOKS[0];
            overlayEl.innerHTML = `
                <div class="cards-grid" style="align-items: center;">
                    <div class="interactive-card selected" style="cursor:default;">
                        <div class="book-cover" style="background:${book.color}">${book.icon}</div>
                        <h3>${book.title}</h3>
                        <small>${book.topic}</small>
                    </div>
                    <div class="interactive-card source-card" style="cursor:default; border-color: var(--secondary);">
                        <div style="font-size:2.2rem;">❓🔎 Duyulan Bilgi Kartı</div>
                        <p style="font-size:1.15rem; font-weight:700; color:#b45309;">
                            "Seçtiğimiz kitap, okul kütüphanemizde en çok ödünç alınan kitaptır."
                        </p>
                        <p style="font-size:0.9rem; color:#475569;">Bu bilginin doğruluğunu kanıtlamak için güvenilir kaynaklara bakmalıyız.</p>
                    </div>
                </div>
                <button class="primary-btn" onclick="loadScene(5)">KAYNAKLARI İNCELEYELİM ➔</button>
            `;
            break;

        case 5:
            sceneTitleEl.textContent = 'HANGİ KAYNAK DAHA GÜVENİLİR?';
            setDialogue('İşte karşımızda iki farklı bilgi kaynağı var. Birincisi kütüphanemizin ödünç alma kayıtları, ikincisi ise kimin paylaştığı belli olmayan bir ileti. Şimdi bu iki kaynağı dikkatlice inceleyelim. Bilginin doğruluğunu araştırırken hangi kaynağa güvenebiliriz?');
            overlayEl.innerHTML = `
                <div class="overlay-instruction">HANGİ KAYNAK DAHA GÜVENİLİR?</div>
                <div class="cards-grid">
                    <div class="interactive-card source-card" onclick="checkSourceAnswer('A')">
                        <div style="font-size:1.8rem;">💻 1. KAYNAK: Kütüphane Ödünç Alma Kayıtları</div>
                        <ul>
                            <li>Kitapların ödünç alınma sayıları kayıt altına alınmıştır.</li>
                            <li>Kayıtların hangi döneme ait olduğu belirtilmiştir.</li>
                            <li>Bilgiler kütüphanenin resmi kayıtlarına dayanmaktadır.</li>
                        </ul>
                        <span class="badge" style="margin-top:8px;">A) Bu Kaynağı Seç</span>
                    </div>
                    <div class="interactive-card source-card" onclick="checkSourceAnswer('B')">
                        <div style="font-size:1.8rem;">📱 2. KAYNAK: Kimin Paylaştığı Belli Olmayan İleti</div>
                        <ul>
                            <li>Paylaşımı yapan kişi belli değildir.</li>
                            <li>Bilginin nereden alındığı belirtilmemiştir.</li>
                            <li>Bilgiyi destekleyen herhangi bir kayıt bulunmamaktadır.</li>
                        </ul>
                        <span class="badge" style="margin-top:8px;">B) Bu Kaynağı Seç</span>
                    </div>
                </div>
                <button class="secondary-btn" onclick="showSourceHint()">💡 İPUCU</button>
            `;
            break;

        case 6:
            sceneTitleEl.textContent = 'KARARIMIZI GEREKÇELENDİRELİM';
            setDialogue('Kaynakları inceledik ve bir seçim yaptık. Şimdi de neden bu kaynağa güvendiğimizi açıklayalım. Aşağıdaki ifadelerden hangisi kararımızı doğru biçimde anlatıyor?');
            overlayEl.innerHTML = `
                <div class="overlay-instruction">Neden bu kaynağa güvendiğimizi açıklayalım:</div>
                <button class="option-btn" onclick="checkReasonAnswer('A')">
                    💬 A) Bilginin kaynağı ve dayanağı belli olduğu için bu kaynağa güvenebiliriz.
                </button>
                <button class="option-btn" onclick="checkReasonAnswer('B')">
                    💬 B) Ağ kaynaklarında yayımlanan bütün bilgiler doğru olduğu için bu kaynağa güvenebiliriz.
                </button>
            `;
            break;

        case 7:
            sceneTitleEl.textContent = 'GÖREVİMİZİ TAMAMLADIK!';
            setDialogue('Harika bir iş çıkardık! Önce ilgimizi çeken kitabı seçtik. Sonra kitapla ilgili bir bilgiyi araştırdık ve farklı bilgi kaynaklarını karşılaştırdık. Son olarak kararımızı gerekçelendirdik. Unutmayalım, doğru bilgiye ulaşmak için merak etmeli, araştırmalı, karşılaştırmalı ve sorgulamalıyız. Kitap Tanıtım Günü\'nde görüşmek üzere!');
            const finalBook = selectedBook || BOOKS[0];
            overlayEl.innerHTML = `
                <div class="overlay-instruction" style="background:#dcfce7; color:#166534;">
                    🎉 GÖREVİMİZİ TAMAMLADIK!
                </div>
                <div class="cards-grid" style="align-items:center;">
                    <div class="interactive-card selected" style="cursor:default;">
                        <div class="book-cover" style="background:${finalBook.color}">${finalBook.icon}</div>
                        <h3>${finalBook.title}</h3>
                        <span class="badge">Seçilen Kitabımız</span>
                    </div>
                    <div class="interactive-card source-card" style="cursor:default;">
                        <h3>Tamamlanan Araştırma Adımları:</h3>
                        <p>✅ İlgimizi çeken kitabı seçtik.</p>
                        <p>✅ Bilgi kaynaklarını karşılaştırdık.</p>
                        <p>✅ Kararımızı gerekçelendirdik.</p>
                        <hr style="width:100%; border:1px solid #e2e8f0; margin:6px 0;">
                        <strong>MERAK EDELİM, OKUYALIM, ARAŞTIRALIM VE SORGULAYALIM.</strong>
                    </div>
                </div>
                <button class="primary-btn" onclick="btnRestart.click()">🔄 YENİDEN BAŞLAT</button>
            `;
            break;
    }
}

function setDialogue(text) {
    dialogueEl.textContent = text;
}

// Sahne 3: Kitap İnceleme ve Seçim Mantığı
function renderBookSelection() {
    let cardsHtml = BOOKS.map(book => {
        const isSelected = previewBook && previewBook.id === book.id;
        return `
            <div class="interactive-card ${isSelected ? 'selected' : ''}" onclick="selectPreviewBook('${book.id}')">
                <div class="book-cover" style="background:${book.color}">${book.icon}</div>
                <h3>${book.title}</h3>
                <p style="font-size:0.85rem; color:#475569;"><strong>Konu:</strong> ${book.topic}</p>
                ${isSelected ? `<p style="font-size:0.9rem; background:#fff; padding:8px; border-radius:8px; border:1px solid #bbf7d0;">${book.desc}</p>` : '<small style="color:#2563eb;">İncelemek için tıkla</small>'}
            </div>
        `;
    }).join('');

    overlayEl.innerHTML = `
        <div class="overlay-instruction">Kitapları inceleyelim ve okumak istediğimiz kitabı seçelim.</div>
        <div class="cards-grid">${cardsHtml}</div>
        ${previewBook ? `<button class="primary-btn" onclick="confirmBookChoice()">BU KİTABI SEÇİYORUM ✔</button>` : ''}
    `;
}

function selectPreviewBook(bookId) {
    previewBook = BOOKS.find(b => b.id === bookId);
    renderBookSelection();
}

function confirmBookChoice() {
    selectedBook = previewBook;
    showFeedback({
        type: 'success',
        icon: '📚',
        heading: 'Güzel Bir Seçim Yaptık!',
        text: `Güzel bir seçim yaptık! "${selectedBook.title}" kitabını seçtik. Şimdi seçtiğimiz kitapla ilgili küçük bir araştırmaya başlayalım.`,
        buttons: [
            { label: 'Araştırmaya Başla ➔', onClick: () => loadScene(4) }
        ]
    });
}

// Sahne 5: Kaynak Karşılaştırma Kontrolü
function checkSourceAnswer(choice) {
    if (choice === 'A') {
        showFeedback({
            type: 'success',
            icon: '✅',
            heading: 'DOĞRU SEÇİM!',
            text: 'Çok güzel! Kütüphanenin ödünç alma kayıtlarını seçtik. Çünkü bu kayıtların kim tarafından tutulduğu ve hangi döneme ait olduğu belli. Ayrıca bilgiler gerçek kayıtlara dayanıyor. Böylece duyduğumuz bilgiyi güvenilir bir kaynakla karşılaştırabiliyoruz.',
            buttons: [
                { label: 'Devam Edelim ➔', onClick: () => loadScene(6) }
            ]
        });
    } else {
        showFeedback({
            type: 'warning',
            icon: '🤔',
            heading: 'YENİDEN DÜŞÜNELİM!',
            text: 'Bir kez daha düşünelim. Bu paylaşımı kimin yaptığını biliyor muyuz? Bilginin nereden alındığına ilişkin bir açıklama var mı? Bir bilginin doğruluğunu anlamak için öncelikle kaynağını incelemeliyiz. Haydi, kaynakları yeniden karşılaştıralım!',
            buttons: [
                { label: 'YENİDEN DENE', className: 'secondary-btn' }
            ]
        });
    }
}

function showSourceHint() {
    showFeedback({
        type: 'warning',
        icon: '💡',
        heading: 'İpucu',
        text: 'Güvenilir bir bilgi kaynağında bilginin nereden alındığı ve hangi dayanaklara bağlı olduğu anlaşılmalıdır. Bu özellikleri hangi kaynakta görebiliyoruz?',
        buttons: [
            { label: 'Anladım', className: 'primary-btn' }
        ]
    });
}

// Sahne 6: Gerekçelendirme Kontrolü
function checkReasonAnswer(choice) {
    if (choice === 'A') {
        showFeedback({
            type: 'success',
            icon: '🌟',
            heading: 'HARİKA!',
            text: 'Harika! Doğru açıklamayı bulduk. Bir bilginin güvenilir olup olmadığını anlamak için kaynağını ve dayanaklarını incelemeliyiz. İnternette yayımlanan her bilgi doğru olmayabilir.',
            buttons: [
                { label: 'Görevi Tamamla ➔', onClick: () => loadScene(7) }
            ]
        });
    } else {
        showFeedback({
            type: 'warning',
            icon: '🤔',
            heading: 'YENİDEN DÜŞÜNELİM!',
            text: 'Bir kez daha düşünelim. Ağ kaynaklarında karşılaştığımız her bilgi doğru mudur? Bir bilginin doğruluğunu anlamak için hangi özelliklerine dikkat etmeliyiz?',
            buttons: [
                { label: 'YENİDEN DENE', className: 'secondary-btn' }
            ]
        });
    }
}

// Oyunu Başlat
window.onload = () => loadScene(1);