# BANCO DE DADOS - NN PLATFORM

Versão: 1.0

---

# Objetivo

O banco de dados foi projetado para suportar todos os módulos da NN Platform utilizando uma única estrutura.

---

# Autenticação

Tabela:
- auth.users (Supabase)

Responsável pelo login.

---

# Perfis

Tabela:
profiles

Responsável por armazenar informações adicionais dos usuários.

Campos:

- id
- nome
- email
- telefone
- tipo_usuario
- created_at

Tipos de usuário:

- administrador
- empresa
- restaurante
- pessoa

---

# Empresas

Tabela:
empresas

Campos:

- id
- profile_id
- nome_empresa
- cnpj
- telefone
- whatsapp
- endereco
- cidade
- estado
- logo
- created_at

---

# Serviços

Tabela:
servicos

Campos:

- id
- nome
- categoria
- descricao
- preco
- ativo

Exemplos:

- Cardápio Digital
- Tráfego Pago
- Vídeo
- Convite
- Ensaio IA

---

# Contratações

Tabela:
contratacoes

Campos:

- id
- profile_id
- servico_id
- status
- pagamento
- created_at

---

# Restaurantes

Tabela:
restaurantes

Campos:

- id
- empresa_id
- nome
- slug
- whatsapp
- logo
- banner
- cor_primaria
- cor_secundaria

---

# Categorias

Tabela:
categorias

Campos:

- id
- restaurante_id
- nome
- ordem
- ativo

---

# Produtos

Tabela:
produtos

Campos:

- id
- categoria_id
- nome
- descricao
- preco
- foto
- disponivel
- ordem

---

# Pedidos

Tabela:
pedidos

Campos:

- id
- restaurante_id
- cliente
- telefone
- endereco
- observacao
- status
- valor_total
- created_at

---

# Itens do Pedido

Tabela:
pedido_itens

Campos:

- id
- pedido_id
- produto_id
- quantidade
- preco

---

# Arquivos

Tabela:
arquivos

Campos:

- id
- profile_id
- nome
- url
- tipo
- created_at

---

# Pagamentos

Tabela:
pagamentos

Campos:

- id
- profile_id
- valor
- forma_pagamento
- status
- created_at

---

# Relatórios

Tabela:
relatorios

Campos:

- id
- profile_id
- titulo
- descricao
- arquivo
- created_at