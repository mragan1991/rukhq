# RukHQ Architecture

```mermaid
architecture-beta
    group web(cloud)[UI]
    group backend(cloud)[API]
    group integrations(cloud)[Integrations]
    
    
    service web_server(server)[Web] in web
    service api(server)[API] in backend
    service es(database)[Indexing] in backend
    service db(database)[Database] in backend
    service payroll(cloud)[Payroll] in integrations
    service auth(cloud)[Auth] in integrations

    web_server:B <--> T:api
    web_server:R --> T:auth
    api:L <--> T:es
    api:R <--> T:payroll
    api:B <--> T:db

    align column web_server api db
    align row es db payroll auth
```