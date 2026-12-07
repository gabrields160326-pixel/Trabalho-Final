# Diagrama de Casos de Uso — UML

```mermaid
flowchart LR
    V[Visitante / Estudante]
    A[Administrador do site]
    subgraph Sistema["Viva Sua Profissão"]
      UC1([Explorar profissões])
      UC2([Consultar conteúdos de carreira])
      UC3([Consultar habilidades])
      UC4([Baixar e-book])
      UC5([Enviar dúvida])
      UC6([Validar formulário])
      UC7([Atualizar conteúdos])
      UC8([Organizar materiais])
    end
    V --- UC1
    V --- UC2
    V --- UC3
    V --- UC4
    V --- UC5
    UC5 -. "<<include>>" .-> UC6
    A --- UC7
    A --- UC8
```

## Atores
- **Visitante/Estudante:** navega pelos conteúdos, consulta habilidades, baixa o e-book e envia dúvidas.
- **Administrador do site:** mantém os conteúdos e materiais atualizados.

## Casos de uso
Os casos foram escritos com verbos no infinitivo: explorar, consultar, baixar, enviar, validar, atualizar e organizar. O relacionamento `<<include>>` indica que enviar uma dúvida inclui validar os campos obrigatórios do formulário.

## Observação
O diagrama representa o comportamento previsto para o portal. No protótipo atual, o formulário valida os dados no navegador e armazena uma demonstração local; não há envio para servidor.
