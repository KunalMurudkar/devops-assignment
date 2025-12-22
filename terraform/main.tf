resource "google_compute_network" "vpc" {
  name                    = "devops-vpc"
  auto_create_subnetworks = true
}

# INTENTIONAL VULNERABILITY:
# SSH (22) is open to the entire internet (0.0.0.0/0)
resource "google_compute_firewall" "allow_ssh" {
  name    = "allow-ssh-restricted"
  network = google_compute_network.vpc.self_link

  allow {
    protocol = "tcp"
    ports    = ["22"]
  }

  source_ranges = ["49.36.40.12/32"] # your public IPv4
  direction     = "INGRESS"
}

resource "google_compute_firewall" "allow_http" {
  name    = "allow-http-public"
  network = google_compute_network.vpc.self_link

  allow {
    protocol = "tcp"
    ports    = ["80"]
  }

  source_ranges = ["0.0.0.0/0"]
  direction     = "INGRESS"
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
    access_config {} # Public IP (intentional exposure)
  }

  metadata_startup_script = <<-SCRIPT
    #!/bin/bash
    apt-get update -y
    apt-get install -y docker.io
    systemctl start docker
    docker run -d -p 80:3000 yourdockerhubusername/devops-assignment-app:latest || true
  SCRIPT

  tags = ["http-server", "ssh"]
}
