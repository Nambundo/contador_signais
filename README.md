# Angular Signals Cart — Angular Material Icons

Projeto completo com Angular Material, usando `mat-card`, `mat-icon`, `mat-mini-fab`, `mat-divider` e `mat-spinner`.

Link : https://contador-signais-ccpj.vercel.app/

<img width="607" height="837" alt="Captura de tela 2026-07-05 204623" src="https://github.com/user-attachments/assets/88c137f0-c9ac-4f84-8f45-9c354c448341" />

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
