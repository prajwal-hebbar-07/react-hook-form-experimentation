# Commit Message Template

## Format Structure

```
<type>(<scope>): <short single line description>

- <bullet point 1 with more details>
- <bullet point 2 with more details>
- <bullet point 3 with more details>
```

## Commit Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- **refactor**: A code change that neither fixes a bug nor adds a feature
- **perf**: A code change that improves performance
- **test**: Adding missing tests or correcting existing tests
- **build**: Changes that affect the build system or external dependencies
- **ci**: Changes to CI configuration files and scripts
- **chore**: Other changes that don't modify src or test files
- **revert**: Reverts a previous commit

## Scope Examples

- `auth` - Authentication related changes
- `ui` - User interface components
- `api` - API integration
- `config` - Configuration files
- `deps` - Dependencies
- `styles` - Styling and CSS

## Example Commit Messages

### Feature Addition
```
feat(auth): add user authentication system

- Implement login and registration forms with validation
- Add JWT token management and storage
- Create protected route components
- Add authentication context provider
- Include error handling for auth failures
```

### Bug Fix
```
fix(ui): resolve button alignment issue in mobile view

- Fix flexbox layout for mobile screens below 768px
- Adjust padding and margins for better spacing
- Update responsive breakpoints in CSS
- Test across multiple device sizes
```

### Refactoring
```
refactor(api): restructure API service layer

- Extract API calls into separate service modules
- Implement consistent error handling pattern
- Add request/response interceptors
- Update all components to use new service structure
- Improve type safety with TypeScript interfaces
```

### Documentation
```
docs(readme): update installation instructions

- Add pnpm installation steps
- Include environment variable setup
- Add troubleshooting section
- Update project dependencies list
```

