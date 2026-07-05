# Angular Signals Cart — Angular Material Icons

Projeto completo com Angular Material, usando `mat-card`, `mat-icon`, `mat-mini-fab`, `mat-divider` e `mat-spinner`.

## Requisitos atendidos

- `signal` para a lista de itens;
- `computed` para calcular o total `(quantidade × preço)`;
- métodos para adicionar e remover itens;
- `output()` emitindo sempre que o total mudar;
- layout centralizado na página.

## Como rodar

```bash
npm install
npm start
```

Acesse:

```txt
http://localhost:4200
```

## Se der erro de dependência

```bash
rmdir /s /q node_modules
del package-lock.json
npm install
npm start
```
