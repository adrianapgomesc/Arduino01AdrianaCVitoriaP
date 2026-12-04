# Flap Sensor

Jogo de navegador inspirado em Flappy Bird, controlado por um gesto da mão detetado pelo sensor ultrassónico e enviado pelo Arduino Uno R3.

## Componentes

- Arduino Uno R3
- Sensor ultrassónico HC-SR04 (ou compatível)
- Breadboard e fios macho-macho
- Cabo USB para ligar o Arduino ao computador

O LDR disponível não é usado nesta versão.

## Ligações

| Sensor ultrassónico | Arduino Uno |
|---------------------|-------------|
| VCC | 5V |
| GND | GND |
| TRIG | D9 |
| ECHO | D10 |

## Como funciona

O Arduino mede a distância continuamente. Quando uma mão se aproxima a 18 cm ou menos, envia `FLAP` pela porta série. O sensor só fica pronto para outro gesto depois de a mão se afastar para 30 cm ou mais. A página web lê essa mensagem e faz o pássaro bater as asas. Também é possível jogar com Espaço ou clicando no jogo.

## Executar

1. Abra este projeto no VS Code com a extensão PlatformIO.
2. Monte as ligações acima.
3. Faça upload do projeto para o Arduino Uno.
4. Sirva a pasta `web` num servidor local. No VS Code, pode usar a extensão Live Server e abrir `web/index.html`. Em alternativa, a partir da pasta do projeto:

   ```powershell
   python -m http.server 8000 --directory web
   ```

5. Abra `http://localhost:8000` no Chrome ou Edge.
6. Prima **Connect Arduino** e selecione a porta série do Uno. Não mantenha o Monitor Série aberto ao mesmo tempo.
7. Coloque a mão diante do sensor e aproxime-a para fazer o pássaro subir.

O jogo está em `web/`; a ligação série requer uma página servida em `localhost` e um navegador com suporte a Web Serial. Ajuste os limiares `flapDistanceCm` e `rearmDistanceCm` em `src/main.cpp` se a distância de deteção precisar de calibração.

## Ficheiros

- `src/main.cpp` — leitura do sensor e envio dos eventos `FLAP`.
- `web/index.html`, `web/style.css`, `web/game.js` — jogo e ligação à porta série.

## Uso de IA

O Copilot foi usado como apoio na criação do código e desta documentação. Teste o circuito e ajuste os limiares ao sensor usado.