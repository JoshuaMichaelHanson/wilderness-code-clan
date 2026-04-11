FROM ubuntu:24.04

ARG DEBIAN_FRONTEND=noninteractive
ARG NODE_VERSION=22
# If you want to pin npm too, set a version (optional):
# ARG NPM_VERSION=10.9.2

# -----------------------------
# Base OS + core runtime tools
# -----------------------------
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates curl wget unzip zip xz-utils tar \
    git git-lfs openssh-server openssh-client sudo \
    less nano vim-tiny \
    jq yq \
    ripgrep fd-find fzf bat tree \
    tmux rsync \
    procps psmisc lsof strace \
    netcat-openbsd dnsutils iputils-ping \
    build-essential pkg-config gcc g++ make \
    python3 python3-pip python3-dev python3-venv \
    tesseract-ocr tesseract-ocr-eng tesseract-ocr-osd poppler-utils \
    openjdk-17-jdk \
    sqlite3 \
    shellcheck \
    visidata \
  && rm -rf /var/lib/apt/lists/*

# Optional nicety: make fd available as "fd"
RUN ln -s /usr/bin/fdfind /usr/local/bin/fd

# Optional nicety: make bat available as "bat"
RUN ln -s /usr/bin/batcat /usr/local/bin/bat || true

# Ensure sshd runtime dir exists
RUN mkdir -p /var/run/sshd

# SSH hardening: keys only
RUN sed -i 's/#PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config \
 && sed -i 's/#PubkeyAuthentication yes/PubkeyAuthentication yes/' /etc/ssh/sshd_config

# Create workspace
WORKDIR /workspace

# Use an existing UID/GID 1000 user if present; otherwise create a 'ubuntu' user with 1000:1000
RUN set -eux; \
  if ! getent group 1000 >/dev/null; then \
    groupadd --gid 1000 ubuntu; \
  fi; \
  if ! id -u ubuntu >/dev/null 2>&1; then \
    useradd --uid 1000 --gid 1000 -m ubuntu; \
  fi; \
  echo "ubuntu ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/ubuntu; \
  chmod 0440 /etc/sudoers.d/ubuntu; \
  mkdir -p /home/ubuntu/.ssh; \
  chmod 700 /home/ubuntu/.ssh; \
  chown -R ubuntu:1000 /home/ubuntu/.ssh; \
  chown -R ubuntu:1000 /workspace

# Install Volta for ALL users via /etc/profile.d and a shared VOLTA_HOME
ENV VOLTA_HOME=/opt/volta
ENV PATH=$VOLTA_HOME/bin:$PATH

RUN set -eux; \
  mkdir -p "$VOLTA_HOME"; \
  curl -fsSL https://get.volta.sh | bash -s -- --skip-setup; \
  # Make Volta available in login shells (ssh) too:
  printf 'export VOLTA_HOME=%s\nexport PATH=%s/bin:$PATH\n' "$VOLTA_HOME" "$VOLTA_HOME" > /etc/profile.d/volta.sh; \
  chmod 0644 /etc/profile.d/volta.sh; \
  # Install the default Node version (and npm comes with it)
  volta install "node@${NODE_VERSION}"; \
  # volta pin "node@${NODE_VERSION}"; \
  # Optional: pin npm too
  # volta install "npm@${NPM_VERSION}"; \
  # volta pin "npm@${NPM_VERSION}"; \
  # Make sure ubuntu user can use /opt/volta
  chown -R ubuntu:ubuntu "$VOLTA_HOME"

# -----------------------------------------
# Global npm tooling
# -----------------------------------------
# Install Codex CLI just to have it using Volta-managed npm
RUN npm install -g @openai/codex

# pi for the grading-agent
RUN npm install -g @mariozechner/pi-coding-agent

# Useful JS/TS formatting helpers that agents often benefit from
RUN npm install -g \
    prettier \
    npm-check-updates

# -----------------------------------------
# Python agent / CLI helpers
# -----------------------------------------
RUN python3 -m pip install --break-system-packages --no-cache-dir \
    uv \
    pre-commit \
    shfmt-py

EXPOSE 22

# Run sshd in foreground
CMD ["/usr/sbin/sshd", "-D", "-e"]