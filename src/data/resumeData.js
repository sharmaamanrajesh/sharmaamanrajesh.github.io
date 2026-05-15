export const personalInfo = {
  name: 'Aman Sharma',
  title: 'DevOps Engineer | Platform Engineering | Cloud Infrastructure',
  tagline: 'Building scalable, reliable, and automated cloud infrastructure for production systems.',
  email: 'sharmaamanrajesh@gmail.com',
  phone: '+91 9920644274',
  linkedin: 'https://linkedin.com/in/sharmaamanrajesh',
  github: 'https://github.com/sharmaamanrajesh',
  leetcode: 'https://leetcode.com/u/sharmaamanrajesh',
  resumeFile: '/AmanSharma_Resume.pdf',
};

export const credibilityBadges = [
  'Kubernetes', 'AWS', 'GCP', 'Terraform', 'CI/CD', 'Observability', 'SRE',
];

export const aboutText = [
  'DevOps Engineer with 3+ years of production infrastructure experience at Trellix, specializing in cloud automation, CI/CD optimization, and large-scale infrastructure management across AWS, GCP, and Kubernetes environments.',
  'I build and operate systems that other engineers depend on — from centralized CI/CD platforms serving 50+ repositories to observability stacks monitoring critical security infrastructure. My work focuses on reducing operational toil, improving deployment reliability, and maintaining 99.9%+ service uptime.',
];

export const experience = [
  {
    role: 'DevOps Engineer',
    company: 'Trellix',
    location: 'Bangalore, Karnataka',
    period: 'Nov 2025 – Present',
    highlights: [
      'Implemented comprehensive logging for ARES Malware Scanners and enhanced notification system for 30+ expiring production certificates, preventing potential downtime worth millions.',
      'Automated critical environment synchronization across staging and production for 5 core applications (MDBS, DRM, DRR, DQMS, DAT SVN), reducing data sync time by 40%.',
    ],
  },
  {
    role: 'Associate DevOps Engineer',
    company: 'Trellix',
    location: 'Bangalore, Karnataka',
    period: 'May 2024 – Nov 2025',
    highlights: [
      'Engineered organization-level GitHub runner fleet supporting workflow execution across 50+ repositories, saving $37,310 annually vs. GitHub-hosted runners.',
      'Streamlined CI/CD pipelines using TeamCity to automate Docker image creation and deployment for core MDBS services, cutting deployment time by 60%.',
      'Resolved 10+ critical production incidents across multiple high-priority applications (DAT SVN, MDBS, ARES, SF, DRR, Hermes), maintaining service uptime above 99.9%.',
      'Automated disaster recovery (DAT SVN SyncUp) and generalized MDBS images, reducing manual maintenance effort by 90%.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Trellix',
    location: 'Bangalore, Karnataka',
    period: 'Jul 2023 – May 2024',
    highlights: [
      'Led integration of QWIET.AI for SAST/SCA scanning in MLP Cloud, onboarding multiple teams to adopt the security scanning tool.',
      'Remediated critical CVEs on Jenkins production VM, securing a platform utilized by 50+ engineers.',
      'Optimized alerting by integrating PagerDuty with Jenkins and ARES, resulting in 60% decrease in MTTA.',
      'Authored 6+ comprehensive RunBooks, accelerating cross-functional troubleshooting and improving knowledge sharing by 40%.',
    ],
  },
  {
    role: 'Graduate Technical Intern',
    company: 'Trellix',
    location: 'Bangalore, Karnataka',
    period: 'Jan 2023 – Jul 2023',
    highlights: [
      'Architected centralized observability solution using Loki, Prometheus, and Grafana, providing full visibility across 10+ critical resources (EKS, Cassandra, Kafka, EC2, Lambda).',
      'Developed complete CI/CD pipeline from scratch using AWS CodeBuild/CodePipeline for RP cloud infrastructure, enabling daily automated deployments.',
    ],
  },
];

export const education = {
  institution: 'National Institute of Technology Nagaland',
  degree: 'B.Tech – Computer Science & Engineering',
  cgpa: '9.09',
  period: 'Jul 2019 – May 2023',
};

export const projects = [
  {
    id: 'ci-cd-platform',
    category: 'CI/CD',
    title: 'Enterprise CI/CD Platform',
    subtitle: 'Centralized deployment automation for 50+ repositories',
    problem: 'Manual deployment processes across 50+ repositories caused inconsistency, slow release cycles, and frequent deployment failures. Engineers spent significant time on repetitive build and deploy tasks instead of feature development.',
    solution: 'Built a centralized CI/CD platform using Jenkins, GitHub Actions, and TeamCity with reusable workflow templates, automated security scanning via QWIET.AI, artifact storage in JFrog, and rolling deployments to Kubernetes clusters.',
    challenges: [
      'Standardizing CI/CD across diverse tech stacks and languages',
      'Implementing security scanning without adding pipeline latency',
      'Zero-downtime deployment strategy for stateful K8s services',
      'Managing self-hosted runner fleet autoscaling on EC2',
    ],
    metrics: [
      { value: '60%', label: 'Faster Deployments' },
      { value: '50+', label: 'Repos Supported' },
      { value: '$37K', label: 'Annual Savings' },
      { value: '90%', label: 'Less Manual Effort' },
    ],
    technologies: ['Jenkins', 'GitHub Actions', 'TeamCity', 'Docker', 'Kubernetes', 'JFrog', 'QWIET.AI', 'EC2', 'Nginx'],
    architectureFlow: ['GitHub Push', 'Jenkins / GH Actions', 'SAST/SCA Scan', 'Docker Build', 'JFrog Registry', 'K8s Deploy'],
  },
  {
    id: 'k8s-infrastructure',
    category: 'Kubernetes',
    title: 'Kubernetes Infrastructure Automation',
    subtitle: 'Multi-cloud container orchestration with GitOps',
    problem: 'Managing containerized workloads across AWS EKS and GCP GKE clusters required manual intervention for deployments, scaling, and configuration changes — leading to drift between environments and deployment risks.',
    solution: 'Designed a Terraform-based IaC framework with ArgoCD GitOps workflows for automated Kubernetes deployments. Implemented Helm charts for standardized application packaging and HPA for intelligent autoscaling.',
    challenges: [
      'Multi-cloud Kubernetes management with unified tooling',
      'GitOps workflow design for production-grade deployments',
      'Implementing zero-downtime rolling updates for critical services',
      'VPC peering and cross-cloud networking configuration',
    ],
    metrics: [
      { value: '0', label: 'Downtime Deploys' },
      { value: '2', label: 'Cloud Platforms' },
      { value: '100%', label: 'IaC Coverage' },
      { value: '<5min', label: 'Rollback Time' },
    ],
    technologies: ['Kubernetes', 'EKS', 'GKE', 'Terraform', 'ArgoCD', 'Helm', 'Docker', 'VPC'],
    architectureFlow: ['Terraform Plan', 'VPC / Networking', 'EKS / GKE Clusters', 'ArgoCD Sync', 'Helm Deploy', 'Production'],
  },
  {
    id: 'disaster-recovery',
    category: 'Reliability',
    title: 'Disaster Recovery & Backup Automation',
    subtitle: 'Automated sync pipelines with RTO/RPO optimization',
    problem: 'Critical data synchronization between staging and production environments was manual, error-prone, and time-consuming. Disaster recovery procedures lacked automation, increasing RTO and operational risk.',
    solution: 'Automated the DAT SVN SyncUp process and generalized MDBS backup/restore procedures. Built automated EBS snapshot recovery pipelines and environment sync workflows for 5 core applications.',
    challenges: [
      'Maintaining data consistency across staging and production',
      'Minimizing RTO for critical security infrastructure',
      'Automating snapshot lifecycle management at scale',
      'Building rollback procedures for multi-service deployments',
    ],
    metrics: [
      { value: '40%', label: 'Faster Sync' },
      { value: '90%', label: 'Less Manual Work' },
      { value: '5', label: 'Apps Automated' },
      { value: '<2hr', label: 'Recovery Time' },
    ],
    technologies: ['AWS', 'EBS', 'Python', 'Bash', 'Jenkins', 'Cron', 'S3'],
    architectureFlow: ['Source Environment', 'Snapshot Trigger', 'Data Validation', 'Sync Pipeline', 'Target Environment', 'Health Check'],
  },
  {
    id: 'malware-orchestration',
    category: 'Cloud Architecture',
    title: 'Malware Sample Processing Pipeline',
    subtitle: 'GCP-native orchestration for security scanning at scale',
    problem: 'ARES malware scanner infrastructure on GCP required manual scaling, lacked proper logging, and had no automated recovery mechanisms. Scanner pipeline failures caused delays in malware sample processing.',
    solution: 'Architected a GCP-native processing pipeline with GCS polling for sample ingestion, Cloud SQL for metadata tracking, MIG-based auto-scaling for scanner instances, and Jenkins orchestration with automated snapshot/backup procedures.',
    challenges: [
      'Auto-scaling scanner fleet based on sample queue depth',
      'Implementing comprehensive logging for forensic analysis',
      'Jenkins orchestration across GCP managed instance groups',
      'Automated snapshot and backup with operational safety checks',
    ],
    metrics: [
      { value: '60%', label: 'Faster MTTA' },
      { value: '30+', label: 'Certs Monitored' },
      { value: '24/7', label: 'Automated Scanning' },
      { value: '99.9%', label: 'Pipeline Uptime' },
    ],
    technologies: ['GCP', 'GCS', 'Cloud SQL', 'MIG', 'Jenkins', 'PagerDuty', 'Grafana', 'Python'],
    architectureFlow: ['GCS Polling', 'Sample Queue', 'MIG Scaling', 'ARES Scanners', 'Cloud SQL', 'Results & Alerts'],
  },
  {
    id: 'tls-management',
    category: 'Security',
    title: 'TLS/SSL Certificate Lifecycle Management',
    subtitle: 'Automated tracking and expiry alerting for production certificates',
    problem: 'Production TLS/SSL certificates across 30+ services were tracked manually. Expired certificates caused service outages, and there was no centralized visibility into certificate status across the infrastructure.',
    solution: 'Built a centralized certificate monitoring system with automated expiry tracking, PagerDuty alerting for upcoming expirations, and Grafana dashboards for certificate lifecycle visibility across all production services.',
    challenges: [
      'Discovering and inventorying certificates across multi-cloud infrastructure',
      'Building alerting with appropriate escalation tiers (30/14/7 days)',
      'Integrating with existing incident response workflows',
      'Handling certificate rotation across distributed services',
    ],
    metrics: [
      { value: '30+', label: 'Certs Tracked' },
      { value: '0', label: 'Expiry Incidents' },
      { value: '100%', label: 'Coverage' },
      { value: '$M+', label: 'Downtime Prevented' },
    ],
    technologies: ['Python', 'PagerDuty', 'Grafana', 'Bash', 'Jenkins', 'TLS/SSL', 'AWS', 'GCP'],
    architectureFlow: ['Cert Discovery', 'Inventory DB', 'Expiry Monitor', 'Alert Tiers', 'PagerDuty', 'Auto-Renewal'],
  },
  {
    id: 'observability-stack',
    category: 'Observability',
    title: 'Centralized Observability Stack',
    subtitle: 'Full-stack monitoring across 10+ critical resources',
    problem: 'Critical infrastructure components including EKS clusters, Kafka brokers, Cassandra nodes, EC2 instances, and Lambda functions lacked unified monitoring. Incident detection was reactive rather than proactive.',
    solution: 'Architected a centralized observability solution using Prometheus for metrics collection, Grafana for visualization, Loki for log aggregation, and PagerDuty for automated alerting — covering 10+ critical resource types.',
    challenges: [
      'Designing metric collection across heterogeneous infrastructure',
      'Building meaningful dashboards that reduce MTTA',
      'Implementing alert routing and escalation policies',
      'Balancing metric cardinality with storage costs',
    ],
    metrics: [
      { value: '10+', label: 'Resources Monitored' },
      { value: '60%', label: 'MTTA Reduction' },
      { value: '6+', label: 'Runbooks Created' },
      { value: '< 5min', label: 'Alert Response' },
    ],
    technologies: ['Prometheus', 'Grafana', 'Loki', 'PagerDuty', 'AWS', 'EKS', 'Kafka', 'Lambda'],
    architectureFlow: ['Exporters', 'Prometheus', 'PromQL Rules', 'Grafana Dashboards', 'Alert Manager', 'PagerDuty'],
  },
];

export const blogPosts = [
  {
    title: 'Designing Self-Hosted GitHub Runner Fleets at Scale',
    description: 'How we built an autoscaling GitHub Actions runner fleet on EC2 that supports 50+ repos and saves $37K+ annually.',
    tags: ['GitHub Actions', 'EC2', 'Cost Optimization'],
    date: '2025',
  },
  {
    title: 'Zero-Downtime Deployments on Kubernetes',
    description: 'Implementing rolling updates, health checks, and automated rollbacks for production Kubernetes workloads.',
    tags: ['Kubernetes', 'Deployments', 'SRE'],
    date: '2025',
  },
  {
    title: 'Building Observability Pipelines with Prometheus & Grafana',
    description: 'Architecting metrics collection, alerting, and dashboards across heterogeneous cloud infrastructure.',
    tags: ['Prometheus', 'Grafana', 'Monitoring'],
    date: '2024',
  },
  {
    title: 'Incident Management: From Detection to Resolution',
    description: 'Lessons learned from resolving 10+ production incidents across critical security infrastructure.',
    tags: ['SRE', 'Incident Response', 'PagerDuty'],
    date: '2024',
  },
  {
    title: 'Terraform Multi-Cloud: Patterns and Pitfalls',
    description: 'Managing infrastructure across AWS and GCP with Terraform — state management, modules, and drift detection.',
    tags: ['Terraform', 'AWS', 'GCP'],
    date: '2024',
  },
];

export const navLinks = [
  { name: 'About', to: 'about' },
  { name: 'Impact', to: 'impact' },
  { name: 'Projects', to: 'projects' },
  { name: 'Architecture', to: 'architecture' },
  { name: 'Experience', to: 'experience' },
  { name: 'SRE', to: 'sre' },
  { name: 'Tech', to: 'techstack' },
  { name: 'Contact', to: 'contact' },
];
