# Tech@Home Adaptive Room View

![Tech@Home](assets/logo.png)

**Target release / Release preparada:** `1.0.1`

Vista adaptativa Quiet Luxury para uma área do Home Assistant. Descobre iluminação, estores, climatização, temperatura e humidade através dos registos nativos, sem IDs de clientes no código. Independent of the classic Tech@Home Room Card; both resources may remain installed.

## Funcionalidades / Features

- Descoberta por `area_id`, device/entity registries and labels.
- Configuração mínima e editor visual / minimum YAML and visual editor.
- Estados indisponíveis, cleanup de subscriptions e reconexão.
- Toque simples em luzes: ligar/desligar; toque prolongado (500 ms) em entidades `light`: More Info nativo para brilho, cor e efeitos suportados. / Tap toggles; hold opens native More Info. Switch behavior unchanged.
- Custom element preservado: `techathome-room-view`.

## Pré-requisitos / Prerequisites

Home Assistant com acesso frontend aos registos nativos. A instalação foi funcionalmente aceite pelo integrador em LAB em 2026-12-15, incluindo conta não administradora; este facto não substitui CI nem validação HACS real.

## Instalação HACS / HACS installation

Adicionar `https://github.com/techathome21/techathome-room-view` como repositório personalizado, categoria **Dashboard**, instalar uma release e recarregar o frontend. O recurso Lovelace deve ser JavaScript module; HACS normalmente o gere automaticamente.

## Instalação manual / Manual installation

Copiar `techathome-room-view.js` para `/config/www/`, adicionar `/local/techathome-room-view.js` como recurso `module` e limpar o cache do frontend.

```yaml
type: custom:techathome-room-view
area_id: escritorio
grid_options:
  columns: full
```

O integrador cria manualmente a vista e o respetivo Navigation Path. Labels devem ser aplicadas às entidades finais; evitar grupos sobrepostos que possam comandar membros fora do âmbito.

## Atualização, rollback e troubleshooting / Upgrade, rollback and troubleshooting

Antes de atualizar, guardar YAML e release atual. No HACS, voltar a uma das últimas releases; manualmente, restaurar o ficheiro JS anterior. Se o cartão não surgir, confirmar filename, URL `module`, cache e `area_id`. Entidades desativadas ou indisponíveis não são comandadas.

## Limitações conhecidas / Known limitations

Sem geração automática de dashboards. Browser/Playwright e instalação HACS real ainda requerem validação. Multimedia e histórico não pertencem a esta release.

Related: [Home Card](https://github.com/techathome21/techathome-home-card), [classic Room Card](https://github.com/techathome21/techathome-room-card), Lighting View and Covers View.

## Licença / License

MIT — ver [LICENSE](LICENSE). SPDX-License-Identifier: `MIT`.
