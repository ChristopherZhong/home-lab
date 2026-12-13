# 🏡 Kubernetes Home Lab

[![Validate AI assets](https://github.com/ChristopherZhong/home-lab/actions/workflows/validate-ai-assets.yml/badge.svg)](https://github.com/ChristopherZhong/home-lab/actions/workflows/validate-ai-assets.yml)
[![CI](https://github.com/ChristopherZhong/home-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/ChristopherZhong/home-lab/actions/workflows/ci.yml)
[![License: Apache 2.0](https://img.shields.io/github/license/ChristopherZhong/home-lab)](LICENSE)
[![Renovate enabled](https://img.shields.io/badge/Renovate-enabled-1A1F6C?logo=renovatebot&logoColor=white)](renovate.json)
[![Last commit](https://img.shields.io/github/last-commit/ChristopherZhong/home-lab)](https://github.com/ChristopherZhong/home-lab/commits/main)
[![Commit activity](https://img.shields.io/github/commit-activity/m/ChristopherZhong/home-lab)](https://github.com/ChristopherZhong/home-lab/graphs/commit-activity)
[![Contributors](https://img.shields.io/github/contributors/ChristopherZhong/home-lab)](https://github.com/ChristopherZhong/home-lab/graphs/contributors)
[![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?logo=kubernetes&logoColor=white)](https://kubernetes.io/)
[![K3s](https://img.shields.io/badge/K3s-FFC61C?logo=k3s&logoColor=black)](https://k3s.io/)
[![Argo CD](https://img.shields.io/badge/Argo%20CD-EF7B4D?logo=argo&logoColor=white)](https://argo-cd.readthedocs.io/)
[![Tailscale](https://img.shields.io/badge/Tailscale-242424?logo=tailscale&logoColor=white)](https://tailscale.com/)
[![Raspberry Pi](https://img.shields.io/badge/Raspberry%20Pi-A22846?logo=raspberrypi&logoColor=white)](https://www.raspberrypi.com/)

A comprehensive guide to building a production-ready Kubernetes home lab, starting with a single Raspberry Pi 5 and growing incrementally. This project documents the journey of learning Kubernetes while building a well-structured cluster for home use.

## 📁 Current Repository State

The repository currently tracks:

- `argocd/`: Pinned Argo CD installation, ApplicationSet, Tailscale `ProxyGroup`, ingress, and server configuration patches
- `apps/tailscale/`: Argo CD-managed Tailscale Kubernetes Operator manifests
- `apps/grafana/`: Argo CD-managed Grafana with persistent local storage and private Tailscale ingress
- `.agents/agents/`: Shared custom agent definitions for this repository
- `.agents/prompts/`: Reusable prompt templates for repository workflows, general reusable tasks, and human or agent use
- `.agents/skills/`: Shared reusable skills in an open-standard style location
- `scripts/init`: K3s bootstrap script for server or agent mode
- `scripts/install-argocd`: Installs the pinned Argo CD release and bootstraps its GitOps resources
- `scripts/bootstrap-argocd`: Applies the ApplicationSet to an existing Argo CD installation
- `scripts/create-tailscale-secret`: Creates the Tailscale operator OAuth Secret out of band
- `scripts/upgrade`: K3s upgrade script
- `kube-system/`: Reserved for future `kube-system` namespace manifests and currently empty

## 🤖 AI Assets

This repository stores canonical AI assets under `.agents/`. See
`AGENTS.md` for repository-wide guidance and the canonical locations for
agents, prompts, and skills.

## 🎯 Project Goals

- ✅ **Document Home Lab Build**: Step-by-step instructions for building a Kubernetes home lab from scratch
- ✅ **Learn Kubernetes**: Hands-on experience with Kubernetes concepts, tools, and best practices
- 🟡 **Incremental Growth**: Start simple with one node and expand the cluster over time
- 🟡 **Production Practices**: Implement monitoring, security, and operational best practices

## 🏗️ Architecture Overview

The home lab starts with a single Raspberry Pi 5 and can be expanded to a multi-node cluster:

- **Hardware**: Raspberry Pi 5 with M.2 NVMe SSD for improved I/O performance
- **OS**: Raspberry Pi OS (headless configuration)
- **Kubernetes Distribution**: K3s (lightweight, perfect for edge/IoT scenarios)
- **Storage**: Local storage with expansion to distributed storage solutions
- **Networking**: Tailscale Kubernetes Operator for private ingress

---

## 🗺️ Road Map

Here is the plan for building the home lab.

### ✅ Phase 1: Initial Setup

1. [x] [Step 1: Prepare Raspberry Pi OS](#step-1-prepare-raspberry-pi-os)
   1. [x] Download Raspberry Pi Imager
   1. [x] Flash Raspberry Pi OS
   1. [x] Generate SSH Key Pair
   1. [x] Boot from NVMe SSD
   1. [x] Initial Boot and Setup (SSH, System Updates)
   1. [x] Install and Configure Git
   1. [x] (Optional) Install and Configure GitHub CLI (`gh`)
1. [x] [Step 2: Install Kubernetes (K3s)](#step-2-install-kubernetes-k3s)
   - [x] Enable cgroups
   - [x] Install K3s
   - [x] (Optional) Configure kubectl for non-root user
   - [ ] (Optional) Install kubectl on local machine
   - [x] (Optional) Configure the Visual Studio Code Kubernetes extension
1. [x] [Step 3: Argo CD - Declarative GitOps](#step-3-argo-cd---declarative-gitops)
1. [ ] [(Optional) Step 4: Install Helm](#optional-step-4-install-helm)

### 🟡 Phase 2: Core Services

- [x] **Private ingress**: Tailscale Operator and private ingress manifests for Argo CD and Grafana are tracked in Git
- [ ] **Networking**: Broader ingress and load-balancing setup

- [ ] **Monitoring and Observability**: Grafana with private Tailscale access, followed by Prometheus metrics and alerting
  - [ ] Deploy Prometheus through Argo CD and configure Kubernetes and node metric collection
  - [ ] Add Prometheus as a Grafana data source
  - [ ] Create or import dashboards for cluster and node health
  - [ ] Configure and verify alerts for availability and resource pressure
- [ ] **Security and Secrets Management**: Kubernetes Dashboard, Infisical
- [ ] **Database Services**: PostgreSQL with CloudNativePG

### 📝 Phase 3: Expanding the Cluster

- [ ] **Add Worker Nodes**: Install additional Raspberry Pis and join them to the cluster
- [ ] **High Availability**: Configure multiple master nodes for production resilience
- [ ] **Storage Solutions**: Implement Longhorn or other distributed storage
- [ ] **Service Mesh**: Explore Istio or Linkerd for advanced networking

### 🚀 Phase 4: Advanced Topics

- [ ] **Advanced Monitoring**: Prometheus Stack, Log Aggregation, Distributed Tracing
- [ ] **Security Hardening**: Network Policies, Pod Security Standards, RBAC, Certificate Management

---

## 🚀 Getting Started

Details for the completed steps are below.

### Prerequisites

- Raspberry Pi 5 (8 GB or more RAM recommended)
- M.2 NVMe SSD (512 GB or larger recommended)
- MicroSD card (for initial boot)
- Network connection (Ethernet preferred)
- Another computer for SSH access

### **Step 1**: Prepare Raspberry Pi OS

The following instructions are for preparing the SSD. We assume that the SD card is already flashed. If not, the following instructions may still work.

1. **Download Raspberry Pi Imager** from <https://www.raspberrypi.com/software/>.

1. **Flash Raspberry Pi OS**
   - Use Raspberry Pi Imager to flash Raspberry Pi OS Lite (64-bit) to your SSD.
   - **Important**: Configure the following in Advanced Options:
     - **Hostname**: Set to `raspberrypi-1` (or your preferred hostname)
     - **Enable SSH**: Use public-key authentication only (recommended)
     - **Set username**: `pi` (or your preferred username)
     - **SSH Public Key**: Paste your Ed25519 public key (see SSH key generation below)
     - Configure WiFi if needed (Ethernet recommended)
     - Set locale settings

1. **Generate SSH Key Pair** (if you don't have one)

   On your local machine, generate an Ed25519 key (the most secure and performant option):

   ```shell
   ssh-keygen --type ed25519 --comment "you@example.com"
   ```

   Display the public key to copy into the Raspberry Pi Imager:

   ```shell
   cat ~/.ssh/id_ed25519.pub
   ```

   **Note**: Copy the entire public key output and paste it into the SSH Public Key field in Raspberry Pi Imager.

1. **Booting from the M.2 NVMe SSD**. Follow the official instructions on how to boot from the SSD [in the Raspberry Pi documentation](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#nvme-ssd-boot).

1. **Initial Boot and Setup**

   SSH into your Pi using the hostname or IP:

   ```shell
   ssh pi@raspberrypi-1.local
   ```

   Update the system:

   ```shell
   sudo apt update
   ```

   Apply the upgrades:

   ```shell
   sudo apt full-upgrade --yes
   ```

1. **Install Git**

   Install Git to clone this repository:

   ```shell
   sudo apt install --yes git
   ```

1. **Configure Git**

   First configure the user name and email.

   ```shell
   git config --global user.name "John Doe"
   ```

   Configure the user email:

   ```shell
   git config --global user.email johndoe@example.com
   ```

   For more details see the [docs](https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup).

1. **(Optional) Install and Configure GitHub CLI (`gh`)**

   The GitHub CLI is optional. K3s and Argo CD do not require the GitHub CLI.
   Install the GitHub CLI on the Pi to manage GitHub from the command line.

   Install the official Debian package.
   Do not install the community Debian package.
   Do not install the GitHub CLI with Snap.
   The GitHub CLI team does not recommend the community package or Snap.
   For more details, see the [official installation instructions](https://github.com/cli/cli/blob/trunk/docs/install_linux.md#debian).

   Update the package lists:

   ```shell
   sudo apt update
   ```

   Install `wget` to download the signing key:

   ```shell
   sudo apt install --yes wget
   ```

   **Note**: Verify the signing key before you install the GitHub CLI:

   ```shell
   curl --fail --silent --show-error --location https://cli.github.com/packages/githubcli-archive-keyring.gpg | gpg --show-keys
   ```

   Compare the fingerprints with the fingerprints in the [official installation instructions](https://github.com/cli/cli/blob/trunk/docs/install_linux.md#recommended-official).

   Create the apt keyrings directory:

   ```shell
   sudo mkdir --parents --mode=755 /etc/apt/keyrings
   ```

   Download the signing key:

   ```shell
   wget --no-verbose --output-document=- https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo tee /etc/apt/keyrings/githubcli-archive-keyring.gpg >/dev/null
   ```

   Make the signing key readable by all users:

   ```shell
   sudo chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg
   ```

   Create the apt sources directory:

   ```shell
   sudo mkdir --parents --mode=755 /etc/apt/sources.list.d
   ```

   Add the GitHub CLI package repository:

   ```shell
   echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list >/dev/null
   ```

   Update the package lists:

   ```shell
   sudo apt update
   ```

   Install the GitHub CLI:

   ```shell
   sudo apt install --yes gh
   ```

   Authenticate the GitHub CLI:

   ```shell
   gh auth login
   ```

   Select `GitHub.com` at the prompt.
   Select `Login with a web browser` at the prompt.
   Copy the one-time code that the GitHub CLI shows.
   Open <https://github.com/login/device> in a browser on your local machine.
   Enter the one-time code in the browser.
   Authorize the GitHub CLI in the browser.

   Do not commit GitHub credentials or tokens to this repository.

   Check the GitHub CLI version:

   ```shell
   gh --version
   ```

   Check the authentication status:

   ```shell
   gh auth status
   ```

   The `gh auth status` command shows output similar to this example:

   ```text
   github.com
     ✓ Logged in to github.com account <your-username> (~/.config/gh/hosts.yml)
     - Active account: true
     - Git operations protocol: https
     - Token: gho_************************************
     - Token scopes: 'gist', 'read:org', 'repo', 'workflow'
   ```

   Your account name, protocol, and token scopes can differ.

### **Step 2**: Install Kubernetes (K3s)

[K3s](https://k3s.io/) is chosen for its lightweight nature and excellent ARM64 support.

The initialization script pins K3s to a tested release for reproducible installs.
The upgrade script discovers the latest stable K3s release before upgrading.

1. **Enable cgroups**

   K3s needs `cgroups` to be enabled (see <https://docs.k3s.io/installation/requirements?os=pi>).
   Append `cgroup_memory=1 cgroup_enable=memory` to `/boot/firmware/cmdline.txt` and reboot.

1. **Install K3s**

   Follow the Quick-Start [guide](https://docs.k3s.io/quick-start).

   Install K3s:

   ```shell
   curl --silent --fail --location https://get.k3s.io | INSTALL_K3S_VERSION="v1.35.0+k3s1" sh -
   ```

   Verify the installation:

   ```shell
   sudo systemctl status k3s
   ```

   Check the nodes:

   ```shell
   sudo kubectl get nodes
   ```

   **Note**: An initialization script ([init](./scripts/init)) is provided that can initialize K3s in either server or agent mode.

   ```shell
   ./scripts/init
   ```

1. **Upgrade K3s**

   Follow the instructions in this [guide](https://docs.k3s.io/upgrades) to upgrade K3s.

   **Note**: The provided script upgrades to the latest stable K3s release:

   ```shell
   ./scripts/upgrade
   ```

1. **Optional: Configure `kubectl` for non-root user**

   There are two approaches:

   1. Create a config (recommended).

      ```shell
      printf 'write-kubeconfig-mode: "0644"\n' | sudo tee /etc/rancher/k3s/config.yaml >/dev/null
      ```

      Restart K3s:

      ```shell
      sudo systemctl restart k3s
      ```

      Verify the K3s status:

      ```shell
      sudo systemctl status k3s
      ```

   2. Copy the config.
      This approach has a disadvantage where if the `k3s.yaml` file changes, it needs to be copied again.

      ```shell
      mkdir --parents ~/.kube
      ```

      Copy the kubeconfig to the user directory:

      ```shell
      sudo cp /etc/rancher/k3s/k3s.yaml ~/.kube/config
      ```

      Update the ownership for the current user:

      ```shell
      sudo chown $USER:$USER ~/.kube/config
      ```

   Once, either is completed, you can test the `kubectl` without `sudo`.

   Test access:

   ```shell
   kubectl get all --all-namespaces
   ```

1. **Optional: Install kubectl on your local machine**

   Copy the kubeconfig from your Pi to your local machine:

   ```shell
   scp pi@192.168.1.100:/etc/rancher/k3s/k3s.yaml ~/.kube/config-home-lab
   ```

   Edit the server URL in the config file to point to your Pi's IP address. Then use `export KUBECONFIG=~/.kube/config-home-lab`.

1. **Optional: Configure the Visual Studio Code Kubernetes extension**

   In Visual Studio Code, switch to the Kubernetes extension, look for the `Set Kubeconfig`, and point it to the Kubeconfig.
   It is either `/etc/rancher/k3s/k3s.yaml` or `~/.kube/config`.

### **Step 3**: Argo CD - Declarative GitOps

Argo CD setup and operational guidance are maintained in a dedicated guide:
see `argocd/README.md` for full installation and configuration steps.

Use `./scripts/install-argocd` to install the pinned Argo CD version and bootstrap
the ApplicationSet. Argo CD then manages its own installation and supporting
resources from `argocd/`; a merged Renovate version update is automatically
synced. The version pin is in `argocd/core/kustomization.yaml`.

The Argo CD UI ingress uses the Tailscale Kubernetes Operator and the dedicated
`argocd-ingress-proxies` `ProxyGroup`. Argo CD is configured for insecure HTTP
behind the operator's TLS-terminating ingress, avoiding redirects back to HTTPS
between the ingress and server. See `apps/tailscale/README.md` for operator
installation notes and OAuth Secret setup.

If deploying the Tailscale Operator, create its OAuth Secret before running the
install script or applying the ApplicationSet. The ApplicationSet automatically
starts syncing the `apps/tailscale` directory when it is applied; secret setup
instructions are below.

#### Bootstrapping Applications

Argo CD does not create `Application` or `ApplicationSet` resources by itself.
The install script bootstraps the repository's `ApplicationSet`, which manages
the `apps/*` directories and the `argocd/` path, including Argo CD's own
installation. If Argo CD is already installed without this ApplicationSet,
apply it once to enable continuous reconciliation:

```shell
sudo kubectl --namespace argocd apply --filename argocd/application-set.yaml
```

After applying, Argo CD will create an Application for the `argocd/` path and
one for each directory under `apps/*`. You can verify them with:

```shell
sudo kubectl --namespace argocd get applications
```

List the ApplicationSets:

```shell
sudo kubectl --namespace argocd get applicationsets
```

If you prefer an "app-of-apps" bootstrap approach, apply a single Argo CD
`Application` that points at the `argocd/` path. Argo CD will then sync the
`ApplicationSet` manifest from Git and create the per-app `Application` objects:

```shell
sudo kubectl --namespace argocd apply --filename - <<'EOF'
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
   name: bootstrap-argocd
   namespace: argocd
spec:
   project: default
   source:
      repoURL: https://github.com/ChristopherZhong/home-lab.git
      targetRevision: main
      path: argocd
   destination:
      server: https://kubernetes.default.svc
      namespace: argocd
   syncPolicy:
      automated:
         prune: true
         selfHeal: true
EOF
```

Secrets: do NOT commit plaintext credentials. Use one of the options below:

- CI secret injection (recommended for CI/CD pipelines)
- ExternalSecrets controllers (e.g. ExternalSecrets, SealedSecrets)
- Local out-of-band script: run `./scripts/create-tailscale-secret` and provide
  `--client-id` and `--client-secret` via environment variables or flags. Example:

Interactive (prompts for values):

```shell
sudo ./scripts/create-tailscale-secret
```

Non-interactive (use environment variables):

```shell
sudo TS_CLIENT_ID="<id>" TS_CLIENT_SECRET="<secret>" \
   ./scripts/create-tailscale-secret --namespace tailscale
```

See `apps/tailscale/README.md` for operator-specific notes and `.harness/`
for long-term learnings.

### (_Optional_) **Step 4**: Install Helm

Install Helm:

```shell
curl --silent --fail --location https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash
```

Check that Helm is installed:

```shell
helm version
```

## 🔧 Useful Commands

### Cluster Management

View all resources across namespaces:

```shell
kubectl get all --all-namespaces
```

Describe a problematic pod:

```shell
kubectl describe pod <pod-name> --namespace <namespace>
```

View logs:

```shell
kubectl logs <pod-name> --namespace <namespace> --follow
```

Port forward for local access:

```shell
kubectl port-forward svc/<service-name> 8080:80 --namespace <namespace>
```

Scale deployment:

```shell
kubectl scale deployment <deployment-name> --replicas=3 --namespace <namespace>
```

### Troubleshooting

Check node resources:

```shell
kubectl top nodes
```

Check pod resources:

```shell
kubectl top pods --all-namespaces
```

View events:

```shell
kubectl get events --sort-by=.metadata.creationTimestamp
```

Check cluster info:

```shell
kubectl cluster-info
```

Verify K3s status:

```shell
sudo systemctl status k3s
```

## 📚 Learning Resources

- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [K3s Documentation](https://docs.k3s.io/)
- [Raspberry Pi Kubernetes Cluster](https://github.com/k8s-at-home/awesome-home-kubernetes)
- [CloudNative Landscape](https://landscape.cncf.io/)

## 🤝 Contributing

This is a learning project! Feel free to:

- Suggest improvements to the setup process
- Share your own home lab configurations
- Report issues or corrections
- Add new service configurations

## 📝 Notes

- **Performance**: Raspberry Pi 5 with NVMe SSD provides excellent performance for a home lab
- **Power**: Consider a UPS for production-like uptime
- **Networking**: Static IP configuration recommended for stability
- **Backups**: Regular etcd backups are crucial for cluster recovery

---

Deployment model: GitOps with Argo CD
