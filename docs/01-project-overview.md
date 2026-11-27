# Global E-commerce Website Deployment on AWS

## 1. Project Overview

This project involves designing and deploying a globally hosted e-commerce website using Amazon Web Services (AWS).

The website will be hosted on an Amazon EC2 instance, with Amazon CloudFront providing content delivery and AWS Web Application Firewall (AWS WAF) enforcing geographic access restrictions.

The website will be accessible only to visitors connecting from selected countries in Africa and Asia. Visitors from other geographical regions will be denied access.

Amazon Route 53 will manage the custom domain name, while AWS Certificate Manager (ACM) will provide the SSL/TLS certificate required for HTTPS communication.

The project will also demonstrate geographic access restrictions through VPN-based testing from permitted and restricted locations.

## 2. Business Requirements

The project has the following requirements:

1. Host a functional e-commerce website on an Amazon EC2 instance.
2. Associate a custom domain name with the website.
3. Allow website access from selected countries in Africa and Asia.
4. Restrict access from countries outside the configured geographic allowlist.
5. Demonstrate geographic access restrictions using a VPN.
6. Implement appropriate security controls to protect the website and its AWS infrastructure.
7. Enable secure communication through HTTPS.

## 3. Project Objectives

- Deploy a functional e-commerce website on AWS.
- Configure Amazon CloudFront to distribute website content.
- Implement geographic access restrictions using AWS WAF.
- Configure a custom domain name using Amazon Route 53.
- Enable HTTPS using AWS Certificate Manager.
- Secure the EC2 origin against unauthorized direct access.
- Test website accessibility from permitted and restricted geographical locations.
- Document deployment, configuration, testing, troubleshooting, rollback, and cleanup procedures.

## 4. Proposed AWS Services

| AWS Service | Purpose |
|---|---|
| Amazon EC2 | Hosts the e-commerce website |
| Amazon CloudFront | Distributes website content |
| AWS WAF | Enforces geographic access restrictions |
| Amazon Route 53 | Manages domain name resolution |
| AWS Certificate Manager (ACM) | Provides an SSL/TLS certificate for HTTPS |
| Amazon VPC | Provides the network environment |
| Security Groups | Controls inbound and outbound traffic to EC2 |

## 5. Geographic Access Control

AWS WAF geographic matching (GeoMatch) rules will be configured to allow visitors from selected countries in Africa and Asia while blocking visitors from other geographical regions.

**Important:** AWS WAF uses individual country codes rather than continent-level rules. Therefore, an explicit allowlist of selected African and Asian countries will be configured.

VPN-based testing will be used to demonstrate access from permitted and restricted geographical locations.

## 6. Security Considerations

The following security measures will be implemented:

- Configure AWS WAF to enforce geographic access restrictions.
- Prevent direct public access to the EC2 origin from bypassing CloudFront and AWS WAF.
- Configure Security Groups to allow only necessary network traffic.
- Use HTTPS to encrypt communication between visitors and the website.
- Apply the principle of least privilege when configuring AWS IAM permissions.
- Protect AWS credentials, private keys, and other sensitive information.
- Monitor AWS resource usage and associated costs.

## 7. Project Deliverables and Evidence

The project will produce the following deliverables:

- Deployed e-commerce website hosted on Amazon EC2.
- AWS architecture diagram.
- CloudFront distribution configuration.
- AWS WAF geographic access control rules.
- Custom domain name configuration.
- HTTPS configuration and validation.
- Screenshots of EC2, networking, CloudFront, and WAF configurations.
- VPN-based geographic access testing results.
- GitHub repository containing project documentation.
- Deployment, troubleshooting, rollback, and cleanup procedures.
- Final project report.

## 8. Success Criteria

The project will be considered successful when:

- The e-commerce website is accessible through its custom domain.
- HTTPS is configured and working correctly.
- Visitors connecting from permitted countries can access the website.
- Visitors connecting from restricted countries are denied access.
- Direct access to the EC2 origin cannot bypass the geographic restrictions.
- VPN testing demonstrates the expected geographic access behaviour.
- All major deployment and security configurations are documented.

## 9. Project Scope

This project focuses on deploying and securing a demonstration e-commerce website using AWS infrastructure.

It covers website hosting, content delivery, geographic access control, domain configuration, HTTPS, security, and testing.

It does not aim to build a complete commercial e-commerce platform with production payment processing or real customer transactions.

## 10. Cost Management

AWS resources used in this project may incur charges, including EC2, CloudFront, AWS WAF, Route 53, and domain registration.

Resource usage will be monitored throughout the project. Resources that are no longer required will be removed during the cleanup phase to minimize unnecessary costs.