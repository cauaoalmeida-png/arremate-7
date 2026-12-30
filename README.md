# Arremate 7

Jogo de fut 7 em pixel art que roda no navegador. Você escolhe um entre 24 clubes, monta o time num leilão, treina habilidades e entrosamento e resolve os lances decisivos na mão, em busca do acesso, do título e da Copa.

Jogar: https://cauaoalmeida-png.github.io/arremate-7/

## Como funciona

- HTML, CSS e JavaScript puros. Bonecos, estádio e sons são gerados por código, sem arquivos de imagem ou áudio.
- Login por e-mail ou Google com Firebase Authentication.
- Progresso no Cloud Firestore, comprimido, com cópia local para jogar sem internet e aviso quando dois aparelhos ficam com jogos diferentes.

## Jogar com os amigos

Uma pessoa cria a sala e manda o código. Cabem de 2 a 20. O leilão é ao vivo, e depois cada um joga cinco ataques contra o time do outro, com tabela e campeão.

- Um dos celulares da sala cuida do relógio e dos lances. Se ele cair, outro assume.
- As mensagens passam por servidores MQTT públicos, feitos pra teste, e vão cifradas com o código da sala. Pra lançar de verdade, troque por um servidor próprio: basta definir `window.ONLINE = ['wss://seu-servidor/mqtt']` em `config.js`.

## Rodar no computador

```
python -m http.server 8000
```

Abra http://localhost:8000. Sem o Firebase configurado, o jogo funciona no modo sem conta.

## Privacidade

A política está em `privacidade.html` e os termos em `termos.html`. Se mudarem de um jeito que afete as pessoas, troque também `VERSAO` no código: o jogo pede o aceite de novo. As coleções `saves` (progresso) e `contas` (aceite) só abrem pro dono da conta.

## Ligar as contas

1. No console do Firebase, crie um projeto.
2. Em Authentication, ative E-mail/senha e Google. Nas configurações, adicione o domínio do site aos domínios autorizados.
3. Em Firestore Database, crie o banco no modo de produção e publique as regras de `firestore.rules`.
4. Registre um app da Web e cole o bloco `firebaseConfig` em `config.js`.
