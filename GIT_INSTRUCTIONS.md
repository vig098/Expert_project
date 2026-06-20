# How to push this project to GitHub (Windows cmd)

1. Open `cmd.exe` and navigate to the project root:

```
cd C:\ExpertisePlatform
```

2. Run the helper script with your repository URL:

```
push_to_github.cmd https://github.com/your-username/Expertise_platform.git
```

Notes and cautions:
- The script will `git init` if no repository exists, create a commit and push to `main`.
- If your remote repository requires a different default branch (e.g., `master`), either change the branch command in the script or push accordingly.
- Authenticate with GitHub (PAT or credential manager) when prompted. If you use HTTPS and have 2FA, use a Personal Access Token.
- The script will not overwrite the remote history unless you force push. If there is existing content in the remote, review before pushing.

Manual steps (if you prefer them):

```
cd C:\ExpertisePlatform
git init
git add -A
git commit -m "Initial commit: frontend demo scaffold"
git remote add origin https://github.com/your-username/Expertise_platform.git
git branch -M main
git push -u origin main
```

If you get an authentication error, ensure you have git credentials set up. For GitHub, prefer using a PAT stored in the Windows credential manager.
