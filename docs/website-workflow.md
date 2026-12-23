# Website workflow

## User journey

```mermaid
flowchart TD
    Start["Open portal"] --> SignIn["Sign in"]
    SignIn -->|Forgot password| Support["Contact an internal administrator"]
    Admin -->|Reset user password| SupportReset["Set a replacement password"]
    SupportReset --> SignIn
    SignIn -->|Credentials accepted| Change{"Password change required?"}
    Change -->|Yes| Update["Change password"]
    Change -->|No| Home["Asset dashboard"]
    Update --> Home
    Home --> Assets["Browse or register assets"]
    Home --> Scan["Scan a QR code"]
    Assets --> Details["View asset details"]
    Scan --> Details
    Home --> History["View history or export reports"]
    Home -->|Admin role| Admin["Manage users and edit or delete assets"]
    Home -->|Sign out or session expires| SignIn
```

## Request and deployment flow

```mermaid
flowchart LR
    GitHub["GitHub main branch"] --> Railway["Railway deploys Express"]
    Railway --> Migrate["Run Knex migrations before listening"]
    Browser["Browser"] -->|HTTPS| Express["Express pages and API"]
    Migrate --> Express
    Express --> Access["Session, CSRF and role checks"]
    Access --> Services["Authentication and asset services"]
    Access -->|Store sessions| DB[("PostgreSQL")]
    Services -->|Users, assets and audit records| DB
```
