# Contributing to MediCore

Thanks for your interest in MediCore. This project is maintained like a real
product: small, reviewed changes, green CI, and a changelog entry for
everything user-visible.

## Ground rules

- Open an issue before large changes so the approach can be agreed first.
- Keep pull requests focused: one feature or fix per pull request.
- Match the existing code style in the part you touch.
- Add or update tests for backend changes.
- Update `CHANGELOG.md` under Unreleased for user-visible changes.

## Local setup

Full stack with Docker:

```bash
docker compose up --build
```

Backend only (needs PostgreSQL, or run the tests which use H2):

```bash
cd backend
mvn test
mvn spring-boot:run
```

Web dashboard:

```bash
cd web
npm install
npm run dev
```

Android: open `android/` in Android Studio and run the `app` configuration,
or build from the command line with Gradle:

```bash
cd android
gradle :app:assembleDebug
```

## Commit messages

Use clear, imperative messages, for example:

```text
Add expiry date filter to inventory search
Fix JWT expiration check in auth filter
```

## Security

Never commit real credentials, tokens or patient data. Report security
issues privately to the maintainer instead of opening a public issue.
