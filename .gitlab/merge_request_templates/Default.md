### Code review action items

<details>
<summary>Click this to collapse/fold the code review section</summary>

#### Pull request
- Is the code developed on an independent branch?
    - [ ] No
    - [ ] Yes

- Is the PR free of unnecessary files included in the commits (eg: external libraries, files that should be generated during build time, configs that should come from ENV vars, files containing secrets, etc)?
    - [ ] No
    - [ ] Yes

- [Optional] Are the commit messages well-written?
    - [ ] No
    - [ ] Yes

#### Functionality
- Does this code change do what it is supposed to do?
    - [ ] No
    - [ ] Yes

- [Optional] Does the code change have no impact on existing functionality and will it not create inconsistencies in other places?
    - [ ] No
    - [ ] Yes

#### Error Handling
- Does this code change handle errors correctly?
    - [ ] No
    - [ ] Yes

- Has all debugging code been removed from this code change?
    - [ ] No
    - [ ] Yes

- Does this code change produce proper logs and debugging information? Are log messages written in a way that enables easy debugging?
    - [ ] No
    - [ ] Yes

- Are error messages descriptive and user-friendly?
    - [ ] No
    - [ ] Yes

- Does this code change ensure that logs do not expose too much technical information that could lead to a security issue?
    - [ ] No
    - [ ] Yes

#### Architecture
- Is the code properly planned and designed from an architectural and design perspective? Does it integrate well with the rest of your system?
    - [ ] No
    - [ ] Yes

- Does this code change use appropriate frameworks, APIs, libraries, and services instead of custom code whenever possible?
    - [ ] No
    - [ ] Yes

- [Optional] Is the code modular enough?
    - [ ] No
    - [ ] Yes

- [Optional] Is the code simpler enough? Would another developer be able to easily understand and use this code when they come across it in the future?
    - [ ] No
    - [ ] Yes

- [Optional] Does the code have correct and well-designed automated tests?
    - [ ] No
    - [ ] Yes

- [Optional] Is the code in the PR free of unused or leftover symbols/objects/comments?
    - [ ] No
    - [ ] Yes

#### Coding standards & readability
- No hard coding, constants/configuration values are used when appropriate.
    - [ ] No
    - [ ] Yes

- Are function, method and variable names meaningful? Are modules located in appropriate and meaningfully named files, folders, and packages?
    - [ ] No
    - [ ] Yes

- [Optional] Are the coding standards checked automatically through checks in the CI pipelines?
    - [ ] No
    - [ ] Yes

- [Optional] No manual coding standards & code style checks were performed. Output from the CI jobs was used to asses this items.
    - [ ] No
    - [ ] Yes

#### Security & Privacy
- Is the code well written from a security perspective? It is up to the reviewer to decide how thoroughly the code should be analyzed, but some security aspects should always be considered. You can draw inspiration from OWASP Application Security Verification Guide (especially the OWASP Top 10 vulnerabilities).
    - [ ] No
    - [ ] Yes

- [Optional] Have all new dependencies been audited for security vulnerabilities? The audit should be done automatically, through the CI pipeline.
    - [ ] No
    - [ ] Yes

#### Performance
- Is this code change unlikely to have a significant negative impact on system performance or scalability?
    - [ ] No
    - [ ] Yes

- Is the right data storage system selected for the feature? Does this code change use some form of caching whenever appropriate?
    - [ ] No
    - [ ] Yes

- [Optional] Is the data managed in such a way that it can be stored and queried efficiently according to the expected volumes?
    - [ ] No
    - [ ] Yes
</details>
