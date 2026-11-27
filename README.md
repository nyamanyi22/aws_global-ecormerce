# Global E-commerce AWS Capstone

A capstone project for a demo e-commerce storefront and its proposed AWS hosting and security architecture. The storefront is a static HTML, CSS, and vanilla JavaScript site; the AWS documentation describes a target deployment using CloudFront and geographic access controls.

> **Project status:** The repository contains the storefront, architecture documentation, and screenshots of initial AWS networking and EC2 setup. The current screenshots do not demonstrate a complete CloudFront, WAF, Route 53, or HTTPS deployment, or geographic access tests. Treat those items as planned until implementation and test evidence are added.

## Storefront

The demo site, **GlobalStore**, provides:

- Product listing with search, category filters, and price sorting
- A shopping bag with quantity controls, item removal, and subtotal
- Responsive layout for desktop and mobile

It is a front-end demonstration only. It has no backend, accounts, persistent cart, order processing, or real payment checkout. Product photos load from Unsplash and require an internet connection.

### Run locally

1. Open [`website/index.html`](website/index.html) in a browser, or open the `website` folder in VS Code and use Live Server.
2. No build step or package installation is required.

See the [website README](website/README.md) for additional details.

## Proposed AWS architecture

![AWS architecture diagram](diagrams/architecture.png)

The documented target request flow is:

1. Route 53 resolves the site's domain to CloudFront.
2. AWS WAF evaluates the incoming request.
3. CloudFront forwards allowed requests to the EC2-hosted website.
4. CloudFront serves the response to the visitor over HTTPS.

| AWS service | Intended role |
|---|---|
| Amazon VPC | Network environment for the application |
| Amazon EC2 | Hosts the website |
| Amazon CloudFront | Content delivery and caching |
| AWS WAF | Applies request filtering and the proposed geographic access policy |
| Amazon Route 53 | Domain and DNS management |
| AWS Certificate Manager (ACM) | Provides the TLS certificate for HTTPS |
| Security groups | Restrict network traffic to EC2 |

**Diagram note:** The included diagram shows a rate-based WAF rule and CAPTCHA, while the written architecture describes a country allowlist using WAF GeoMatch. Align the diagram, WAF configuration, and access policy before treating the architecture as final.

## AWS setup evidence

These screenshots are included as project evidence; they do not by themselves prove that the full target architecture is deployed.

### Networking

![VPC creation](screenshots/ec2/vpc.png)

![Public subnets](screenshots/networking/public-subnets-created.png)

![Internet gateway attached to VPC](screenshots/networking/igw-attachded-vpc.png)

![Route table](screenshots/networking/route-table.png)

### EC2 and cost setup

![EC2 key pair](screenshots/ec2/keypair.png)

![AWS budget creation](screenshots/ec2/budget-creted.png)

## Documentation

- [Project overview](docs/01-project-overview.md)
- [Architecture](docs/02-architecture.md)
- [Website details and limitations](website/README.md)

The deployment procedure, security configuration, testing and validation, rollback and cleanup, and lessons-learned documents are currently empty and should be completed as those project activities are carried out.

## Cost and security reminders

AWS resources such as EC2, CloudFront, WAF, Route 53, and domain registration may incur charges. Review and remove resources that are no longer needed. Do not commit AWS credentials, private keys, or other secrets to this repository.