Estrutura por módulo/curso/aula

- modules/moduleX/index.ts -> exporta nome do módulo e cursos
- modules/moduleX/courses/NOME_CURSO/_index.ts -> CourseDef com as lessons do curso
- modules/moduleX/courses/NOME_CURSO/<itemId>.ts -> Lesson editável (title, video.videoId, article)

Como editar uma aula
1) Abra o arquivo do itemId (ex.: modules/module1/courses/boasVindas/2078932.ts)
2) Edite title, video.videoId e article conforme necessário
3) Salve. A página de aula já vai usar esses dados automaticamente

Ordem de migração
- Estou migrando Módulo 1 completo primeiro (todos os cursos e aulas)
- Em seguida Módulo 2 e Módulo 3
- Removerei os arquivos antigos ao final, quando tudo estiver 100% migrado

