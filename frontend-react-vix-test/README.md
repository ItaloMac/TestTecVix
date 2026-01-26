## Vituax VM Management Platform

### Credenciais de acesso

Admin:
  Email: admin@vituax.com
  Senha: Admin@123

Manager:
  Email: manager@vituax.com
  Senha: Manager@123

Member:
  Email: member@vituax.com
  Senha: Member@123


### Minhas modificações

- Melhora na separação de responsabilidade, retirando da camada de aplicação consultas diretas ao banco com Prisma.
- Implementação de middleware de assinatura de validade.
- Implementei eventos em tempo real com socket.io tanto na funções start/stop da VM, quanto nas de criação, atualização e exclusão.
- Optei por mockar os dados dos gráficos no backend para simular um cenário real de consumo de API. Assim, o frontend já nasce preparado para trocar o mock por dados reais sem refatoração

### Soluções desenvolvidas

Autenticação e Autorização

- Implementar as rotas de CRUD para usuários
- Implementar rota de login do usuário
- Implementar tela de login /login
- Implementar rota de register do usuário
- Implementar tela de register /register
- Implementar autenticação com token JWT
- Proteger as rotas da aplicação (exceto login e register) para que somente usuários logados possam acessar
- Adicionar credenciais de usuários de teste no README e/ou .env.example

Updates no Banco de Dados

- Adicionar coluna pass na tabela VM (senha da VM, respeitando regras de segurança)
- Adicionar coluna location do tipo ETaskLocation na tabela VM
- Adicionar coluna hasBackup na tabela VM

Funcionalidades da Home Page

VM Card List:

- Implementar a função de start da VM
- Implementar a função de stop da VM
- Implementar os gráficos (mocados) de Uso de CPU
- Implementar os gráficos (mocados) de Uso de Memória

Criação de VM

- Implementar a lista dropdown dos sistemas operacionais
- Implementar corretamente a criação de uma VM
- Possibilitar a aceitação de configurações dos cards de sugestão

Gerenciamento de VMs (My VMs)

Filtros:

- Implementar filtro de pesquisa (busca por nome)
- Implementar filtro por status da VM
- Implementar filtro por MSP/BrandMaster
- Implementar filtro "Apenas minhas VMs" (VMs exclusivas da mesma BrandMaster do usuário logado)

Ações:

- Possibilitar stop/start da VM pela tabela
- Possibilitar stop/start da VM pelo modal de edição

Modal de Edição:

- Trazer corretamente as informações da VM no modal
- Possibilitar editar: senha da VM
- Possibilitar editar: nome da VM
- Possibilitar editar: vCPU
- Possibilitar editar: Memória
- Possibilitar editar: Disco
- Possibilitar editar: habilitar/desabilitar backup

Exclusão:

- Possibilitar deletar VM (somente usuários tipo admin podem deletar)

