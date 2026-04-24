# Documento de Arquitetura

## Contexto
Sistema para avaliação de episódios de séries.

## Problema
Não há ferramentas simples para avaliação por episódio.

## Arquitetura
- Microsserviços
- Comunicação REST
- API Gateway com Nginx

## Serviços
- series-service
- review-service

## Comunicação
review-service consulta series-service

## SLOs
- p95 < 100ms
- p99 < 500ms
- throughput > 100 req/s

## Observabilidade
- logs com correlation ID
- health check

## Performance
Testes mostram boa performance com baixa latência