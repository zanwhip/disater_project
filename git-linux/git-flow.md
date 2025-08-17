Git Flow Guide
Git Flow is a branching model for Git based on the workflow proposed by Vincent Driessen. This model facilitates smooth and flexible software development and management across different stages.
Main Branches

main: Contains the production-ready code.
develop: The main development branch, merged from feature branches.

Supporting Branches

feature/: Branches for new features, created from develop.
release/: Branches for preparing a release, created from develop.
hotfix/: Branches for urgent fixes, created from main.


Installing Git Flow
On macOS
brew install git-flow-avh

On Linux
sudo apt-get install git-flow


Initializing Git Flow
git flow init

Users will be prompted to set default branch names. It’s recommended to keep the default suggestions.

Managing Feature Branches
Create a feature branch:
git flow feature start <feature-name>

Finish a feature branch:
git flow feature finish <feature-name>

Push a feature branch to remote:
git flow feature publish <feature-name>

Track a feature branch from remote:
git flow feature track <feature-name>


Managing Release Branches
Create a release branch:
git flow release start <version>

Push a release branch to remote:
git flow release publish <version>

Finish a release branch:
git flow release finish <version>

This automatically merges into main, creates a tag, and merges back into develop.

Managing Hotfix Branches
Create a hotfix branch:
git flow hotfix start <version>

Finish a hotfix branch:
git flow hotfix finish <version>

This merges into main and develop, and creates a tag.

Summary of Git Flow Process

Initialize: git flow init
Development: feature start → code → feature finish
Release Preparation: release start → test → release finish
Production Fixes: hotfix start → fix → hotfix finish
Push tags and branches to remote as needed.
    