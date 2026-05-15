import {
  SiDocker, SiKubernetes, SiTerraform, SiJenkins, SiGrafana,
  SiPrometheus, SiPython, SiGnubash, SiCplusplus, SiGit,
  SiGithubactions, SiMysql, SiApachekafka, SiLinux, SiJfrog,
  SiNginx, SiSubversion, SiArgo,
} from 'react-icons/si';
import {
  FaAws, FaGoogle, FaShieldAlt, FaNetworkWired, FaServer,
  FaDatabase, FaCloud, FaLock, FaProjectDiagram, FaCogs,
  FaUserShield, FaKey,
} from 'react-icons/fa';
import { VscTerminalBash } from 'react-icons/vsc';
import {
  TbCloudComputing, TbBucket, TbLambda, TbServer2, TbDatabase,
} from 'react-icons/tb';

export const personalInfo = {
  name: 'Aman Sharma',
  title: 'DevOps Engineer',
  tagline: 'AWS & GCP . Kubernetes . CI/CD . Automation . Observability . Security',
  email: 'sharmaamanrajesh@gmail.com',
  phone: '+91 9920644274',
  linkedin: 'https://linkedin.com/in/sharmaamanrajesh',
  github: 'https://github.com/sharmaamanrajesh',
  leetcode: 'https://leetcode.com/u/sharmaamanrajesh',
  resumeFile: '/AmanSharma_Resume.pdf',
};

export const aboutText = [
  'DevOps Engineer with 3+ years of experience specializing in cloud automation, CI/CD optimization, security hardening, & large-scale infrastructure management across AWS, GCP, & Kubernetes environments.',
  'Known for building centralized automation systems improving deployment speed, enhancing security posture, and driving operational excellence across multiple high-impact applications.',
  'Adept at incident response, cross-team collaboration, and solving complex production issues with minimal turnaround time.',
];

export const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '99.9%', label: 'Service Uptime' },
  { value: '60%', label: 'Faster Deployments' },
  { value: '$37K+', label: 'Annual Savings' },
  { value: '50+', label: 'Repos Managed' },
  { value: '10+', label: 'Incidents Resolved' },
  { value: '6+', label: 'RunBooks Authored' },
  { value: '2', label: 'Cloud Platforms' },
];

export const skillCategories = [
  {
    title: 'AWS Services',
    skills: [
      { name: 'AWS', icon: FaAws },
      { name: 'EKS', icon: SiKubernetes },
      { name: 'EC2', icon: TbServer2 },
      { name: 'Lambda', icon: TbLambda },
      { name: 'S3', icon: TbBucket },
      { name: 'RDS', icon: TbDatabase },
      { name: 'CodeBuild', icon: FaCogs },
      { name: 'CodePipeline', icon: FaCogs },
    ],
  },
  {
    title: 'GCP Services',
    skills: [
      { name: 'GCP', icon: FaGoogle },
      { name: 'GKE', icon: SiKubernetes },
      { name: 'Compute Engine', icon: FaServer },
      { name: 'GCS', icon: FaDatabase },
      { name: 'Cloud Run', icon: TbCloudComputing },
      { name: 'Cloud SQL', icon: FaDatabase },
    ],
  },
  {
    title: 'Containers & Orchestration',
    skills: [
      { name: 'Docker', icon: SiDocker },
      { name: 'Kubernetes', icon: SiKubernetes },
    ],
  },
  {
    title: 'CI/CD & Automation',
    skills: [
      { name: 'Jenkins', icon: SiJenkins },
      { name: 'GitHub Actions', icon: SiGithubactions },
      { name: 'TeamCity', icon: FaNetworkWired },
      { name: 'Terraform', icon: SiTerraform },
      { name: 'JFrog', icon: SiJfrog },
      { name: 'ArgoCD', icon: SiArgo },
      { name: 'GitOps', icon: SiGit },
      { name: 'Chef', icon: FaCogs },
    ],
  },
  {
    title: 'Monitoring & Observability',
    skills: [
      { name: 'Grafana', icon: SiGrafana },
      { name: 'Prometheus', icon: SiPrometheus },
      { name: 'PagerDuty', icon: FaShieldAlt },
    ],
  },
  {
    title: 'Security & Identity',
    skills: [
      { name: 'IAM', icon: FaUserShield },
      { name: 'Service Account', icon: FaKey },
      { name: 'LDAP', icon: FaUserShield },
      { name: 'QWIET.AI (SAST/SCA)', icon: FaLock },
      { name: 'Wiz', icon: FaShieldAlt },
      { name: 'TLS/SSL', icon: FaLock },
      { name: 'Vuln Management', icon: FaShieldAlt },
    ],
  },
  {
    title: 'Architecture & Networking',
    skills: [
      { name: 'VPC Networking', icon: FaNetworkWired },
      { name: 'Nginx', icon: SiNginx },
      { name: 'Serverless', icon: TbCloudComputing },
      { name: 'Microservices', icon: FaProjectDiagram },
      { name: 'MultiCloud', icon: FaCloud },
      { name: 'TCP/IP', icon: FaNetworkWired },
      { name: 'DNS', icon: FaNetworkWired },
    ],
  },
  {
    title: 'Languages & Tools',
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'Bash', icon: VscTerminalBash },
      { name: 'C++', icon: SiCplusplus },
      { name: 'Git', icon: SiGit },
      { name: 'SVN', icon: SiSubversion },
      { name: 'Kafka', icon: SiApachekafka },
      { name: 'MySQL', icon: SiMysql },
      { name: 'Linux', icon: SiLinux },
    ],
  },
];

export const experience = [
  {
    role: 'DevOps Engineer',
    company: 'Trellix',
    location: 'Bangalore, Karnataka',
    period: 'November 2025 – Present',
    bullets: [
      'Elevated **platform security and reliability** by implementing comprehensive logging for ARES Malware Scanners and enhancing the notification system for over ==30 expiring production certificates==, preventing ==millions of dollars== in potential downtime.',
      'Automated **critical environment synchronization** across staging and production for ==five core applications== (MDBS, DRM, DRR, DQMS, DAT SVN), reducing data sync time by ==40%==.',
    ],
  },
  {
    role: 'Associate DevOps Engineer',
    company: 'Trellix',
    location: 'Bangalore, Karnataka',
    period: 'May 2024 – November 2025',
    bullets: [
      'Engineered an **organization-level GitHub runner** supporting workflow execution across ==over 50 repositories==, yielding cost savings estimated at ==$37,310 annually==.',
      'Streamlined **CI/CD pipelines** using TeamCity to automate Docker image creation and deployment for core MDBS services, cutting deployment time by ==60%==.',
      'Resolved ==10+ critical production incidents== across multiple high-priority applications (DAT SVN, MDBS, ARES, SF, DRR, Hermes), maintaining **service uptime above ==99.9%==**.',
      'Standardized **release and infrastructure processes**, including establishing comprehensive tagging/deployment procedures for MDBS.',
      'Automated **disaster recovery** (DAT SVN SyncUp) and generalized MDBS images, reducing manual maintenance effort by ==90%==.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Trellix',
    location: 'Bangalore, Karnataka',
    period: 'July 2023 – May 2024',
    bullets: [
      'Led the integration of **QWIET.AI for SAST/SCA scanning** in MLP Cloud and successfully onboarded **multiple teams** to adopt the security tool for their codebases.',
      'Remediated **critical vulnerabilities** (including relevant CVEs) on the Jenkins production VM, securing a platform utilized by ==50+ engineers==.',
      'Optimized **Alerting and Monitoring** by integrating PagerDuty with Jenkins and ARES, resulting in a ==60% decrease in MTTA==.',
      'Authored ==6+ comprehensive RunBooks== and detailed documentation, accelerating cross-functional troubleshooting and improving knowledge sharing by ==40%==.',
    ],
  },
  {
    role: 'Graduate Technical Intern',
    company: 'Trellix',
    location: 'Bangalore, Karnataka',
    period: 'Jan 2023 – July 2023',
    bullets: [
      'Architected a **centralized observability solution** using Loki, Prometheus, and Grafana, providing full visibility across ==10+ critical resources== (EKS, Cassandra, Kafka, EC2, Lambda).',
      'Developed and deployed a **complete CI/CD pipeline from scratch** using AWS CodeBuild/CodePipeline for RP cloud infrastructure, enabling ==daily automated deployments==.',
    ],
  },
];

export const education = {
  institution: 'National Institute of Technology Nagaland',
  degree: 'B.Tech – CSE',
  cgpa: '9.09',
  period: 'Jul 2019 – May 2023',
};

export const projects = [
  {
    title: 'Multi-Cloud Infrastructure Automation',
    description: 'Designed and implemented a Terraform-based IaC framework to provision and manage infrastructure across AWS (EKS, EC2, RDS, S3) and GCP (GKE, Cloud Run, Cloud SQL) with a unified codebase, VPC peering, and IAM role management.',
    tags: ['Terraform', 'AWS', 'GCP', 'EKS', 'GKE', 'VPC', 'IAM', 'MultiCloud'],
    github: '#',
    demo: null,
  },
  {
    title: 'Kubernetes CI/CD Platform',
    description: 'Built a production-grade CI/CD platform using Jenkins, GitHub Actions, and TeamCity that automates Docker image builds, vulnerability scanning via QWIET.AI, artifact storage in JFrog, and rolling deployments to EKS/GKE clusters.',
    tags: ['Kubernetes', 'Jenkins', 'GitHub Actions', 'Docker', 'JFrog', 'EKS', 'GKE'],
    github: '#',
    demo: null,
  },
  {
    title: 'Centralized Observability Stack',
    description: 'Architected a full-stack monitoring solution using Prometheus, Grafana, and PagerDuty providing real-time visibility across 10+ critical resources including EKS, Kafka, Cassandra, EC2, and Lambda with automated alerting.',
    tags: ['Prometheus', 'Grafana', 'PagerDuty', 'AWS', 'EKS', 'Kafka', 'Lambda'],
    github: '#',
    demo: null,
  },
  {
    title: 'Serverless Event Pipeline',
    description: 'Designed a serverless data processing pipeline using AWS Lambda, S3 event triggers, and Apache Kafka for real-time message streaming, with Cloud Run as the GCP consumer — processing 100K+ events/day with zero server management.',
    tags: ['Lambda', 'S3', 'Kafka', 'Cloud Run', 'Serverless', 'Python'],
    github: '#',
    demo: null,
  },
  {
    title: 'Zero-Trust Security Framework',
    description: 'Implemented an enterprise security framework with IAM policies, service accounts, LDAP integration for SSO, TLS/SSL certificate automation, and Wiz vulnerability scanning — securing infrastructure used by 50+ engineers.',
    tags: ['IAM', 'LDAP', 'TLS/SSL', 'Wiz', 'Service Account', 'Vuln Management'],
    github: '#',
    demo: null,
  },
  {
    title: 'Self-Hosted GitHub Runner Fleet',
    description: 'Engineered an organization-level self-hosted GitHub Actions runner fleet on EC2 with auto-scaling, Nginx reverse proxy, and centralized logging — supporting 50+ repos and saving $37K+ annually vs. GitHub-hosted runners.',
    tags: ['GitHub Actions', 'EC2', 'Nginx', 'Linux', 'Bash', 'Cost Optimization'],
    github: '#',
    demo: null,
  },
];

export const navLinks = [
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Experience', to: 'experience' },
  { name: 'Projects', to: 'projects' },
  { name: 'Contact', to: 'contact' },
];
