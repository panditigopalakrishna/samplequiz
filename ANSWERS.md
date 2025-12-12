# GitHub Actions Quiz - Quick Answer Reference

## Standard Questions (1-15)

1. **What is the difference between a job and a step in GitHub Actions?**
   - ✅ **A job is a collection of steps that run on the same runner; a step is a single task**

2. **What is a runner in GitHub Actions?**
   - ✅ **A server that runs your workflows**

3. **When do jobs run in parallel vs in sequence?**
   - ✅ **Jobs run in parallel by default unless 'needs' is specified**

4. **How does a matrix build work?**
   - ✅ **It runs a job multiple times with different variable values**

5. **What does the 'needs' keyword do in a job?**
   - ✅ **Specifies that a job must complete before this job runs**

6. **What is GITHUB_TOKEN?**
   - ✅ **An automatically generated token for authenticating with GitHub API**

7. **How do you use secrets in a workflow?**
   - ✅ **Using ${{ secrets.SECRET_NAME }} syntax**

8. **What is the purpose of actions/checkout?**
   - ✅ **To check out the repository code so the workflow can access it**

9. **What is caching and how does it help?**
   - ✅ **Storing dependencies/files to speed up subsequent workflow runs**

10. **What are composite actions?**
    - ✅ **Actions that combine multiple steps into a single reusable action**

11. **What is a reusable workflow?**
    - ✅ **A workflow that can be called from other workflows**

12. **What is the difference between GitHub-hosted and self-hosted runners?**
    - ✅ **GitHub-hosted are managed by GitHub; self-hosted are servers you manage**

13. **What does 'concurrency' do in a workflow?**
    - ✅ **Controls how many workflow runs can execute simultaneously**

14. **What are workflow permissions used for?**
    - ✅ **To control what the GITHUB_TOKEN can access**

15. **What is workflow_dispatch?**
    - ✅ **A trigger that allows manual workflow execution**

## Scenario Questions (16-20)

16. **You want a workflow that runs tests only when a pull request is opened or updated. Which YAML is correct?**
    - ✅ **Option A** - Uses `on: pull_request` with `types: [opened, synchronize]`

17. **You want to build and deploy only when code is pushed to the main branch. Which YAML is correct?**
    - ✅ **Option A** - Uses `on: push` with `branches: [main]`

18. **You want to test your Node.js app against versions 16, 18, and 20. Which YAML uses matrix strategy correctly?**
    - ✅ **Option A** - Uses `strategy.matrix` with `node-version: [16, 18, 20]`

19. **You want to cache npm dependencies to speed up builds. Which YAML correctly implements caching?**
    - ✅ **Option A** - Uses `actions/cache@v3` with proper cache key

20. **You want to upload build artifacts and download them in another job. Which YAML is correct?**
    - ✅ **Option A** - Uses `actions/upload-artifact@v3` and `actions/download-artifact@v3`

## Best Practice Questions (21-25)

21. **Why is checking in secrets to your repository not allowed?**
    - ✅ **Secrets become visible in commit history and can be accessed by anyone with repository access**

22. **Why should you pin actions to a specific version (e.g., actions/checkout@v4)?**
    - ✅ **To ensure consistent behavior and avoid breaking changes from action updates**

23. **What is least privilege access for permissions?**
    - ✅ **Granting only the minimum permissions necessary for the workflow to function**

24. **When should you use reusable workflows?**
    - ✅ **When you have common workflow logic that needs to be shared across multiple repositories or workflows**

25. **Should you use self-hosted runners for CI or heavy workloads?**
    - ✅ **Yes, self-hosted runners can be more cost-effective for heavy workloads and provide more control**

---

**Note:** All correct answers are **Option A** (index 0) in the original question data. However, the quiz shuffles the options, so the correct answer position will vary each time you take the quiz.

