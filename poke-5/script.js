// HTML要素を取得
const typeSelect = document.getElementById("typeSelect");
const searchButton = document.getElementById("searchButton");
const pokemonList = document.getElementById("pokemonList");

// 日本語のポケモン名を取得する関数
async function getJapaneseName(url) {

    const response = await fetch(url);
    const data = await response.json();

    const japanese = data.names.find(
        name => name.language.name === "ja"
    );

    return japanese ? japanese.name : data.name;
}

// タイプ検索
async function searchPokemon() {

    // 選択されたタイプを取得
    const type = typeSelect.value;

    // 検索結果を初期化
    pokemonList.innerHTML = "読み込み中...";

    try {

        // PokéAPIからタイプ情報を取得
        const response = await fetch(
            `https://pokeapi.co/api/v2/type/${type}`
        );

        const data = await response.json();

        // 結果を初期化
        pokemonList.innerHTML = "";

        // ポケモン一覧を取得
        const pokemonArray = data.pokemon;

        // ポケモンを表示
        for (const item of pokemonArray) {

            const pokemon = item.pokemon;

            // ポケモンの詳細情報を取得
            const pokemonResponse = await fetch(pokemon.url);
            const pokemonData = await pokemonResponse.json();

            // 日本語名を取得
            const japaneseName = await getJapaneseName(
                pokemonData.species.url
            );

            // HTML要素を作成
            const div = document.createElement("div");

            const img = document.createElement("img");
            img.src = pokemonData.sprites.front_default;
            img.alt = japaneseName;

            const name = document.createElement("p");
            name.textContent = japaneseName;

            // HTMLに追加
            div.appendChild(img);
            div.appendChild(name);

            pokemonList.appendChild(div);
        }

    } catch (error) {

        pokemonList.innerHTML = "データを取得できませんでした。";
        console.error(error);

    }
}

// ボタンをクリックしたときに検索
searchButton.addEventListener("click", searchPokemon);
