@echo off
REM Usage: push_to_github.cmd <git-repo-url>
SETLOCAL

IF "%1"=="" (
  echo Please provide the GitHub repository URL as the first argument.
  echo Example: push_to_github.cmd https://github.com/you/your-repo.git
  goto :eof
)

set REPO=%1

echo Initializing git repository in %cd%
if not exist .git (
  git init
) else (
  echo .git already exists
)

echo Adding files and committing
git add -A
git commit -m "Initial commit: frontend demo scaffold" || echo "Nothing to commit or commit failed"

echo Setting remote origin to %REPO%
git remote remove origin 2>nul || echo no remote to remove
git remote add origin %REPO%

echo Pushing to remote (branch: main). If your remote uses 'master' or another branch, update accordingly.
git branch -M main
git push -u origin main

echo Done. If push failed, check authentication and remote repo permissions.
