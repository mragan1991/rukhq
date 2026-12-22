# RukHQ Architecture

```mermaid
architecture-beta
    group web(cloud)[UI]
    group backend(cloud)[API]
    group integrations(cloud)[Integrations]
    
    
    service web_server(server)[Web] in web
    service api(server)[API] in backend
    service db(database)[Database] in backend
    service payroll(cloud)[Payroll] in integrations
    service auth(cloud)[Auth] in integrations
    service sms(cloud)[SMS/Email] in integrations

    web_server:B <--> T:api
    web_server:R --> L:auth
    api:R <--> T:payroll
    api:R --> T:sms
    api:B <--> T:db

    align column web_server api db
    align row web_server auth
    align row db payroll  sms
```