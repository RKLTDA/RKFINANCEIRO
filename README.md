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

## Conectar Google Sheets e criar a planilha de controle

1. Crie uma planilha Google e abra **Extensões → Apps Script**.
2. Cole o conteúdo de `Code.gs` no editor e salve.
3. No seletor de funções, escolha `setupWorkbook` e clique **Executar**. Autorize o script. Ele cria as abas **Resumo**, **Diagnósticos**, **Ganhos**, **Gastos** e **Investimentos**.
4. Em **Implantar → Nova implantação**, selecione **Aplicativo da Web**, execute como sua conta e permita acesso para **qualquer pessoa**. Essa implantação recebe os envios do site; copie a URL que termina em `/exec`.
5. Em `app.js`, preencha `SHEETS_ENDPOINT` com a URL entre aspas e envie a alteração ao GitHub.
6. Faça um envio de teste pelo site. O resumo, as linhas por categoria e o JSON completo entram nas respectivas abas.

O navegador mantém o preenchimento em `localStorage` durante o questionário. Compartilhe a planilha somente com pessoas autorizadas.

## Painel administrativo privado

O painel completo está em `admin-private` e deve ser implantado como um **segundo projeto Apps Script**, independente do endpoint público.

1. Acesse `script.google.com` e crie um projeto independente.
2. Copie `admin-private/Admin.gs` para o arquivo de script e crie um arquivo HTML chamado `Admin`, copiando `admin-private/Admin.html`.
3. Em **Configurações do projeto → Propriedades do script → Adicionar propriedade**, crie `RK_SPREADSHEET_ID` com o ID da planilha (trecho entre `/d/` e `/edit` da URL) e `RK_ADMIN_PASSWORD` com uma senha forte. Esses valores não ficam no HTML, no GitHub ou no site público.
4. Em **Implantar → Nova implantação → Aplicativo da Web**, escolha executar como você e acesso **Qualquer pessoa**. A página de login pode ser aberta, mas os dados só são retornados pelo servidor depois da senha correta. O endpoint público de recebimento e o painel de senha devem continuar em projetos separados.
5. Implante e abra a URL administrativa. Ela mostrará login por senha e, após autenticar, os totais e registros detalhados de todos os clientes. Há bloqueio temporário após oito tentativas incorretas em cinco minutos.
6. Abra o registro de um cliente e clique **Baixar PDF**. O navegador abrirá a janela de impressão; escolha **Salvar como PDF**. O documento inclui o dashboard, os campos detalhados e uma rubrica visual automática RK identificada como ilustrativa.

A senha é validada no Apps Script e o painel recebe um token temporário com validade de 30 minutos. O leitor também reconhece linhas antigas da aba **Diagnósticos** que foram gravadas antes da criação da aba **Resumo**. Não compartilhe a planilha publicamente.

## Conteúdo do diagnóstico

- Despesas: inclui Mercado (alimentação básica) e Cartão de crédito nos custos fixos, além das categorias de gastos variáveis. Na fatura do cartão, registrar apenas itens que não foram lançados em outras categorias evita duplicidade.
- Ganhos: renda fixa mensal, renda variável mensal e entradas eventuais.
- Investimentos: renda fixa e renda variável/alternativos, com saldo e valor investido mensalmente.
- Painel: necessidades/custos fixos até 50%, desejos até 30% e aportes com meta de 30% (20% a 30% aparece como faixa intermediária), além de saldo recorrente, perfil indicativo e sugestões de ajuste.

As referências de perfil são orientativas e não substituem planejamento financeiro individual. Os dados dependem dos valores informados pela pessoa.

## RK Invest Plus

O diagnóstico direciona **ATENÇÃO** e **PLANO DE AÇÃO URGENTE** para `rk-invest-plus-curso.html` e perfis **MEDIANO**, **BOM** e **ÓTIMO** para `rk-invest-plus-investimentos.html`. As páginas e os roteiros do curso estão incluídos no pacote. O preço apresentado é R$ 134,99, mas o botão de matrícula só poderá receber pagamento após conectar um checkout (por exemplo, Mercado Pago ou Stripe) e definir política de acesso, reembolso e atendimento.

A página de investimentos está pronta como estrutura de produto, mas não anuncia preços ao vivo até existir provedor contratado e autorização comercial adequada. Para dados da B3 exibidos a clientes, verifique contrato, custos e permissões de distribuição. Uma chave de API comercial não deve ser exposta no JavaScript público do GitHub Pages; use um serviço de backend como intermediário.

Os roteiros completos de seis aulas e as folhas de atividades estão em `RK-Invest-Plus-Roteiros-do-Curso.md`.
