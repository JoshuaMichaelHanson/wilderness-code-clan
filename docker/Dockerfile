FROM ubuntu:24.04

ARG DEBIAN_FRONTEND=noninteractive

# Install base tools
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates curl git openssh-server sudo \
    build-essential pkg-config \
    python3 python3-pip \
    nodejs npm \
    openjdk-17-jdk \
  && rm -rf /var/lib/apt/lists/*

# Ensure sshd runtime dir exists
RUN mkdir -p /var/run/sshd

# SSH hardening: keys only
RUN sed -i 's/#PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config \
 && sed -i 's/#PubkeyAuthentication yes/PubkeyAuthentication yes/' /etc/ssh/sshd_config

# Install Codex CLI
RUN npm install -g @openai/codex

# Create workspace
WORKDIR /workspace

# Use an existing UID/GID 1000 user if present; otherwise create a 'ubuntu' user with 1000:1000
# (This keeps the "one Dockerfile for local + VPS" promise.)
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

EXPOSE 22

# Run sshd in foreground
CMD ["/usr/sbin/sshd", "-D", "-e"]
