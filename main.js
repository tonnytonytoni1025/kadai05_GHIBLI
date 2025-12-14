// ジブリAPIのURL
const GHIBLI_API_URL = 'https://ghibliapi.vercel.app/films';

// 映画データ↑で読んできて、一旦貯める。
// 上から順位やりたがるから、ここで一時プールさせる。
let allFilms = [];

// データを取得し、辞典を構築するメイン関数
// 一時プールした情報をこれから、どうしたいんですか？って指示を出す場所。
async function fetchGhibliFilms() {
    //今回はフィルムリスト要素
    //今回はフィルムパネス要素
    // この２つを要素として、DOMることにした。
    const filmListElement = document.getElementById('film-list');
    const detailPanelElement = document.getElementById('detail-panel');

    filmListElement.innerHTML = '<p>データを読み込み中です...</p>';

    try {
        // フェチ！！で呪文の言葉を放ちます。でもトライだから多めに見てね♡って宣言方法。
        const response = await fetch(GHIBLI_API_URL);
        // 呪文で取得したデータを情報を一時的に止めながら、
        // ALLフィルむにためたデータをジェイソン・ステイサム
        allFilms = await response.json();

        filmListElement.innerHTML = '';
        // filmとindexをひつつずつ処理しなさい！この辺もう少しシンプルにできないのか。
        allFilms.forEach((film, index) => {
            const titleElement = document.createElement('div');
            titleElement.textContent = film.title;
            titleElement.classList.add('film-title-item');

            titleElement.addEventListener('click', () => {
                displayFilmDetails(index, detailPanelElement, filmListElement);
                highlightActiveItem(titleElement, filmListElement);
            });

            filmListElement.appendChild(titleElement);
        });

        // デフォルトで最初の作品を表示する機能。これないと最初は伽藍としてる。
        if (allFilms.length > 0) {
            displayFilmDetails(0, detailPanelElement);
            highlightActiveItem(filmListElement.querySelector('.film-title-item'), filmListElement);
        }

        // ここは普段でてない。エラーになったときに必要。UX考えて//
    } catch (error) {
        console.error('データ取得エラー:', error);
        filmListElement.innerHTML = `<p style="color: red;">[ERROR] データ取得に失敗しました。</p>`;
    }
}

// 選択されたリスト項目を目立たせる（ハイライト効果）する場所//
function highlightActiveItem(element, listContainer) {
    listContainer.querySelectorAll('.film-title-item').forEach(item => {
        item.classList.remove('active');
    });
    element.classList.add('active');
}

//右側の詳細パネルに情報を表示する関数//
function displayFilmDetails(index, detailPanelElement) {
    const film = allFilms[index];
    detailPanelElement.innerHTML = '';

    // ポスター画像を追加 (<img>タグの作成と設定)
    const imageElement = document.createElement('img');
    imageElement.src = film.image;
    imageElement.alt = `ポスター: ${film.title}`;

    // タイトルを追加 (<h2>タグの作成と設定)
    const titleElement = document.createElement('h2');
    titleElement.textContent = film.title;

    // その他情報と概要を追加 ※ストロングが単純に強調するやつ
    const infoP = document.createElement('p');
    infoP.innerHTML = `<strong>公開年:</strong> ${film.release_date} / <strong>監督:</strong> ${film.director}`;
    const descP = document.createElement('p');
    descP.textContent = film.description;

    // 要素をパネルに追加 (シンプルにappendChildを続ける)
    // CreateElementした後に、appendChildしないと実行しない。
    //まじで最後に必要な素材。スクリプトの埋め込みぐらい、大事。
    detailPanelElement.appendChild(imageElement);
    detailPanelElement.appendChild(titleElement);
    detailPanelElement.appendChild(infoP);
    detailPanelElement.appendChild(descP);
}

// 処理を開始
fetchGhibliFilms();