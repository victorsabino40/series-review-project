# ADR 002 - Uso de Nginx como API Gateway

## Contexto
O sistema possuía múltiplos serviços acessíveis em portas diferentes.

## Alternativas
- Acesso direto por portas
- Uso de API Gateway

## Decisão
Foi utilizado Nginx como reverse proxy para centralizar o acesso.

## Consequências
+ Melhor organização  
+ Simulação de ambiente real  
+ Facilidade para clientes  
- Configuração adicional  