# Flappy Bird - Sensor de distância

Jogo de navegador inspirado no jogo Flappy Bird, controlado por um gesto da mão - ou outra parte do cropo - detetado pelo sensor ultrassónico e enviado pelo Arduino Uno R3.

## Componentes

- Arduino Uno R3 e Base Shield
- Sensor ultrassónico
- Fios macho-macho
- Cabo USB para ligar o Arduino ao computador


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



# Flappy Bird - Sensor de distância

> Jogo de navegador inspirado no jogo Flappy Bird, controlado por um gesto da mão - ou outra parte do cropo - detetado pelo sensor ultrassónico e enviado pelo Arduino Uno R3.

![Fotografia principal do protótipo](media/foto-principal.jpg)

**Dupla:** Adriana Cardoso · M. Vitória Pina\
**Turma:** Turma L\
**Design de Inovação · Exercício Final de Computação Física · ESELx 2026/27**

---

## a) Conceito / Motivação

[Pensámos em adaptar o jogo do Flappy Bird, destinado principalmente para pessoas que gostam de jogar. A um nível mais avançado pensámos que poderia ter 2 vertentes interessantes: para pessoas com pouca mobilidade, conseguem jogar apenas com o movimento da cabeça, por exemplo. Outra vertente seria para as pessoas conseguirem exercitar, como por exemplo os mais velhos: é um jogo simples - quando jogado no telemóvel damos apenas uns cliques no ecrã. Se aplicado a uma escala maior, poderia até ser jogado com o prórprio movimento do corpo em si, acabando por se tornar num exercício físico. 

## b) Referências

[Referências conceptuais, artísticas e de design que sustentam o conceito. Para cada uma: link ou imagem + uma frase sobre o que se retira dela.]

- **[Autor / título da obra](https://link)** — [o que se retira desta referência]
- **[Autor / título da obra](https://link)** — [o que se retira desta referência]

![Referência visual](media/referencia-01.jpg)

## c) Inputs / Outputs

### Componentes

| Componente | Quantidade | Função no projeto | Input / Output |
|------------|-----------:|-------------------|----------------|
| Arduino UNO | 1 | Microcontrolador (MCU) | — |
| Base Shield | 1 | Microcontrolador (MCU) | — |
| Sensor ultrassónico | 1 | provoca movimento | Input |
| Ecrã Computador | 1 | vemos o resultado do movimento perante o sensor | Output |
| Grove 4 pinos macho-macho, cabo USB | 1 cada | Ligações e alimentação | — |

### Ligação ao computador (se existir)


| Sentido | O que circula pela porta série | Exemplo |
|---------|--------------------------------|---------|
| Computador → Arduino (input) | interação com sensor ultrassónico | distância de algo perante o sensor |
| Arduino → Computador (output) | valor do sensor enviado com `Serial.println()` | no ecrã do computador, o pássaro do Flappy Bird move-se em medida da distância de X sobre o sensor |

- **Sketch p5.js:** [link para o repositório]
- **GitHub Pages:** [link para a página]

## Esquema do circuito

[Esquema desenhado (Tinkercad, Fritzing ou à mão) e/ou fotografia legível da montagem. Indicar os pinos usados.]

![Esquema do circuito](media/esquema.png)

| Pino do Arduino | Ligado a |
|-----------------|----------|
| [A0] | [sinal do LDR] |
| [13] | [LED] |
| 5V / GND | [alimentação] |

## d) MCU + Algoritmo

### Como funciona

[Explicar a lógica: o que acontece no `setup()` (uma vez) e a cada volta do `loop()`. Pode ser texto, fluxograma ou pseudocódigo.]

```text
SE [condição, ex.: valor do sensor < limiar]
ENTÃO [ação, ex.: liga o LED]
SENÃO [ação, ex.: desliga o LED]
```

### Calibração

[Valores lidos no Serial Monitor e limiares escolhidos.]

| Situação | Valor lido |
|----------|-----------:|
| [ex.: luz ambiente] | [ ] |
| [ex.: sensor tapado] | [ ] |
| **Limiar escolhido** | **[ ]** |

### Código

O código está em [`src/main.cpp`](src/main.cpp) (projeto PlatformIO) e está comentado.

## e) Referências técnicas

[Outros projetos e soluções semelhantes, tutoriais e documentação usados. Para cada um: link + o que foi aproveitado.]

- **[Título do tutorial / projeto](https://link)** — [o que foi aproveitado: circuito, parte do código, biblioteca…]
- **[Título do tutorial / projeto](https://link)** — [o que foi aproveitado]

## Registo do protótipo

[Fotografias do protótipo e vídeo de demonstração (máx. 60 s).]

![Protótipo em uso](media/prototipo-01.jpg)

**Vídeo:** [link para YouTube / Vimeo, ou ficheiro em `media/`]

## Processo

[Dificuldades, iterações e decisões: o que não funcionou à primeira, o que mudou e porquê. Possível articulação com o projeto (com)FORMA.]

- **Iteração 1:** [ ]
- **Iteração 2:** [ ]

## Uso de IA

[Que ferramentas de IA foram usadas (ChatGPT, Claude, Copilot…) e para quê. Indicar que partes do código ou do texto foram geradas ou assistidas. Se não foi usada, escrever «Não foi usada IA».]

---

## Como reproduzir este projeto

1. Clonar o repositório e abri-lo no VSCode com a extensão **PlatformIO** (**PIO Home → Projects → Add Existing**).
2. Montar o circuito segundo o [esquema](#esquema-do-circuito).
3. Ligar o Arduino por USB e fazer **Upload**.
4. Abrir o **Serial Monitor** (9600 baud) para ver os valores lidos.

Guia completo: [Computação Física com Arduino](https://hacktoimprove.com/classes/Recursos/ComputacaoFisicaArduino/)