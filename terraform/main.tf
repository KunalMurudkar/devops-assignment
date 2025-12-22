resource "google_compute_network" "vpc" {
  name                    = "devops-vpc"
  auto_create_subnetworks = true
}

# INTENTIONAL VULNERABILITY:
# SSH (port 22) is open to the entire internet (0.0.0.0/0)
resource "google_compute_firewall" "allow_ssh_http" {
  name    = "allow-ssh-http"
  network = google_compute_network.vpc.self_link

  allow {
    protocol = "tcp"
    ports    = ["22", "80"]
  }

  # INTENTIONAL MISCONFIGURATION (for Trivy to detect)
  source_ranges = ["0.0.0.0/0"]

  direction = "INGRESS"
}

resource "google_compute_instance" "vm" {
  name         = var.instance_name
  machine_type = var.machine_type
  zone         = var.zone

  boot_disk {
    initialize_params {
      image = "${var.image_project}/${var.image_family}"
      size  = 10
    }
  }

  network_interface {
    network = google_compute_network.vpc.id
    access_config {} # Public IP (intentional exposure for demo)
  }

  metadata_startup_script = <<-SCRIPT
    #!/bin/bash
    apt-get update -y
    apt-get install -y docker.io
    systemctl start docker
    docker run -d -p 80:80 kmm02/devops-assignment-app:latest
  SCRIPT

  tags = ["http-server", "ssh"]
}
