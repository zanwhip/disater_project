Git Syntax Guide
1. git rebase
Description:Used to move or reapply commits from one branch to another. git rebase creates a cleaner commit history.  
Usage:  
git checkout feature-branch
git rebase main


2. git revert
Description:Creates a new commit that reverses the changes of a previous commit. Safe and does not alter commit history.  
Usage:  
git revert <commit-hash>


3. git reset
Description:Moves HEAD and the current branch to a specified commit. Has three modes:  

--soft: Keeps staged files.  
--mixed: Keeps changes in the working directory.  
--hard: Discards all changes.

Usage:  
git reset --soft HEAD~1


4. git cherry
Description:Compares two branches and shows commits present in the current branch but not in the upstream branch.  
Usage:  
git cherry <upstream>


5. git stash
Description:Temporarily saves changes in the working directory, allowing you to pause work and switch branches.  
Usage:  
git stash

Restore:  
git stash pop


6. git cherry-pick
Description:Selects and applies a specific commit from another branch to the current branch.  
Usage:  
git cherry-pick <commit-hash>


7. git reflog
Description:Displays the history of HEAD movements. Useful for recovering lost commits.  
Usage:  
git reflog

Restore:  
git reset --hard <commit-hash>


8. git commit --amend
Description:Modifies the most recent commit (content or message). Useful when you forget to add a file or make an error in the commit message.  
Usage:  
git add <file>
git commit --amend
