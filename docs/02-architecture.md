
# AWS Global E-commerce Architecture

![AWS Global E-commerce Architecture](../diagrams/architecture.png)

## 1. Architecture Overview

The proposed infrastructure uses Amazon Web Services (AWS) to host and secure a global e-commerce website.

Amazon EC2 will host the website, Amazon CloudFront will deliver website content, AWS Web Application Firewall (AWS WAF) will enforce geographic access restrictions, and Amazon Route 53 will manage DNS resolution.

The architecture is designed to allow visitors from selected countries in Africa and Asia while restricting access from other geographical locations.

## 2. AWS Components

| AWS Component | Responsibility |
|---|---|
| Amazon Route 53 | Domain name registration and DNS management |
| Amazon CloudFront | Content delivery and caching |
| AWS WAF | Geographic access restrictions |
| Amazon EC2 | Website hosting |
| Security Groups | Control network traffic to EC2 |
| AWS Certificate Manager | SSL/TLS certificates for HTTPS |

## 3. Website Request Flow

The website request will follow this process:

1. A visitor enters the website's custom domain in a browser.
2. Amazon Route 53 resolves the domain name.
3. The request reaches the Amazon CloudFront distribution.
4. AWS WAF evaluates the request's geographical location.
5. If the visitor is from an approved country, the request is allowed.
6. CloudFront forwards the request to the EC2 origin when necessary.
7. Amazon EC2 processes the request and serves the website content.
8. CloudFront delivers the response to the visitor.

Requests from countries outside the approved geographical list will be blocked by AWS WAF.

## 4. Geographic Access Control

AWS WAF will use GeoMatch statements to identify the geographical origin of incoming requests.

The project will implement a country allowlist containing selected countries in Africa and Asia.

### Access Policy

- Allow: Selected African countries.
- Allow: Selected Asian countries.
- Block: Countries outside the approved list.

The geographical restrictions will be enforced at the CloudFront distribution level.

VPN connections will be used to test access from different geographical locations.

Note: AWS WAF geographic matching uses country codes rather than continent names. Therefore, individual country codes must be configured.

## 5. Origin Security

The EC2 instance will act as the origin server for CloudFront.

Security measures will include:

- Restricting unnecessary inbound network traffic.
- Configuring appropriate EC2 security groups.
- Preventing direct public access that bypasses CloudFront and AWS WAF.
- Using HTTPS to secure communication.
- Applying appropriate access permissions.

The origin access restriction will be tested independently to confirm that visitors cannot bypass the CloudFront distribution.

## 6. DNS and HTTPS Configuration

Amazon Route 53 will manage the website's domain name.

AWS Certificate Manager will provide the SSL/TLS certificate required for HTTPS.

The certificate will be configured for the CloudFront distribution in the required AWS Region (US East - N. Virginia).

The website will be accessed using a secure HTTPS connection.

## 7. Architecture Validation

The following tests will be conducted:

| Test | Expected Result |
|---|---|
| Domain resolution | Domain resolves correctly |
| Website accessibility | Website loads successfully |
| HTTPS connectivity | Secure connection established |
| Approved country access | Website accessible |
| Restricted country access | Request blocked |
| Direct EC2 origin access | Direct access blocked |
| VPN testing | Geographic restrictions behave as expected |

## 8. Rollback Considerations

Each AWS component will have a documented rollback or deletion procedure.

Rollback activities may include:

- Disabling or updating AWS WAF rules.
- Disabling the CloudFront distribution before deleting it.
- Removing DNS records.
- Removing the HTTPS certificate after dependent services are removed.
- Terminating the EC2 instance.
- Deleting unused security groups and other resources where appropriate.

All cleanup activities will be verified to prevent unnecessary AWS charges.

## 9. Architecture Design Considerations

The architecture prioritizes:

- Security through geographic access restrictions.
- Availability through CloudFront content delivery.
- Scalability through AWS infrastructure.
- Secure communication through HTTPS.
- Cost awareness through controlled resource deployment.
- Maintainability through documented deployment and rollback procedures.

## 10. Project Deliverables

The final implementation will include:

1. AWS architecture diagram.
2. EC2 website deployment.
3. CloudFront distribution.
4. AWS WAF geographic restrictions.
5. Custom domain configuration.
6. HTTPS configuration.
7. VPN testing evidence.
8. Deployment and rollback documentation.
