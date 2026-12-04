#include <Arduino.h>

const int sensor = 2;

void setup() {
  Serial.begin(9600);
}

void loop() {
  pinMode(sensor, OUTPUT);

  digitalWrite(sensor, LOW);
  delayMicroseconds(2);

  digitalWrite(sensor, HIGH);
  delayMicroseconds(10);

  digitalWrite(sensor, LOW);
  pinMode(sensor, INPUT);

  long duracao = pulseIn(sensor, HIGH, 30000);
  float distancia = duracao * 0.0343 / 2;

  if (duracao > 0) {
    Serial.println(distancia);
  }

  delay(50);
}