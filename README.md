# RK Financeiro

Site estático para GitHub Pages. O questionário separa despesas fixas e variáveis por categoria, registra três tipos de renda, dois grupos de investimentos e apresenta um resumo com comparativo 40/30/30.

## Passo a passo: publicar no GitHub Pages

1. Entre em [github.com](https://github.com) e crie um repositório novo. Para um endereço no formato `usuario.github.io`, use esse nome como nome do repositório; para um endereço de projeto, escolha qualquer nome.
2. Abra a pasta `rk-financeiro` deste pacote no computador. Envie **o conteúdo de dentro dela** para a raiz do repositório: `index.html`, `styles.css`, `app.js`, `Code.gs`, `README.md` e a pasta `assets`.
3. No GitHub, abra **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Em **Branch**, selecione `main` e a pasta `/ (root)`. Clique em **Save**.
5. Aguarde o GitHub publicar a página. O endereço aparecerá nessa tela, geralmente como `https://usuario.github.io/nome-do-repositorio/`.
6. Abra esse endereço. Para atualizar o site depois, envie os arquivos alterados ao mesmo repositório.

Se preferir enviar pelo terminal, abra o PowerShell dentro da pasta `rk-financeiro`, inicialize o repositório Git, conecte-o ao repositório criado no GitHub e envie os arquivos para a branch `main`.

## Conectar Google Sheets

1. Crie uma planilha Google e abra **Extensões → Apps Script**.
2. Cole o conteúdo de `Code.gs` e salve.
3. Em **Implantar → Nova implantação**, selecione **Aplicativo da Web**. Execute como sua conta e permita acesso para **qualquer pessoa**. Autorize o script e copie a URL que termina em `/exec`.
4. Em `app.js`, preencha `SHEETS_ENDPOINT` com essa URL entre aspas. Exemplo: `const SHEETS_ENDPOINT = 'https://script.google.com/macros/s/SEU_ID/exec';`. Envie a alteração ao GitHub.
5. Faça um envio de teste. A aba **Diagnósticos** será criada automaticamente com uma linha por preenchimento e o JSON completo das respostas.

O navegador mantém o preenchimento em `localStorage` enquanto a pessoa responde. O envio à planilha acontece após a etapa de contato; mantenha a URL do Apps Script privada da mesma forma que qualquer endpoint que recebe dados pessoais e compartilhe a planilha somente com pessoas autorizadas. A página não guarda as respostas em nenhum outro servidor próprio.

## Conteúdo do diagnóstico

- Despesas: moradia, utilidades, transporte, saúde, educação, assinaturas, dívidas, seguros/impostos, alimentação fora, mercado extra, lazer, vestuário, cuidados pessoais, transporte por app, farmácia, presentes, manutenção da casa e pets.
- Ganhos: renda fixa mensal, renda variável mensal e entradas eventuais.
- Investimentos: renda fixa e renda variável/alternativos, com saldo e valor investido mensalmente.
- Painel: gastos e aportes comparados às referências 40/30/30, saldo recorrente, perfil indicativo e sugestões de ajuste.

As referências de perfil são orientativas e não substituem planejamento financeiro individual. Os dados dependem dos valores informados pela pessoa.
