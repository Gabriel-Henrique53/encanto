# Encantos de Garanhuns

Projeto final da disciplina de **Programação em Dispositivos Móveis**.

## Integrantes

- `Gabriel Henrique`
- `Victor Maciel`
- `Michael Douglas`
- `Jorge Lucas`

## Descrição

O **Encantos de Garanhuns** é um aplicativo móvel desenvolvido com React Native e Expo. Ele apresenta uma lista de pontos turísticos, culturais, naturais e religiosos de Garanhuns. O usuário pode pesquisar os locais por nome, categoria ou bairro e abrir uma tela com informações detalhadas.

## Funcionalidades implementadas

- Tela inicial com apresentação do aplicativo;
- Carregamento simulado com `ActivityIndicator`;
- Listagem de oito locais usando `FlatList`;
- Cartões reutilizáveis com imagem, categoria, nome, bairro e resumo;
- Pesquisa por nome, categoria ou bairro;
- Pesquisa sem distinção entre letras maiúsculas, minúsculas e acentos;
- Contador de resultados;
- Mensagem quando nenhum local é encontrado;
- Navegação entre a tela inicial e a tela de detalhes;
- Passagem do local selecionado por parâmetros de rota;
- Tela de detalhes com endereço, horário, entrada, acessibilidade, descrição e dica de visita;
- Tratamento para parâmetros ausentes;
- Imagens locais incluídas no próprio projeto;
- Identidade visual personalizada em verde, dourado e tons claros.

## Tecnologias

- JavaScript;
- React;
- React Native;
- Expo SDK 54;
- React Navigation;
- Native Stack Navigator.

## Estrutura das pastas

```text
EncantosGaranhuns/
├── App.js
├── app.json
├── index.js
├── package.json
├── README.md
├── RELATORIO.md
├── assets/
│   ├── icon.png
│   ├── splash.png
│   └── places/
├── scripts/
│   └── validate-project.mjs
└── src/
    ├── components/
    │   ├── InfoCard/
    │   └── PlaceCard/
    ├── data/
    │   └── places.js
    ├── pages/
    │   ├── Details/
    │   └── Home/
    ├── theme/
    │   └── colors.js
    └── utils/
        └── normalizeText.js
```


## Roteiro básico de testes

1. Abra o aplicativo e observe o indicador de carregamento.
2. Confirme se os oito locais aparecem na lista.
3. Pesquise por `Relógio`.
4. Pesquise por `Parque`.
5. Pesquise por `Heliópolis`.
6. Pesquise por `relogio` sem acento.
7. Pesquise por `Aeroporto` e confirme a mensagem de lista vazia.
8. Toque em um cartão e abra a tela de detalhes.
9. Confira se os dados correspondem ao local selecionado.
10. Volte para a tela inicial e verifique se a pesquisa continua funcionando.


