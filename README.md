# Flappy Bird - Sensor de distância

> Jogo de navegador inspirado no jogo Flappy Bird, controlado por um gesto da mão - ou outra parte do corpo - detetado pelo sensor ultrassónico e enviado pelo Arduino Uno R3.


![alt text](arduino_prototipo.jpeg)

**Dupla:** Adriana Cardoso · M. Vitória Pina\
**Turma:** Turma L\
**Design de Inovação · Exercício Final de Computação Física · ESELx 2026/27**

---

## a) Conceito / Motivação

[Pensámos em adaptar o jogo do Flappy Bird, destinado principalmente para pessoas que gostam de jogar. A um nível mais avançado pensámos que poderia ter 2 vertentes interessantes: para pessoas com pouca mobilidade, conseguem jogar apenas com o movimento da cabeça, por exemplo. Outra vertente seria para as pessoas conseguirem exercitar, como por exemplo os mais velhos: é um jogo simples - quando jogado no telemóvel damos apenas uns cliques no ecrã. Se aplicado a uma escala maior, poderia até ser jogado com o prórprio movimento do corpo em si, acabando por se tornar num exercício físico. 

## b) Referências

- **Real-Life, Playable Version of “Flappy Bird” Inside a Box https://www.instructables.com/Real-Life-Playable-Version-Of-Flappy-Bird-Inside-A** - como queríamos recriar um jogo, comecámos a ver referências de jogos. Achámos que o Flappy Bird, por ser um jogo simples mas intemporal, fazia todo sentido: mas invés de ser um sensor de toque, ser um sensor de distância.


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

![alt text](arduino_montagem.jpeg)

| Pino do Arduino | Ligado a |
|-----------------|----------|
| D2 | Sinal do sensor ultrassónico (porta digital D2 da Base Shield) |
| 5V | Alimentação do sensor ultrassónico |
| GND | Terra (GND) do sensor ultrassónico |

## d) MCU + Algoritmo

### Como funciona

O código começa por executar a função setup(), que é chamada apenas uma vez e serve para iniciar a comunicação série entre o Arduino e o computador. A função loop() é executada continuamente: o Arduino configura o pino 2 como saída para enviar um impulso ultrassónico e, de seguida, como entrada para receber o sinal refletido pelo objeto (por exemplo a mão de quem está a jogar). Através da função pulseIn(), mede o tempo que o sinal demora a regressar e calcula a distância da X ao sensor em centímetros. Se o sensor receber um sinal válido (duracao > 0), envia o valor da distância para o computador através da comunicação série, permitindo que o jogo interprete esse valor Deste modo, o pássaro sobe e desce, variando pelos centímetros de distância. Parando de receber essa informação, o pássaro cai.

```text
SE a duração do sinal recebido pelo sensor for superior a 0 (duracao > 0),
ENTÃO o Arduino calcula a distância de X ao sensor e envia o valor para o computador através da comunicação série.
SENÃO, não envia nenhum valor e continua a repetir o processo de medição.
```

### Código

O código está em [`src/main.cpp`](src/main.cpp) (projeto PlatformIO) e está comentado.

## e) Referências técnicas


- **Target Distance Game with Arduino, HC-SR04 & Python https://www.hackster.io/saya30459/target-distance-game-with-arduino-hc-sr04-python-6d3710** - através deste projeto, retirámos a ideia de usar o sensor de distância para controlar o pássaro do Flappy Bird. Foi também um ponto de partida para compreender os componentes finais para montar o circuito.

## Registo do protótipo

![alt text](arduino_pc.jpeg)

**Vídeo:**
https://youtu.be/hz4PrGb4Y1c?is=M9qZvpgs4u60xTpr

## Processo

- Inicialmente tivemos dificuldade a perceber os componentes, mesmo com a ajuda do ChatGPT, mas com a Base Shield conseguimos que ficasse mais simples.
- A estética do jogo também passou por várias hipóteses até chegar ao final. Com a inspiração nos jogos de arcada chegámos a um que gostássemos.

## Uso de IA

Usámos o ChatGPT Plus para nos ajudar a compreender que componentes precisávamos para construir o Arduino, e que peças precisávamos de montar. Na parte do index.html recorremos também ao ChatGPT Plus para construir a parte estética.

---

## Como reproduzir este projeto

1. Clonar o repositório e abri-lo no VSCode com a extensão **PlatformIO** (**PIO Home → Projects → Add Existing**).
2. Montar o circuito segundo o [esquema](#esquema-do-circuito).
3. Ligar o Arduino por USB e fazer **Upload**.
4. Abrir o **Serial Monitor** (9600 baud) para ver os valores lidos.

Guia completo: [Computação Física com Arduino](https://hacktoimprove.com/classes/Recursos/ComputacaoFisicaArduino/)