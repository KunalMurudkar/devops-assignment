# DevSecOps Assignment – Secure CI/CD on Google Cloud

## Project Overview

This project demonstrates a complete DevSecOps workflow where infrastructure security is enforced through a CI/CD pipeline. The setup uses Infrastructure as Code (Terraform) on Google Cloud Platform, a Jenkins pipeline for automation, and Trivy for infrastructure security scanning.

An insecure firewall configuration is intentionally introduced to simulate a real-world cloud security issue. The vulnerability is detected by Trivy during the Jenkins pipeline execution, causing the build to fail. The configuration is then remediated using least-privilege principles, after which the pipeline passes successfully.

The project shows how security can be embedded early in the DevOps lifecycle rather than being handled after deployment.

---

## Architecture Explanation

### High-Level Flow

1. Source code is pushed to the GitHub repository  
2. Jenkins pipeline is triggered automatically  
3. Jenkins stages:
   - Checkout source code
   - Run Trivy scan on Terraform configuration
   - Fail the build if CRITICAL vulnerabilities are found
4. Terraform provisions infrastructure on Google Cloud Platform
5. A web application is deployed and accessed using a public IP

### Security Enforcement Point

The Jenkins pipeline acts as a security gate. Infrastructure deployment is blocked when Trivy detects critical misconfigurations, ensuring insecure resources are not deployed.

---

## Cloud Provider Used

- Google Cloud Platform (GCP)
  - VPC Network
  - Compute Engine Virtual Machine
  - Firewall Rules

---

## Tools and Technologies

| Category | Tool |
|-------|------|
| Cloud | Google Cloud Platform |
| Infrastructure as Code | Terraform |
| CI/CD | Jenkins |
| Security Scanning | Trivy |
| Containerization | Docker |
| Application | Static Web Application (HTML, CSS, JavaScript) |
| Version Control | GitHub |

---

## Repository Structure

devops-assignment/
│
├── Jenkinsfile
├── docker-compose.yml
├── README.md
│
├── app/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── Dockerfile
│   └── README.md
│
├── terraform/
│   ├── provider.tf
│   ├── terraform.tfstate
│   └── terraform.tfstate.backup
│
└── .gitignore


---

## Before and After Security Report

### Initial (Failing State)

- Firewall rule allowed SSH (port 22) from `0.0.0.0/0`
- Trivy detected a CRITICAL security vulnerability
- Jenkins pipeline failed as expected

![Jenkins failing due to security vulnerability](screenshots/Jenkins-Fail.png)
- Jenkins pipeline failure
- Trivy vulnerability report

---

### Final (Secured State)

- SSH access restricted to a specific trusted CIDR range
- Firewall follows least-privilege principles
- Trivy scan passes successfully
- Jenkins pipeline completes without errors

![Jenkins pipeline success](screenshots/Jenkins-Pass.png)
- Jenkins pipeline success

---

## AI Usage Log

### AI Tool Used
ChatGPT (OpenAI)

### Exact AI Prompt Used

I am working on a devsecops assignment where infrastructure security is enforced using a cicd pipeline.

I have uploaded the following artifacts for context.

1. A trivy infrastructure security scan report generated from my jenkins pipeline.  
2. The jenkins console output showing the pipeline failure.  

Please analyze these inputs and help me with the following.

Identify and clearly explain the security vulnerability reported by trivy, including:

1. Which terraform resource and configuration caused the issue.  
2. Why this is considered a critical security risk in a cloud environment.  
3. What real world attack scenarios this vulnerability could lead to.

Suggest precise and minimal terraform changes to remediate the issue.

1. Focus on secure by default and least privilege principles.  
2. Avoid unnecessary architectural changes.  
3. Clearly show what needs to be changed and why.

Explain how the recommended changes improve the overall security posture, specifically in terms of:

1. Reduced attack surface.  
2. Compliance with cloud security best practices.  
3. Why the trivy scan should pass after applying the fix.

This fix will be applied manually and revalidated by re running the jenkins pipeline, so clarity and correctness of the recommendation are important.  
Please prioritize explanation and reasoning first, followed by the suggested terraform configuration update.


## Summary of Identified Risks

The Trivy infrastructure security scan identified a **critical misconfiguration** in the Terraform-based firewall rules defined for the Google Cloud environment.

The issue originated from the `google_compute_firewall` resource where **ingress traffic was allowed from `0.0.0.0/0`** (the entire public internet) for sensitive ports, including **SSH (port 22)**. This configuration exposes the virtual machine directly to the internet without any restriction.

Such unrestricted access is considered a critical security risk in cloud environments because publicly reachable SSH services are common targets for automated attacks, brute-force attempts, and exploitation of unpatched vulnerabilities. In a real-world scenario, this could lead to unauthorized access, full system compromise, and potential lateral movement within the cloud network.

As a result, Trivy flagged this misconfiguration under rule `AVD-GCP-0027` and caused the CI/CD pipeline to fail, correctly enforcing security controls at build time.


## How AI-Recommended Changes Improved Security

The AI-recommended remediation focused on **secure-by-default** and **least-privilege** principles while avoiding unnecessary architectural changes.

The fix involved:
- Restricting SSH (port 22) access to a **specific trusted IP address (`/32` CIDR)** instead of allowing global access.
- Separating firewall rules so that **public HTTP access (port 80)** remains open only where required, while sensitive management access is tightly controlled.

These changes significantly improved the overall security posture by:
- **Reducing the attack surface**, ensuring that administrative access is no longer exposed to the public internet.
- **Aligning the infrastructure with cloud security best practices** recommended by Google Cloud and enforced by Trivy.
- **Allowing the Trivy scan to pass**, as no firewall rule now permits unrestricted ingress for sensitive ports.

This demonstrates an effective DevSecOps workflow where security issues are detected early, remediated through minimal code changes, and validated automatically through the CI/CD pipeline.

---

## Jenkins Pipeline

The Jenkins pipeline performs the following:

- Pulls source code from GitHub
- Runs Trivy configuration scan on Terraform files
- Fails the build on CRITICAL findings
- Passes after infrastructure is secured

---

## Application Verification

The application is a containerized static web application served via Docker and deployed on a GCP virtual machine.

**Verification:**
- Accessed using the VM’s public IP
- Application loads successfully in the browser

![Application running on cloud public IP](screenshots/Application-running.png)

---

## Demo Video

A 5–10 minute screen recording demonstrating:

- Jenkins pipeline execution
- Trivy scan failure and success
- Terraform deployment
- Application running on the cloud public IP

**Video Link:**  
([Demo Link](https://drive.google.com/file/d/1hnECVcZ0-0txVo2WhhtxnH-TAQWqTfej/view?usp=sharing))


---

## Conclusion

This project demonstrates a practical DevSecOps implementation where security is enforced automatically during infrastructure deployment. By integrating Trivy into the CI/CD pipeline, insecure configurations are detected early, reducing risk and improving cloud security posture.
